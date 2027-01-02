// Stripe webhook receiver.
//
// Flow on `checkout.session.completed`:
//   1. Call credit_votes() to record the purchase and top up the player's
//      votes_balance. Idempotent on stripe_payment_intent_id — if Stripe
//      retries, the second call returns null and we short-circuit.
//   2. If spots > 0 in metadata (impulse-buy one-tap flow), immediately
//      call stage_coup() to spend the votes we just credited.
//
// The route must receive the raw body so the signature can be verified;
// Next.js route handlers expose `request.text()` for exactly this.

import { NextResponse, type NextRequest } from "next/server";
import { getStripe, PACKS, isPackKey, type PackKey } from "@/lib/stripe";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { env } from "@/lib/env";

export async function POST(request: NextRequest) {
  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "missing_signature" }, { status: 400 });
  }

  const rawBody = await request.text();
  const stripe = getStripe();

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      env.stripeWebhookSecret(),
    );
  } catch (err) {
    return NextResponse.json(
      { error: "invalid_signature", detail: (err as Error).message },
      { status: 400 },
    );
  }

  if (event.type !== "checkout.session.completed") {
    // Not ours to handle — 2xx so Stripe stops retrying.
    return NextResponse.json({ ok: true, skipped: event.type });
  }

  const session = event.data.object;
  const playerId = session.metadata?.player_id;
  const packKey = session.metadata?.pack;
  const spotsRaw = session.metadata?.spots;

  if (!playerId || !packKey || !isPackKey(packKey)) {
    return NextResponse.json(
      { error: "missing_metadata" },
      { status: 400 },
    );
  }

  const pack = PACKS[packKey as PackKey];
  const paymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id;

  if (!paymentIntentId) {
    return NextResponse.json(
      { error: "missing_payment_intent" },
      { status: 400 },
    );
  }

  const admin = createSupabaseAdminClient();

  const { data: purchase, error: creditError } = await admin.rpc(
    "credit_votes",
    {
      p_player_id: playerId,
      p_pack: packKey,
      p_amount_cents: pack.amountCents,
      p_currency: "usd",
      p_votes_granted: pack.votes,
      p_stripe_payment_intent_id: paymentIntentId,
    },
  );

  if (creditError) {
    return NextResponse.json(
      { error: "credit_failed", detail: creditError.message },
      { status: 500 },
    );
  }

  // If credit_votes returned null, this intent was already processed on a
  // previous retry. Don't chain the coup — it would double-spend.
  if (!purchase) {
    return NextResponse.json({ ok: true, idempotent: true });
  }

  const spots = parseSpots(spotsRaw);
  if (spots > 0) {
    const { error: coupError } = await admin.rpc("stage_coup", {
      p_player_id: playerId,
      p_spots: spots,
    });
    if (coupError) {
      // The purchase is already credited; log and move on. Next time the
      // player does anything on the board we can surface the failure.
      return NextResponse.json(
        {
          ok: true,
          credited: true,
          coup_error: coupError.message,
        },
        { status: 200 },
      );
    }
  }

  return NextResponse.json({ ok: true });
}

function parseSpots(raw: string | undefined): number {
  if (!raw) return 0;
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 1) return 0;
  return Math.floor(n);
}
