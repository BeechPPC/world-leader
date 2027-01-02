// Creates a Stripe Checkout Session for the one-tap impulse buy:
//   * Authenticated players only.
//   * One vote, one spot, $1.00 USD. Inline price_data so we don't depend
//     on a catalogue Product ID.
//   * metadata carries the player_id and the number of spots the webhook
//     should chain-call stage_coup() with.
//
// Returns { url } so the client can redirect to Stripe's hosted checkout.

import { NextResponse, type NextRequest } from "next/server";
import { headers } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getStripe, PACKS, isPackKey, type PackKey } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "not_signed_in" }, { status: 401 });
  }

  const body = await safeJson(request);
  const maybePack = body?.pack;
  const packKey: PackKey =
    typeof maybePack === "string" && isPackKey(maybePack) ? maybePack : "p1";
  const spots = clampSpots(body?.spots, PACKS[packKey].votes);

  const pack = PACKS[packKey];
  const stripe = getStripe();
  const origin = await originFromHeaders();

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          product_data: {
            name: pack.label,
            description:
              spots === 1 && pack.votes === 1
                ? "Overthrow the player above you."
                : `${pack.votes} votes for World Leader Board.`,
          },
          unit_amount: pack.amountCents,
        },
      },
    ],
    // Apple Pay, Google Pay and cards are automatically enabled by Stripe's
    // dynamic payment methods — no explicit payment_method_types needed.
    client_reference_id: user.id,
    customer_email: user.email ?? undefined,
    // The webhook reads player_id, pack and spots from here.
    metadata: {
      player_id: user.id,
      pack: packKey,
      spots: String(spots),
    },
    success_url: `${origin}/board?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/board?checkout=cancelled`,
  });

  if (!session.url) {
    return NextResponse.json({ error: "no_url" }, { status: 500 });
  }
  return NextResponse.json({ url: session.url });
}

function clampSpots(raw: unknown, packVotes: number): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 1) return 1;
  // Never let a pack spend more votes than it granted in a single coup;
  // the webhook also does this server-side defence in depth.
  return Math.min(Math.floor(n), packVotes);
}

async function safeJson(
  request: NextRequest,
): Promise<{ pack?: string; spots?: number } | null> {
  try {
    return (await request.json()) as { pack?: string; spots?: number };
  } catch {
    return null;
  }
}

async function originFromHeaders(): Promise<string> {
  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? "https";
  const host =
    h.get("x-forwarded-host") ??
    h.get("host") ??
    "worldleader.online";
  return `${proto}://${host}`;
}
