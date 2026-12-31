-- Row-level security.
--
-- The board is public-readable. Writes to players/coups/reigns/purchases
-- never happen through the API directly: they go through the security-
-- definer functions (stage_coup, join_board, credit_votes), which the
-- server calls using the service role. No policy grants write access.

alter table players    enable row level security;
alter table coups      enable row level security;
alter table reigns     enable row level security;
alter table slogans    enable row level security;
alter table purchases  enable row level security;

-- Public board: anyone can read players, coups, reigns, slogans.
create policy "players are world-readable"
  on players for select using (true);

create policy "coups are world-readable"
  on coups for select using (true);

create policy "reigns are world-readable"
  on reigns for select using (true);

create policy "slogans are world-readable"
  on slogans for select using (true);

-- Purchases: only the owning player can read their own history.
create policy "purchases readable by owner"
  on purchases for select using (auth.uid() = player_id);

-- No insert/update/delete policies exist. All mutations must go through
-- the security-definer functions, invoked server-side with the service role.

-- Realtime: expose coups so the live ticker can subscribe.
-- Players and reigns are also subscribed for the live board and the
-- Supreme Leader card.
alter publication supabase_realtime add table players;
alter publication supabase_realtime add table coups;
alter publication supabase_realtime add table reigns;
