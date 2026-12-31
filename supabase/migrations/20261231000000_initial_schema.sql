-- World Leader Board: initial schema
--
-- Invariants enforced here (see CLAUDE.md for the brief):
--   - Every player holds exactly one world position. No ties, no gaps.
--   - New players join at max(position) + 1 (last place).
--   - Position mutations happen only through stage_coup() and join_board().
--   - Regional and country ranks are derived at query time, never stored.
--   - Nothing on this board is a prize. No cash value.

-- Regions. Africa and the Middle East are an open decision in the brief;
-- add more enum values here when Chris calls it.
create type region as enum (
  'north_america',
  'south_america',
  'europe',
  'asia',
  'oceania'
);

-- Vote packs sold through Stripe.
create type pack as enum ('p1', 'p5', 'p10', 'p20');

-- Preset campaign slogans. Players never type free-text slogans.
create type slogan_unlock as enum (
  'free',
  'after_coup',
  'after_overthrown',
  'cabinet',
  'supreme'
);

create table slogans (
  id uuid primary key default gen_random_uuid(),
  text text not null,
  unlock_rule slogan_unlock not null,
  created_at timestamptz not null default now()
);

-- Players. `position` is the single source of truth for board order.
-- The unique constraint is deferrable so stage_coup() can shift many
-- rows inside a single transaction without tripping it mid-flight.
create table players (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  country_code text not null check (char_length(country_code) = 2),
  region region not null,
  position integer not null check (position > 0),
  votes_balance integer not null default 0 check (votes_balance >= 0),
  slogan_id uuid references slogans (id) on delete set null,
  has_purchased boolean not null default false,
  created_at timestamptz not null default now(),
  constraint players_position_unique unique (position)
    deferrable initially deferred
);

create index players_region_idx on players (region);
create index players_country_idx on players (country_code);
create index players_position_idx on players (position);

-- Purchases. One row per completed Stripe webhook.
-- stripe_payment_intent_id is unique so the webhook is idempotent.
create table purchases (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references players (id) on delete cascade,
  pack pack not null,
  amount_cents integer not null check (amount_cents > 0),
  currency text not null default 'USD',
  votes_granted integer not null check (votes_granted > 0),
  stripe_payment_intent_id text not null unique,
  created_at timestamptz not null default now()
);

create index purchases_player_idx on purchases (player_id);
create index purchases_created_idx on purchases (created_at desc);

-- Coups. Powers the live ticker, movement arrows, overthrown emails
-- and earned slogans. to_position must be strictly less than from_position
-- (you only move up).
create table coups (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references players (id) on delete cascade,
  from_position integer not null,
  to_position integer not null,
  votes_spent integer not null check (votes_spent > 0),
  created_at timestamptz not null default now(),
  check (to_position < from_position)
);

create index coups_player_idx on coups (player_id);
create index coups_created_idx on coups (created_at desc);

-- Reigns. One row per Supreme Leader tenure.
-- ended_at is null while the reign is active; closed on next coup to #1.
create table reigns (
  id uuid primary key default gen_random_uuid(),
  player_id uuid not null references players (id) on delete cascade,
  started_at timestamptz not null default now(),
  ended_at timestamptz,
  check (ended_at is null or ended_at >= started_at)
);

-- At most one open reign at a time (there is only ever one Supreme Leader).
create unique index reigns_only_one_open on reigns ((1)) where ended_at is null;

create index reigns_player_idx on reigns (player_id);
create index reigns_started_idx on reigns (started_at desc);
