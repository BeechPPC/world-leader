-- Removes every TEST-prefixed player plus their auth.users row, then
-- compacts the remaining positions to 1..N so there are no gaps.

do $$
declare
  target record;
  i integer := 0;
  s record;
begin
  for target in
    select id, display_name, position
    from public.players
    where display_name ilike 'TEST-%'
  loop
    -- Deleting the auth user cascades to players (FK on players.id).
    delete from auth.users where id = target.id;
    raise notice 'Removed % (was position %)', target.display_name, target.position;
  end loop;

  -- Defer the unique index briefly so the renumber does not trip it mid-transaction.
  set constraints public.players_position_unique deferred;

  for s in
    select id, position
    from public.players
    order by position asc
  loop
    i := i + 1;
    update public.players set position = i where id = s.id;
  end loop;

  raise notice 'Renumbered % player(s) to positions 1..%', i, i;
end $$;

select position, display_name from public.players order by position;
