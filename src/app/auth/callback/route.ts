// Magic-link callback. Supabase redirects the user here after they click
// the link in their inbox. We exchange the code for a session (sets cookies
// via the server client), then send them on to the right next step:
//
//   - New user (no player row yet)       -> /join/profile
//   - Existing user                      -> /board
//   - Anything weird (no code, error)    -> /join?error=...

import { NextResponse, type NextRequest } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") ?? null;
  const errorDescription = url.searchParams.get("error_description");

  if (errorDescription) {
    return NextResponse.redirect(
      new URL(`/join?error=${encodeURIComponent(errorDescription)}`, url),
    );
  }

  if (!code) {
    return NextResponse.redirect(new URL("/join?error=missing_code", url));
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) {
    return NextResponse.redirect(
      new URL(`/join?error=${encodeURIComponent(error.message)}`, url),
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.redirect(new URL("/join?error=no_user", url));
  }

  // Do they already have a player row?
  const { data: player } = await supabase
    .from("players")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();

  const target = next ?? (player ? "/board" : "/join/profile");
  return NextResponse.redirect(new URL(target, url));
}
