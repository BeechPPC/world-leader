// Quick smoke test using only the publishable (anon) key. Verifies:
//   - schema applied (tables exist)
//   - RLS public-read policies are in place (can SELECT slogans, players, coups)
//   - seed ran (slogans present)
//   - vote_cost_for_position RPC works
//
// Does NOT exercise the security-definer functions (stage_coup etc.) —
// those are service-role-only and need the real SUPABASE_SERVICE_ROLE_KEY,
// which is masked out of .env.local when the CLI runs in agent mode.

import { createClient } from '@supabase/supabase-js';

const url = 'https://mnlgnnxsnvojxtlmafrc.supabase.co';
const publishable = 'sb_publishable_zswMwpZn5MC6FEAKA3FEnA_tLnXKAcg';

const client = createClient(url, publishable);

const [slogans, players, coups, cost1, cost5, cost11] = await Promise.all([
  client.from('slogans').select('text, unlock_rule').order('unlock_rule'),
  client.from('players').select('id').limit(1),
  client.from('coups').select('id').limit(1),
  client.rpc('vote_cost_for_position', { p: 1 }),
  client.rpc('vote_cost_for_position', { p: 5 }),
  client.rpc('vote_cost_for_position', { p: 11 }),
]);

console.log('slogans count:', slogans.data?.length, 'error:', slogans.error?.message || 'none');
console.log('players count:', players.data?.length, 'error:', players.error?.message || 'none');
console.log('coups count:', coups.data?.length, 'error:', coups.error?.message || 'none');
console.log('vote_cost_for_position(1):', cost1.data, 'expected 5');
console.log('vote_cost_for_position(5):', cost5.data, 'expected 2');
console.log('vote_cost_for_position(11):', cost11.data, 'expected 1');

const byRule = {};
for (const s of slogans.data || []) {
  byRule[s.unlock_rule] = (byRule[s.unlock_rule] || 0) + 1;
}
console.log('\nSlogans by unlock rule:', byRule);
