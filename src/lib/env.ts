// Runtime env guards. NEXT_PUBLIC_* vars must be referenced as static
// `process.env.NEXT_PUBLIC_X` expressions so Next.js can inline them into
// the client bundle at build time. Dynamic lookups (process.env[name])
// won't be inlined and will crash in the browser.

export const env = {
  supabaseUrl: (): string => {
    const v = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!v) {
      throw new Error(
        "Missing NEXT_PUBLIC_SUPABASE_URL. Pull it with `vercel env pull .env.local` or set it locally.",
      );
    }
    return v;
  },
  supabaseAnonKey: (): string => {
    const v = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!v) {
      throw new Error(
        "Missing NEXT_PUBLIC_SUPABASE_ANON_KEY. Pull it with `vercel env pull .env.local` or set it locally.",
      );
    }
    return v;
  },
  // Server-only. Never import from a client component.
  supabaseServiceRoleKey: (): string => {
    const v = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!v) {
      throw new Error(
        "Missing SUPABASE_SERVICE_ROLE_KEY. Pull it with `vercel env pull .env.local` or set it locally.",
      );
    }
    return v;
  },
};
