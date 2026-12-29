# World Leader Board: build brief

Domain: **worldleader.online** (owned). Brand name on the site: **World Leader Board**.

A just-for-fun, deliberately meaningless worldwide leaderboard. Everyone joins free at the bottom. Paying moves you up; the people you pass move down. Nobody ever shares a position. The theme is comic politics: you are not climbing a ranking, you are seizing power.

This is a side project, not a full-time product. Keep version one small, fast and funny.

## Read this first

- The design is final for version one. Match it. The six screens are in `design/screens/*.html` and the tokens and components are in `design/DESIGN.md`. Do not restyle, substitute fonts or invent a new look.
- The names, slogans and numbers in the screens are sample data. Never seed the live board with fake players.
- Anything listed under "Open decisions" is not settled. Ask Chris before building it.

## Vocabulary (use these words in the UI and the code)

| Term | Meaning |
|---|---|
| Vote | The currency. One vote moves you up one spot outside the Cabinet. |
| Coup | Passing the player above you. "X overthrew Y", "X staged a coup". |
| Supreme Leader | Position 1. |
| The Cabinet | Positions 1 to 10. |
| The Backbench | Position 11 and below. |
| Campaign slogan | The one-line quote under a player's name. Presets only. |
| Region War | Regions ranked by votes bought this week. |

## Rules

### Positions

- Every player holds exactly one world position. No ties, ever.
- New players join at the bottom (last position).
- A coup of N spots moves the player up N positions; each of the N players passed moves down exactly one.
- Regional and country ranks are derived: the count of players from the same region (or country) above you, plus one. Do not store them.

### Cost of a coup, by the position you are moving into

| Moving into | Votes per spot |
|---|---|
| Position 11 or lower | 1 |
| Positions 2 to 10 | 2 |
| Position 1 | 5 |

A multi-spot coup costs the sum of each spot's cost. If the player cannot afford the full move, move as far as the balance allows and keep the remainder in their balance. Votes never expire.

### Packs (USD)

| Price | Votes | Per vote |
|---|---|---|
| $1 | 1 | $1.00 |
| $5 | 10 | 50c |
| $10 | 25 | 40c |
| $20 | 60 | 33c |

- The $1 purchase is the impulse buy. From a "Take #46 back · $1" or "Overthrow Tom H. · $1" button it buys one vote and spends it immediately as a one-spot coup.
- Show packs only after a player's first purchase. The first decision must stay at $1.
- No prizes, no payouts, no chance element. Nothing can be won. Keep it that way so it is never gambling.

## Player journey

1. **Landing (`/`)**: the live board itself, not a marketing page. Headline "Become a world leader for $1.", free join button, live ticker, Supreme Leader card, next players, "How it works". Readable without an account.
2. **Sign in**: Apple, Google, or an emailed sign-in link. No passwords.
3. **Name, country, slogan**: display name (filtered), country (auto-detected, editable; sets the region), pick a starter slogan.
4. **Arrival**: "#1,204 in the world. Dead last." with the player directly above and a one-tap "Overthrow [name] · $1".
5. **Board**: Supreme Leader card, The Cabinet, the player's own neighbourhood in The Backbench, Region War, buy bar fixed to the bottom of the viewport.
6. **Overthrown loop**: when a player is passed, email them "[Name] staged a coup. Take #46 back for $1." linking straight to a one-tap purchase. This loop is the main revenue driver.
7. **Share**: after any coup, offer a share image ("I'm #46 in the world at nothing").

## Campaign slogans

Presets only. Players never type a slogan. Each slogan has an unlock rule:

- `free`: starter set, available to everyone.
- `after_coup`: unlocked the first time the player stages a coup ("Sorry, not sorry.").
- `after_overthrown`: unlocked the first time the player is passed ("I'll be back.").
- `cabinet`: only selectable while in positions 1 to 10.
- `supreme`: only selectable while in position 1. Includes: "Mum said I would never amount to anything, look at me now... leader of the world."

If a player drops out of the rank a slogan requires, revert them to their last free slogan. The starter and sample slogans are in `design/screens/slogan-picker.html` and `board.html`. Paid slogan packs are out of scope for version one.

## Stack

- Next.js (App Router) on Vercel.
- Supabase: Postgres, auth (Apple, Google, magic link), realtime for the live board and ticker.
- Stripe: Apple Pay, Google Pay and card. USD pricing.
- Transactional email from a subdomain, `mail.worldleader.online`.

## Data model (starting point)

- **players**: `id` (auth user id), `display_name`, `country_code`, `region`, `position` (unique), `votes_balance`, `slogan_id`, `has_purchased`, `created_at`.
- **purchases**: `id`, `player_id`, `pack`, `amount_cents`, `currency`, `votes_granted`, `stripe_payment_intent_id` (unique), `created_at`.
- **coups**: `id`, `player_id`, `from_position`, `to_position`, `votes_spent`, `created_at`. Powers the ticker, the movement arrows, the overthrown emails and the earned slogans.
- **slogans**: `id`, `text`, `unlock_rule`.
- **reigns**: `player_id`, `started_at`, `ended_at`. Time in power for the Supreme Leader.

### The coup must be one atomic database operation

Write it as a single Postgres function (for example `stage_coup(player_id, spots)`) called server-side only:

1. Lock the mover and the rows being passed.
2. Work out the affordable distance from the cost table and the balance.
3. Shift the passed players down by one, move the player up, deduct the votes, insert the `coups` row, and open or close `reigns` if position 1 changed hands.
4. Make the `position` unique constraint deferrable so the shift does not violate it mid-transaction.

Two simultaneous coups must never produce a tie or a gap. Test this with concurrent calls.

Joining is also position-sensitive: assign `max(position) + 1` inside a transaction.

### Payments

- Credit votes only from the Stripe webhook, never from the client. Make it idempotent on `stripe_payment_intent_id`.
- For the $1 one-tap flow, the webhook credits one vote and then calls the coup function.
- Row-level security: players can read the board; only server code with the service role can change `position` or `votes_balance`.

## Email

- Set up SPF, DKIM and DMARC for `mail.worldleader.online` before sending anything. `.online` domains get less benefit of the doubt from spam filters and these emails are the revenue engine.
- Overthrown emails: default to at most one per player per hour, batching ("3 people have passed you"), with an unsubscribe link. Chris can tune the limit.

## SEO

Realistic targets are long-tail: "world leader board", "world leaderboard", "become a world leader", "who is the leader of the world", and joke "leader of [country]" pages. Do not expect to rank for "world leaders".

- Server-render `/`, `/region/[slug]` and `/country/[code]`, each with its own title, description and canonical URL.
- A public page per player (`/leader/[id]`) with a generated share image (`next/og`).
- `sitemap.xml`, `robots.txt`, structured data, clean URLs, fast pages.
- Every country and region page must be obviously a joke. Keep the footer line: "A joke. Not affiliated with any real government or leader."

## Moderation and legal

- Display names are the only free text. Filter profanity and slurs, and block names that impersonate real politicians or heads of state.
- Never use real leaders' names, faces or likenesses anywhere on the site or in share images.
- Terms must state: no prizes, no refunds, adults only, votes have no cash value. Chris should have the terms checked by a lawyer before taking payments; this brief is not legal advice.

## Regions

North America, South America, Europe, Asia, Oceania. Region is derived from country.

## Build order

1. Repo, Next.js scaffold, first Vercel deploy on worldleader.online.
2. Supabase schema, row-level security and sign-in.
3. The board (read-only) and the join flow. Ship this before payments so real players can start joining.
4. Stripe, the webhook and the coup function.
5. Email authentication records, then overthrown emails.
6. Region and country pages, player pages and share images.

## Out of scope for version one

- Shields or any defence for the Supreme Leader.
- Paid slogan packs (the "Sore Loser pack" in the picker design is a placeholder; hide it).
- A native app. Web only, so app-store fees do not apply.
- Free-text slogans.

## Open decisions (ask Chris)

- **Africa and the Middle East**: the region list has no home for these countries. Add regions, or fold them into existing ones?
- **Launch seeding**: an empty board is boring and nobody pays to pass no one. The plan is to get the first 50 to 100 real players on before promoting, possibly by giving early joiners a few free votes. How many, and for how long?
- **Currency display**: prices are USD. Show local-currency estimates or USD only?
- **Email provider**: not chosen.
- **Region tabs**: in the design they are visual only. Intended behaviour is to filter the board to that region and show regional ranks.
