// Dev-only endpoint: seeds three TEST-prefixed players onto the board.
// Gated by STRIPE_WEBHOOK_SECRET so it is not openly abusable. Remove
// or rotate the secret when launching for real.
//
// Idempotent-ish: if a player with the same display_name already exists,
// skips it.

import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { env } from "@/lib/env";

const TEST_PLAYERS = [
  {
    name: "TEST-Sofia M.",
    country: "BR",
    region: "south_america" as const,
  },
  {
    name: "TEST-Liam O.",
    country: "IE",
    region: "europe" as const,
  },
  {
    name: "TEST-Aroha P.",
    country: "NZ",
    region: "oceania" as const,
  },
];

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get("authorization") ?? "";
  const provided = authHeader.replace(/^Bearer\s+/i, "").trim();
  let expected: string;
  try {
    expected = env.stripeWebhookSecret();
  } catch {
    return NextResponse.json(
      { error: "admin_endpoint_not_configured" },
      { status: 500 },
    );
  }
  if (!provided || provided !== expected) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const admin = createSupabaseAdminClient();

  const { data: slogan, error: sloganError } = await admin
    .from("slogans")
    .select("id")
    .eq("unlock_rule", "free")
    .limit(1)
    .single();
  if (sloganError) {
    return NextResponse.json(
      { error: "slogan_lookup_failed", detail: sloganError.message },
      { status: 500 },
    );
  }

  const created: string[] = [];
  const skipped: string[] = [];

  for (const p of TEST_PLAYERS) {
    // Skip if a player with this display_name already exists.
    const { data: existing } = await admin
      .from("players")
      .select("id")
      .eq("display_name", p.name)
      .maybeSingle();
    if (existing) {
      skipped.push(p.name);
      continue;
    }

    const email = `test-${p.name.replace(/[^a-z0-9]/gi, "").toLowerCase()}-${Date.now()}@worldleader.test`;
    const password = crypto.randomUUID();

    const { data: userRes, error: userError } =
      await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { test_seed: true, display_name: p.name },
      });
    if (userError || !userRes?.user) {
      return NextResponse.json(
        {
          error: "create_user_failed",
          player: p.name,
          detail: userError?.message,
        },
        { status: 500 },
      );
    }

    const { error: joinError } = await admin.rpc("join_board", {
      p_user_id: userRes.user.id,
      p_display_name: p.name,
      p_country_code: p.country,
      p_region: p.region,
      p_slogan_id: slogan.id,
    });
    if (joinError) {
      return NextResponse.json(
        { error: "join_failed", player: p.name, detail: joinError.message },
        { status: 500 },
      );
    }
    created.push(p.name);
  }

  const { count } = await admin
    .from("players")
    .select("*", { count: "exact", head: true });

  return NextResponse.json({
    ok: true,
    created,
    skipped,
    totalOnBoard: count,
  });
}
