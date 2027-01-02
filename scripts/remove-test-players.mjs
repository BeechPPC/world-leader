// Removes every player whose display_name starts with "TEST-" and the
// corresponding auth.users row. ON DELETE CASCADE on players.id takes care
// of coups/reigns/purchases owned by them.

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

const { data: testPlayers, error } = await admin
  .from("players")
  .select("id, display_name, position")
  .ilike("display_name", "TEST-%");

if (error) {
  console.error("Failed to list test players:", error.message);
  process.exit(1);
}

console.log(`Found ${testPlayers.length} test player(s).`);

for (const p of testPlayers) {
  // Deleting the auth user cascades to players (players.id FK ON DELETE CASCADE).
  const { error: delError } = await admin.auth.admin.deleteUser(p.id);
  if (delError) {
    console.error(`Delete ${p.display_name} failed:`, delError.message);
    continue;
  }
  console.log(`Removed ${p.display_name} (position ${p.position})`);
}

// Compact remaining positions to 1..N to remove the gaps the deletes left.
const { data: survivors } = await admin
  .from("players")
  .select("id, position")
  .order("position", { ascending: true });

if (survivors) {
  // Shift to temporary negative positions first to avoid tripping the
  // (deferred) unique constraint during the renumber.
  for (const s of survivors) {
    await admin.from("players").update({ position: -s.position }).eq("id", s.id);
  }
  for (let i = 0; i < survivors.length; i++) {
    await admin
      .from("players")
      .update({ position: i + 1 })
      .eq("id", survivors[i].id);
  }
  console.log(`Renumbered ${survivors.length} survivor(s) to positions 1..${survivors.length}.`);
}
