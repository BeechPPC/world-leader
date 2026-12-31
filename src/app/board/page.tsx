import type { Metadata } from "next";
import Link from "next/link";
import { ScreenShell } from "@/components/screen-shell";
import { Wordmark } from "@/components/wordmark";
import { LiveTicker } from "@/components/live-ticker";
import { SupremeLeaderCard } from "@/components/supreme-leader-card";
import { PlayerRow } from "@/components/player-row";
import { BoltIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "The board · World Leader Board",
};

const REGIONS = ["World", "N. America", "S. America", "Europe", "Asia", "Oceania"];

const CABINET = [
  {
    rank: 2,
    name: "Sofia M.",
    initials: "SM",
    initialsColor: "#FFB86B",
    country: "Brazil",
    region: "S. America",
    slogan: "Paid $14 to be here. Worth it.",
    movement: { direction: "up" as const, amount: 2 },
  },
  {
    rank: 3,
    name: "Liam O.",
    initials: "LO",
    initialsColor: "#6BF0B0",
    country: "Ireland",
    region: "Europe",
    slogan: "Was #2 for nine glorious minutes.",
    movement: { direction: "down" as const, amount: 1 },
  },
  {
    rank: 4,
    name: "Aroha P.",
    initials: "AP",
    initialsColor: "#FF9CC2",
    country: "New Zealand",
    region: "Oceania",
    slogan: "My therapist calls this 'a choice'.",
    movement: { direction: "up" as const, amount: 5 },
  },
  {
    rank: 5,
    name: "Dave R.",
    initials: "DR",
    initialsColor: "#7CE0FF",
    country: "Canada",
    region: "N. America",
    slogan: "Fifth in the world at nothing.",
    movement: { direction: "up" as const, amount: 1 },
  },
  {
    rank: 6,
    name: "Yuki S.",
    initials: "YS",
    initialsColor: "#B69CFF",
    country: "Japan",
    region: "Asia",
    slogan: "Tell my boss I'm busy.",
    movement: { direction: "down" as const, amount: 2 },
  },
  {
    rank: 7,
    name: "Mia K.",
    initials: "MK",
    initialsColor: "#FFB86B",
    country: "Australia",
    region: "Oceania",
    slogan: "Putting this on my résumé.",
    movement: { direction: "down" as const, amount: 1 },
  },
  {
    rank: 8,
    name: "Carlos V.",
    initials: "CV",
    initialsColor: "#6BF0B0",
    country: "Mexico",
    region: "N. America",
    slogan: "Cabinet member. My dog is proud.",
    movement: { direction: "up" as const, amount: 4 },
  },
  {
    rank: 9,
    name: "Hana L.",
    initials: "HL",
    initialsColor: "#FF9CC2",
    country: "South Korea",
    region: "Asia",
    slogan: "I don't know why I'm here either.",
    movement: { direction: "none" as const },
  },
  {
    rank: 10,
    name: "Elsa N.",
    initials: "EN",
    initialsColor: "#7CE0FF",
    country: "Sweden",
    region: "Europe",
    slogan: "Clinging on by one dollar.",
    movement: { direction: "down" as const, amount: 3 },
  },
];

const REGION_WAR = [
  { name: "Asia", percent: 100, votes: "4,210", leader: true },
  { name: "Europe", percent: 92, votes: "3,880" },
  { name: "N. America", percent: 84, votes: "3,540" },
  { name: "Oceania", percent: 46, votes: "1,920" },
  { name: "S. America", percent: 31, votes: "1,310" },
];

export default function BoardPage() {
  return (
    <ScreenShell width="wide" header={<BoardHeader votes={12} />}>
      <LiveTicker>Sofia M. overthrew Liam O. for #2 · 12s ago</LiveTicker>

      <RegionTabs />

      <div className="lg:grid lg:grid-cols-[1fr_minmax(320px,380px)] lg:gap-6 lg:px-4 lg:pt-2">
        <div>
          <SupremeLeaderCard
            name="Kenji T."
            subline="Japan · Asia"
            slogan="Mum said I would never amount to anything, look at me now... leader of the world."
            stats={{ inPower: "2h 14m", toOverthrow: "5 votes" }}
          />

          <SectionHeading sideNote="Top 10 · 2 votes per spot">
            THE CABINET
          </SectionHeading>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              padding: "0 16px",
            }}
          >
            {CABINET.map((p) => (
              <PlayerRow key={p.rank} {...p} truncateSlogan minHeight={56} />
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "14px 16px 4px",
              fontSize: 12,
              color: "var(--color-text-mute)",
            }}
          >
            <span
              style={{
                flex: 1,
                height: 1,
                background: "var(--color-line)",
              }}
            />
            <span>35 players between you and the Cabinet</span>
            <span
              style={{
                flex: 1,
                height: 1,
                background: "var(--color-line)",
              }}
            />
          </div>

          <SectionHeading sideNote="1 vote per spot" paddingTop={14}>
            THE BACKBENCH
          </SectionHeading>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              padding: "0 16px",
            }}
          >
            <PlayerRow
              rank={46}
              name="Lukas W."
              initials="LW"
              initialsColor="#B69CFF"
              country="Germany"
              region="Europe"
              slogan="Sorry, not sorry."
              movement={{ direction: "up", amount: 1 }}
              truncateSlogan
              minHeight={56}
            />
            <YouBackbenchCard />
            <PlayerRow
              rank={48}
              name="Priya D."
              initials="PD"
              initialsColor="#7CE0FF"
              country="India"
              region="Asia"
              slogan="Just here for the view."
              movement={{ direction: "none" }}
              truncateSlogan
              minHeight={56}
            />
          </div>
        </div>

        <div>
          <RegionWar />
        </div>
      </div>

      <BuyBar />
    </ScreenShell>
  );
}

function BoardHeader({ votes }: { votes: number }) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 16px 12px",
      }}
    >
      <Wordmark />
      <button
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          minHeight: 44,
          padding: "0 14px",
          borderRadius: 999,
          border: "1.5px solid var(--color-border)",
          background: "var(--color-surface)",
          color: "var(--color-text)",
          fontSize: 13,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        <BoltIcon fill="var(--color-lime)" />
        <span>
          <span style={{ fontFamily: "var(--font-unbounded)", fontWeight: 700 }}>
            {votes}
          </span>{" "}
          votes
        </span>
      </button>
    </header>
  );
}

function RegionTabs() {
  return (
    <nav
      aria-label="Regions"
      style={{
        display: "flex",
        gap: 8,
        padding: "14px 16px",
        overflowX: "auto",
        whiteSpace: "nowrap",
        scrollbarWidth: "none",
      }}
    >
      {REGIONS.map((r, i) => {
        const active = i === 0;
        return (
          <button
            key={r}
            style={{
              minHeight: 44,
              padding: "0 16px",
              borderRadius: 999,
              border: `1.5px solid ${active ? "var(--color-lime)" : "var(--color-border)"}`,
              background: active ? "var(--color-lime)" : "transparent",
              color: active ? "var(--color-ground)" : "var(--color-text-soft)",
              fontSize: 13,
              fontWeight: active ? 700 : 600,
              flex: "none",
              cursor: "pointer",
            }}
          >
            {r}
          </button>
        );
      })}
    </nav>
  );
}

function SectionHeading({
  children,
  sideNote,
  paddingTop = 22,
}: {
  children: React.ReactNode;
  sideNote?: React.ReactNode;
  paddingTop?: number;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        padding: `${paddingTop}px 16px 10px`,
      }}
    >
      <h2
        style={{
          margin: 0,
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: 12,
          letterSpacing: "0.08em",
        }}
      >
        {children}
      </h2>
      {sideNote ? (
        <span style={{ fontSize: 12, color: "var(--color-text-mute)" }}>
          {sideNote}
        </span>
      ) : null}
    </div>
  );
}

function YouBackbenchCard() {
  return (
    <div
      style={{
        padding: 12,
        borderRadius: 16,
        background: "var(--color-lime-tint)",
        border: "1.5px solid var(--color-lime)",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "34px 36px minmax(0, 1fr) auto",
          alignItems: "center",
          columnGap: 10,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-unbounded)",
            fontWeight: 700,
            fontSize: 15,
            color: "var(--color-lime)",
          }}
        >
          47
        </div>
        <div
          aria-hidden="true"
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "var(--color-lime)",
            color: "var(--color-ground)",
            fontSize: 12,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          CB
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>You</div>
          <div style={{ fontSize: 12, color: "var(--color-text-soft)" }}>
            Australia · #6 in Oceania
          </div>
          <Link
            href="/slogan"
            style={{
              display: "inline-block",
              padding: "6px 0",
              fontSize: 12,
              fontWeight: 600,
              color: "var(--color-lime)",
            }}
          >
            Pick your campaign slogan
          </Link>
        </div>
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: "var(--color-coral)",
          }}
        >
          ▼ 1
        </div>
      </div>
      <button
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          minHeight: 48,
          padding: "8px 12px",
          borderRadius: 12,
          border: 0,
          background: "var(--color-coral)",
          color: "var(--color-ground)",
          textAlign: "left",
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>
          Lukas W. staged a coup
        </span>
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          Take #46 back · $1
        </span>
      </button>
    </div>
  );
}

function RegionWar() {
  return (
    <section
      className="mx-4 lg:mx-0 mt-[22px] lg:mt-0"
      style={{
        padding: 16,
        borderRadius: 20,
        background: "var(--color-surface)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
        }}
      >
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--font-unbounded)",
            fontWeight: 700,
            fontSize: 12,
            letterSpacing: "0.08em",
          }}
        >
          REGION WAR
        </h2>
        <span style={{ fontSize: 12, color: "var(--color-text-mute)" }}>
          Votes bought this week
        </span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          marginTop: 14,
        }}
      >
        {REGION_WAR.map((r) => (
          <RegionBar key={r.name} {...r} />
        ))}
      </div>
    </section>
  );
}

function RegionBar({
  name,
  percent,
  votes,
  leader = false,
}: {
  name: string;
  percent: number;
  votes: string;
  leader?: boolean;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "96px minmax(0, 1fr) 44px",
        alignItems: "center",
        columnGap: 10,
        fontSize: 13,
      }}
    >
      <span style={{ fontWeight: 600 }}>{name}</span>
      <span
        style={{
          height: 10,
          borderRadius: 999,
          background: "var(--color-line)",
          display: "block",
        }}
      >
        <span
          style={{
            display: "block",
            height: 10,
            borderRadius: 999,
            width: `${percent}%`,
            background: leader
              ? "var(--color-lime)"
              : "var(--color-bar-idle)",
          }}
        />
      </span>
      <span
        style={{
          fontFamily: "var(--font-unbounded)",
          fontWeight: 500,
          fontSize: 11,
          textAlign: "right",
          color: "var(--color-text-soft)",
        }}
      >
        {votes}
      </span>
    </div>
  );
}

function BuyBar() {
  const packs = [
    { votes: 1, price: "$1", per: "$1.00 each", selected: true },
    { votes: 10, price: "$5", per: "50c each", selected: false },
    { votes: 25, price: "$10", per: "40c each", selected: false },
    { votes: 60, price: "$20", per: "33c each", selected: false },
  ];
  return (
    <section
      aria-label="Buy moves"
      className="sticky bottom-0"
      style={{
        marginTop: "auto",
        padding: "16px 16px 20px",
        background: "var(--color-surface)",
        borderTop: "1.5px solid var(--color-border)",
        borderRadius: "24px 24px 0 0",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 8,
        }}
      >
        {packs.map((p) => (
          <button
            key={p.votes}
            aria-pressed={p.selected}
            style={{
              minHeight: 72,
              padding: "8px 4px",
              borderRadius: 14,
              border: `1.5px solid ${p.selected ? "var(--color-lime)" : "var(--color-border)"}`,
              background: p.selected
                ? "var(--color-lime-tint)"
                : "var(--color-ground)",
              color: "var(--color-text)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              cursor: "pointer",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-unbounded)",
                fontWeight: 700,
                fontSize: 18,
                color: p.selected
                  ? "var(--color-lime)"
                  : "var(--color-text)",
              }}
            >
              {p.votes}
            </span>
            <span style={{ fontSize: 13, fontWeight: 700 }}>{p.price}</span>
            <span style={{ fontSize: 11, color: "var(--color-text-mute)" }}>
              {p.per}
            </span>
          </button>
        ))}
      </div>
      <button
        style={{
          width: "100%",
          minHeight: 56,
          marginTop: 12,
          border: 0,
          borderRadius: 16,
          background: "var(--color-lime)",
          color: "var(--color-ground)",
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: 15,
          cursor: "pointer",
        }}
      >
        Climb 1 spot · $1
      </button>
      <p
        style={{
          margin: "10px 0 0",
          textAlign: "center",
          fontSize: 12,
          color: "var(--color-text-mute)",
        }}
      >
        Means absolutely nothing. No prizes. No refunds.
      </p>
    </section>
  );
}
