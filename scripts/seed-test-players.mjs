// One-off seed to populate the board with a handful of fake players so the
// Stripe purchase + coup loop can be demoed end-to-end without needing
// multiple real email accounts.
//
// Every player is prefixed "TEST-" so they are unmistakable and easy to
// remove later. The admin client creates real auth.users rows (needed for
// the FK on players.id) with throwaway passwords nobody will use.
//
// Cleanup: `node scripts/remove-test-players.mjs`  (see that file).

import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envText = readFileSync(
  path.join(__dirname, "..", ".env.local"),
  "utf8",
);
const env = {};
for (const raw of envText.split("\n")) {
  const line = raw.trim();
  if (!line || line.startsWith("#")) continue;
  const i = line.indexOf("=");
  if (i < 0) continue;
  let v = line.slice(i + 1).trim();
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    v = v.slice(1, -1);
  }
  env[line.slice(0, i).trim()] = v;
}

const admin = createClient(
  env.NEXT_PUBLIC_SUPABASE_URL,
  env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } },
);

const TEST_PLAYERS = [
  { name: "TEST-Sofia M.", country: "BR", region: "south_america" },
  { name: "TEST-Liam O.", country: "IE", region: "europe" },
  { name: "TEST-Aroha P.", country: "NZ", region: "oceania" },
];

// Grab one free slogan id to attach to each test player.
const { data: slogan, error: sloganError } = await admin
  .from("slogans")
  .select("id")
  .eq("unlock_rule", "free")
  .limit(1)
  .single();
if (sloganError) {
  console.error("Failed to read slogan:", sloganError.message);
  process.exit(1);
}
const sloganId = slogan.id;

for (const p of TEST_PLAYERS) {
  const email = `test-${p.name.replace(/[^a-z0-9]/gi, "").toLowerCase()}@worldleader.test`;
  const password = crypto.randomUUID();

  const { data: userRes, error: userError } =
    await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
  if (userError) {
    console.error(`createUser ${email} failed:`, userError.message);
    continue;
  }

  const { error: joinError } = await admin.rpc("join_board", {
    p_user_id: userRes.user.id,
    p_display_name: p.name,
    p_country_code: p.country,
    p_region: p.region,
    p_slogan_id: sloganId,
  });
  if (joinError) {
    console.error(`join_board ${p.name} failed:`, joinError.message);
    continue;
  }

  console.log(`Created ${p.name} (user ${userRes.user.id})`);
}

const { count } = await admin
  .from("players")
  .select("*", { count: "exact", head: true });
console.log(`\nTotal players on board: ${count}`);
