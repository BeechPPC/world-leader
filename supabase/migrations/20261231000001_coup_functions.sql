-- Atomic coup and join functions.
--
-- Both run with `security definer` so clients never need write access
-- to players/coups/reigns directly. They are invoked server-side only,
-- either from the Stripe webhook (coup) or the join flow (join_board).

-- Cost of moving INTO a given position, per the brief:
--   Position 1          -> 5 votes
--   Positions 2 to 10   -> 2 votes
--   Position 11+        -> 1 vote
create or replace function vote_cost_for_position(p integer)
returns integer
language sql
immutable
as $$
  select case
    when p = 1 then 5
    when p between 2 and 10 then 2
    else 1
  end
$$;


-- stage_coup: move a player up by `p_spots` positions, or as far as their
-- balance allows (whichever is less). Shifts the players they pass down by
-- exactly one each, deducts the spent votes, records the coup, and opens
-- or closes reigns if position 1 changed hands.
--
-- Returns the actual from/to positions, votes spent, and the player's new
-- balance. If the player cannot afford even one spot, returns a no-op.
create or replace function stage_coup(p_player_id uuid, p_spots integer)
returns table (
  from_position integer,
  to_position integer,
  votes_spent integer,
  votes_remaining integer
)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_current_position integer;
  v_balance integer;
  v_desired_target integer;
  v_affordable_target integer;
  v_cost integer;
  v_running_cost integer := 0;
  v_pos integer;
begin
  if p_spots is null or p_spots <= 0 then
    raise exception 'spots must be positive';
  end if;

  -- The schema's position unique constraint is DEFERRABLE INITIALLY DEFERRED,
  -- so shifting multiple rows inside this transaction will not trip it.

  -- Lock the mover first. Consistent lock order (mover before passed rows,
  -- then passed rows in ascending position order) avoids deadlocks between
  -- concurrent coups.
  select p.position, p.votes_balance
  into v_current_position, v_balance
  from players p
  where p.id = p_player_id
  for update;

  if not found then
    raise exception 'player % not found', p_player_id;
  end if;

  -- Already Supreme Leader, nothing to do.
  if v_current_position = 1 then
    return query select v_current_position, v_current_position, 0, v_balance;
    return;
  end if;

  v_desired_target := greatest(1, v_current_position - p_spots);

  -- Lock the rows to be shifted (ascending order to match other callers).
  perform 1
  from players
  where position between v_desired_target and v_current_position - 1
  order by position
  for update;

  -- Walk destination positions from v_current_position-1 down to the desired
  -- target, accumulating cost until we run out of balance.
  v_affordable_target := v_current_position;
  for v_pos in reverse (v_current_position - 1) .. v_desired_target loop
    v_cost := vote_cost_for_position(v_pos);
    exit when v_running_cost + v_cost > v_balance;
    v_running_cost := v_running_cost + v_cost;
    v_affordable_target := v_pos;
  end loop;

  -- Can't afford a single spot: no-op.
  if v_affordable_target = v_current_position then
    return query select v_current_position, v_current_position, 0, v_balance;
    return;
  end if;

  -- Reign bookkeeping: if we are taking position 1, close whatever reign is
  -- open (there should only be one, by the unique partial index) and open
  -- a new one. Do this BEFORE the shift so the ended reign belongs to the
  -- player who was actually at #1 at the moment of the coup.
  if v_affordable_target = 1 then
    update reigns
      set ended_at = now()
      where ended_at is null;
    insert into reigns (player_id) values (p_player_id);
  end if;

  -- Shift passed players down by one each. The deferred unique constraint
  -- tolerates the transient duplication (mover still occupies its row).
  update players
    set position = position + 1
    where position between v_affordable_target and v_current_position - 1;

  -- Move the mover, deduct votes.
  update players
    set position = v_affordable_target,
        votes_balance = votes_balance - v_running_cost
    where id = p_player_id;

  -- Record the coup for ticker, overthrown emails, earned slogans.
  insert into coups (player_id, from_position, to_position, votes_spent)
  values (p_player_id, v_current_position, v_affordable_target, v_running_cost);

  return query select
    v_current_position,
    v_affordable_target,
    v_running_cost,
    (v_balance - v_running_cost);
end;
$$;


-- join_board: create a new player at max(position) + 1. Transactional so
-- two simultaneous signups cannot land on the same position.
create or replace function join_board(
  p_user_id uuid,
  p_display_name text,
  p_country_code text,
  p_region region,
  p_slogan_id uuid
)
returns players
language plpgsql
security definer
set search_path = public
as $$
declare
  v_next_position integer;
  v_player players;
begin
  -- Serialize with other joins. Any FOR UPDATE on the players table will
  -- block here; and stage_coup's existing locks on affected rows don't
  -- affect max(position) because we're inserting at the tail.
  select coalesce(max(position), 0) + 1 into v_next_position from players;

  insert into players (
    id, display_name, country_code, region, position, slogan_id
  ) values (
    p_user_id, p_display_name, upper(p_country_code), p_region, v_next_position, p_slogan_id
  )
  returning * into v_player;

  return v_player;
end;
$$;


-- credit_votes: called by the Stripe webhook after a verified purchase.
-- Idempotent via purchases.stripe_payment_intent_id unique constraint.
-- Returns the inserted purchase row, or null if this intent was already seen.
create or replace function credit_votes(
  p_player_id uuid,
  p_pack pack,
  p_amount_cents integer,
  p_currency text,
  p_votes_granted integer,
  p_stripe_payment_intent_id text
)
returns purchases
language plpgsql
security definer
set search_path = public
as $$
declare
  v_purchase purchases;
begin
  -- Try to record the purchase. On conflict (intent already seen), do nothing.
  insert into purchases (
    player_id, pack, amount_cents, currency, votes_granted, stripe_payment_intent_id
  ) values (
    p_player_id, p_pack, p_amount_cents, p_currency, p_votes_granted, p_stripe_payment_intent_id
  )
  on conflict (stripe_payment_intent_id) do nothing
  returning * into v_purchase;

  -- Already credited: return null, let the webhook short-circuit with 200.
  -- (ON CONFLICT DO NOTHING leaves v_purchase.id null when no row was
  -- inserted; check the primary key explicitly rather than the row-is-null
  -- form, which is only true when every field is null.)
  if v_purchase.id is null then
    return null;
  end if;

  -- Credit the player and flip has_purchased so packs can be shown.
  update players
    set votes_balance = votes_balance + p_votes_granted,
        has_purchased = true
    where id = p_player_id;

  return v_purchase;
end;
$$;
