"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

// Handles admin-generated magic links which return access_token + refresh_token
// in the URL hash (implicit grant) rather than ?code= (PKCE). On mount it
// detects the hash, calls setSession, clears the URL, and refreshes so the
// server renders with the new auth state.
//
// Safe no-op on every page that is not a magic-link callback.

export function HashAuthHandler() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.location.hash || !window.location.hash.includes("access_token="))
      return;

    const params = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = params.get("access_token");
    const refreshToken = params.get("refresh_token");
    if (!accessToken || !refreshToken) return;

    const supabase = createSupabaseBrowserClient();
    supabase.auth
      .setSession({
        access_token: accessToken,
        refresh_token: refreshToken,
      })
      .then(({ error }) => {
        // Strip the hash so the tokens do not linger in history or get
        // re-processed on back-nav. `replaceState` keeps the path intact.
        const cleanPath =
          window.location.pathname + window.location.search;
        window.history.replaceState(null, "", cleanPath);
        if (error) return;
        // Take the user somewhere sensible. If we are already on /join or
        // /join/profile, push onward; otherwise refresh the current page so
        // the server picks up the new session cookie.
        if (window.location.pathname.startsWith("/join")) {
          router.replace("/board");
        } else {
          router.refresh();
        }
      });
  }, [router]);

  return null;
}
