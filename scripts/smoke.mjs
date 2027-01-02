import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envText = readFileSync(path.join(__dirname, '..', '.env.local'), 'utf8');

const env = {};
for (const raw of envText.split('\n')) {
  const line = raw.trim();
  if (!line || line.startsWith('#')) continue;
  const i = line.indexOf('=');
  if (i < 0) continue;
  let v = line.slice(i + 1).trim();
  if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) {
    v = v.slice(1, -1);
  }
  env[line.slice(0, i).trim()] = v;
}

const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.SUPABASE_SERVICE_ROLE_KEY;

console.log(
  'URL shape:',
  url ? url.slice(0, 8) + '…' + url.slice(-20) : 'MISSING',
  'length:',
  url?.length,
);
console.log(
  'Key shape:',
  key ? key.slice(0, 10) + '…' : 'MISSING',
  'length:',
  key?.length,
);

const admin = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const slogans = await admin.from('slogans').select('text, unlock_rule').order('unlock_rule');
const players = await admin.from('players').select('id').limit(1);
const coups = await admin.from('coups').select('id').limit(1);
const cost1 = await admin.rpc('vote_cost_for_position', { p: 1 });
const cost5 = await admin.rpc('vote_cost_for_position', { p: 5 });
const cost11 = await admin.rpc('vote_cost_for_position', { p: 11 });

console.log('\nslogans count:', slogans.data?.length, 'error:', slogans.error?.message || 'none');
console.log('players count:', players.data?.length, 'error:', players.error?.message || 'none');
console.log('coups count:', coups.data?.length, 'error:', coups.error?.message || 'none');
console.log('vote_cost_for_position(1):', cost1.data, 'expected 5');
console.log('vote_cost_for_position(5):', cost5.data, 'expected 2');
console.log('vote_cost_for_position(11):', cost11.data, 'expected 1');

console.log('\nSlogan sample:');
slogans.data?.slice(0, 5).forEach((s) => console.log(`  [${s.unlock_rule}] ${s.text}`));
