// Dev-only endpoint: generates a magic sign-in link for an email address
// server-side and returns the URL. Lets you sign in without hitting
// Supabase's SMTP rate limit (2 emails/h on the free tier).
//
// Gated by the STRIPE_WEBHOOK_SECRET so it is not openly abusable. Remove
// or rotate the secret when launching for real.

import { NextResponse, type NextRequest } from "next/server";
import { headers } from "next/headers";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { env } from "@/lib/env";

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

  const body = (await request.json().catch(() => null)) as {
    email?: string;
  } | null;
  const email = body?.email?.trim().toLowerCase();
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "bad_email" }, { status: 400 });
  }

  const origin = await originFromHeaders();
  const admin = createSupabaseAdminClient();

  const { data, error } = await admin.auth.admin.generateLink({
    type: "magiclink",
    email,
    options: {
      redirectTo: `${origin}/auth/callback`,
    },
  });
  if (error) {
    return NextResponse.json(
      { error: "generate_failed", detail: error.message },
      { status: 500 },
    );
  }

  return NextResponse.json({
    signInUrl: data.properties?.action_link,
    email,
  });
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
