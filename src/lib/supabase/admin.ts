// Supabase client with the SERVICE ROLE key. Bypasses RLS.
//
// Only ever import this from:
//   - Server Actions that have authenticated the caller
//   - Route Handlers behind webhook signature verification (Stripe)
//   - Server-only utilities that never ship to the client
//
// Do not import this from a Client Component or from any file that is
// transitively reachable from one. The service role key must never be
// sent to the browser.

import "server-only";
import { createClient } from "@supabase/supabase-js";
import { env } from "@/lib/env";

export function createSupabaseAdminClient() {
  return createClient(env.supabaseUrl(), env.supabaseServiceRoleKey(), {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
