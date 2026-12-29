# World Leader Board: design spec

The six screens in `screens/` are the source of truth. Open them in a browser at phone width. Every style is inline on the element, so exact values can be read straight from the markup. This file summarises the system so new screens stay consistent.

The look is a dark arcade scoreboard: near-black ground, one loud lime accent, gold reserved for the Supreme Leader, coral reserved for being overthrown. No gradients, no emoji, no drop shadows.

## Screens

| File | Screen | Route |
|---|---|---|
| `landing.html` | Landing page, logged out | `/` |
| `join-1-sign-in.html` | Join step 1: sign in | `/join` |
| `join-2-name-country-slogan.html` | Join step 2: name, country, slogan | `/join/profile` |
| `arrival.html` | Arrival: "Dead last" | `/welcome` |
| `board.html` | The board, signed in | `/` (signed in) |
| `slogan-picker.html` | Campaign slogan picker | `/slogan` |

The files link to each other, so the flow can be clicked through. They are static: the pack selector and slogan selection show their default state only. Player names, slogans and numbers are sample data.

## Colour

| Token | Hex | Use |
|---|---|---|
| ground | `#0A0D18` | Page background, inset stat tiles, unselected pack buttons |
| surface | `#141929` | Rows, cards, ticker strip, buy bar |
| surface-locked | `#0F1322` | Locked slogan rows |
| line | `#232A40` | Hairlines, progress track, bar track |
| border | `#2A3250` | Pill and input borders |
| text | `#F2F4FA` | Primary text |
| text-soft | `#C9D2E3` | Secondary text, slogans, rank numbers |
| text-mute | `#9BA4BA` | Captions, helper text |
| lime | `#C8FF3E` | The accent: primary buttons, your row, selected state, gains |
| lime-tint | `#18210B` | Background of your row and selected options |
| gold | `#FFC940` | Supreme Leader only |
| gold-tint | `#1A1708` | Supreme Leader card background |
| gold-text | `#FFF3C9` / `#D9CFA6` | Slogan and caption on the gold card |
| coral | `#FF6B81` | Overthrown: live dot, losses, "take it back" button |
| bar-idle | `#5C6A94` | Non-leading Region War bars, unselected radio rings |
| silver / bronze | `#DCE3F0` / `#E59B62` | Rank numerals for positions 2 and 3 |
| avatar tints | `#FFB86B` `#6BF0B0` `#FF9CC2` `#7CE0FF` `#B69CFF` | Initials circles, assigned per player |

Text on lime, coral and avatar tints is always `#0A0D18`. Lime, gold and coral each mean one thing. Do not use them decoratively.

## Type

Loaded from Google Fonts: `Unbounded` (500, 700, 900) and `Inter` (400, 500, 600, 700).

| Use | Font | Size / weight |
|---|---|---|
| Wordmark | Unbounded | 14px / 900, letter-spacing 0.02em; "LEADER" in lime |
| Landing headline | Unbounded | 30px / 900, line-height 1.18 |
| Screen headline | Unbounded | 26px / 900, line-height 1.2 |
| Arrival rank | Unbounded | 60px / 900, lime |
| Supreme Leader name | Unbounded | 26 to 28px / 700 |
| Section heading | Unbounded | 12px / 700, letter-spacing 0.08em, uppercase |
| Rank numeral | Unbounded | 15px / 700 (13px for four digits) |
| Primary button label | Unbounded | 15px / 700 |
| Player name | Inter | 15px / 600 (700 for "You") |
| Body | Inter | 16px / 400, line-height 1.5 |
| Slogan | Inter | 12 to 15px, italic |
| Caption | Inter | 12px / 400 |
| Eyebrow label | Inter | 11 to 12px / 700, letter-spacing 0.08 to 0.1em, uppercase |

Unbounded is for numbers, headings and primary buttons only. Everything else is Inter.

## Layout

- Designed at 390px wide. Page gutter 16px.
- Radii: rows and inputs 14px; cards and primary buttons 16px; large cards 20px; buy bar 24px top corners; pills and bars 999px.
- Borders are 1.5px. Selected and "you" states use a lime border plus `lime-tint` fill.
- Gap between stacked rows 4px. Section headings sit 22px above their content.
- Minimum touch target 44px; primary buttons are 56px tall.

## Components

- **Player row**: grid of rank numeral (34px), initials avatar (36px circle), then name, "Country · Region" and italic slogan; movement arrow on the right (lime up, coral down, mute dash). Surface background, 14px radius.
- **Your row**: same content with a lime border and `lime-tint` fill, a "Pick your campaign slogan" link, and, when overthrown, a full-width coral button: "[Name] staged a coup" on the left, "Take #46 back · $1" on the right.
- **Supreme Leader card**: gold border on `gold-tint`, crown icon and "SUPREME LEADER" label, name, slogan, two inset tiles ("IN POWER", "TO OVERTHROW"), and a large faint "1" numeral in the top-right corner (decorative, hidden from screen readers).
- **Live ticker**: one-line strip with a pulsing coral dot and "LIVE". The pulse stops under `prefers-reduced-motion`.
- **Region tabs**: horizontally scrolling pills with no visible scrollbar; the selected pill is solid lime.
- **Region War**: label, horizontal bar, total. The leading region's bar is lime; the rest are `bar-idle`.
- **Buy bar**: four pack buttons in a row (votes, price, per-vote price) and a full-width lime call-to-action whose label follows the selected pack: "Climb 1 spot · $1" or "Buy 10 votes · $5". In the real app this is fixed to the bottom of the viewport; in `board.html` it sits at the end of the page.
- **Slogan option**: full-width button with italic text and a radio ring on the right. Locked options use a dashed border, a lock icon and the unlock requirement; the Supreme Leader slogan is locked in gold.
- **Step header**: back arrow, two-segment progress bar, "Step 1 of 2".
- **Inputs**: 52px tall, surface fill, 1.5px border, 14px radius, 16px text, visible label above.
- **Icons**: inline stroke SVG (crown, lightning bolt, lock, back chevron). No icon font, no emoji.

## Behaviour the static files do not show

- A coup should visibly animate: the mover's row slides up and the passed row slides down.
- The board and ticker update live.
- Region tabs filter the board to that region and switch rank numbers to regional ranks.
- Packs appear only after a player's first purchase.
- The "Sore Loser pack" card in the slogan picker is a placeholder for a later version. Hide it in version one.

## Accessibility

- Use real `<button>`, `<a>`, `<input>` and `<label>` elements, as the screens do.
- Keep the contrast of the palette above; do not lighten the ground or dim the mute text.
- Up and down movement is shown by arrow direction as well as colour.
- Respect `prefers-reduced-motion` for the ticker pulse and the coup animation.
