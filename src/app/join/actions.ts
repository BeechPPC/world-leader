"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { countryByCode } from "@/lib/countries";

export type SendMagicLinkResult =
  | { ok: true; email: string }
  | { ok: false; error: string };

// Sends a magic link to the email. The user clicks it and lands at
// /auth/callback, which exchanges the code for a session.
export async function sendMagicLink(
  _prev: SendMagicLinkResult | null,
  formData: FormData,
): Promise<SendMagicLinkResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email || !email.includes("@")) {
    return { ok: false, error: "Enter a valid email address." };
  }

  const supabase = await createSupabaseServerClient();
  const origin = await originFromHeaders();

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
      // Allow new users to sign up via magic link. Supabase's "Allow new users
      // to sign up" setting must also be true (it is, by default).
      shouldCreateUser: true,
    },
  });

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true, email };
}

export type CompleteProfileResult =
  | { ok: true }
  | { ok: false; error: string };

// Creates the player row for the signed-in auth user. Calls the
// security-definer join_board() RPC under the service role so the player
// always lands at max(position) + 1.
export async function completeProfile(
  _prev: CompleteProfileResult | null,
  formData: FormData,
): Promise<CompleteProfileResult> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return { ok: false, error: "You need to sign in first." };
  }

  const displayName = String(formData.get("display_name") ?? "").trim();
  const countryCode = String(formData.get("country_code") ?? "").trim();
  const sloganId = String(formData.get("slogan_id") ?? "").trim() || null;

  if (displayName.length < 2 || displayName.length > 40) {
    return { ok: false, error: "Display name must be 2–40 characters." };
  }

  const country = countryByCode(countryCode);
  if (!country) {
    return { ok: false, error: "Pick a country from the list." };
  }

  const admin = createSupabaseAdminClient();
  const { error } = await admin.rpc("join_board", {
    p_user_id: user.id,
    p_display_name: displayName,
    p_country_code: country.code,
    p_region: country.region,
    p_slogan_id: sloganId,
  });

  if (error) {
    // Most common case: player already exists (unique PK).
    if (error.code === "23505") {
      // Already joined — forward to the board anyway.
      redirect("/board");
    }
    return { ok: false, error: error.message };
  }

  redirect("/welcome");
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
