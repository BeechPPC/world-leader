// Supabase client for Client Components. Uses the anon key (RLS applies).
// Prefer this over the server client when you need live subscriptions
// (board updates, ticker).

import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/lib/env";

export function createSupabaseBrowserClient() {
  return createBrowserClient(env.supabaseUrl(), env.supabaseAnonKey());
}
