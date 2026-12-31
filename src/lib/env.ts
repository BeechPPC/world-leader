// Runtime env guards. Throws loudly at boot if a required variable is
// missing. Keep names identical to what the Supabase Marketplace
// integration provisions into Vercel.

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing required env var: ${name}. Pull it with \`vercel env pull .env.local\` or set it locally.`,
    );
  }
  return value;
}

export const env = {
  supabaseUrl: () => required("NEXT_PUBLIC_SUPABASE_URL"),
  supabaseAnonKey: () => required("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
  // Server-only. Never import from a client component.
  supabaseServiceRoleKey: () => required("SUPABASE_SERVICE_ROLE_KEY"),
};
