// Supabase client for Server Components, Server Actions and Route Handlers.
// Reads the user's session from cookies. Uses the anon key, so RLS applies.

import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { env } from "@/lib/env";

export async function createSupabaseServerClient() {
  const cookieStore = await cookies();
  return createServerClient(env.supabaseUrl(), env.supabaseAnonKey(), {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // setAll() is a no-op in Server Components (cookies are read-only
          // outside Server Actions / Route Handlers). Session refresh happens
          // in middleware, so this is safe to swallow.
        }
      },
    },
  });
}
