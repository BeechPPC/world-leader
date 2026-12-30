import Link from "next/link";
import { LiveTicker } from "@/components/live-ticker";
import { SupremeLeaderCard } from "@/components/supreme-leader-card";
import { PlayerRow } from "@/components/player-row";
import { Wordmark } from "@/components/wordmark";

const nextPlayers = [
  {
    rank: 2,
    name: "Sofia M.",
    initials: "SM",
    initialsColor: "#FFB86B",
    country: "Brazil",
    region: "S. America",
    slogan: "Paid $14 to be here. Worth it.",
  },
  {
    rank: 3,
    name: "Liam O.",
    initials: "LO",
    initialsColor: "#6BF0B0",
    country: "Ireland",
    region: "Europe",
    slogan: "Was #2 for nine glorious minutes.",
  },
  {
    rank: 4,
    name: "Aroha P.",
    initials: "AP",
    initialsColor: "#FF9CC2",
    country: "New Zealand",
    region: "Oceania",
    slogan: "My therapist calls this 'a choice'.",
  },
];

const supremeLeader = {
  name: "Kenji T.",
  subline: "Japan · In power for 2h 14m",
  slogan:
    "Mum said I would never amount to anything, look at me now... leader of the world.",
};

export default function Home() {
  return (
    <div
      className="w-full max-w-[480px] md:max-w-[640px] lg:max-w-[1040px] mx-auto min-h-screen flex flex-col"
      style={{
        boxSizing: "border-box",
        background: "var(--color-ground)",
        color: "var(--color-text)",
      }}
    >
      <header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
        }}
      >
        <Wordmark />
        <Link
          href="/join"
          style={{
            display: "flex",
            alignItems: "center",
            minHeight: 44,
            padding: "0 14px",
            borderRadius: 999,
            border: "1.5px solid var(--color-border)",
            color: "var(--color-text)",
            fontSize: 13,
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Log in
        </Link>
      </header>

      <section className="px-4 pt-5 pb-6 lg:px-6 lg:pt-10 lg:pb-12 lg:grid lg:grid-cols-[1fr_minmax(320px,420px)] lg:gap-10 lg:items-center">
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: "var(--color-lime)",
            }}
          >
            THE WORLD&rsquo;S MOST MEANINGLESS LEADERBOARD
          </div>
          <h1
            className="text-[30px] md:text-[42px] lg:text-[64px]"
            style={{
              margin: "12px 0 0",
              fontFamily: "var(--font-unbounded)",
              fontWeight: 900,
              lineHeight: 1.05,
            }}
          >
            Become a world leader for $1.
          </h1>
          <p
            className="text-[16px] md:text-[18px] lg:max-w-[460px]"
            style={{
              margin: "14px 0 0",
              lineHeight: 1.5,
              color: "var(--color-text-soft)",
            }}
          >
            Join free at the bottom. Pay $1 to stage a coup on the person above
            you. They can pay to take it back.
          </p>
          <Link
            href="/join"
            className="flex items-center justify-center mt-5 lg:max-w-[340px] no-underline"
            style={{
              minHeight: 56,
              borderRadius: 16,
              background: "var(--color-lime)",
              color: "var(--color-ground)",
              fontFamily: "var(--font-unbounded)",
              fontWeight: 700,
              fontSize: 15,
            }}
          >
            Join at the bottom · Free
          </Link>
          <p
            className="mt-2.5 text-center lg:text-left"
            style={{
              fontSize: 12,
              color: "var(--color-text-mute)",
            }}
          >
            {/* TODO: replace with live player count + region count from Supabase */}
            1,203 players across 5 regions
          </p>
        </div>

        {/* Supreme Leader card in the hero, desktop only. */}
        <div className="hidden lg:block">
          <SupremeLeaderCard {...supremeLeader} bare />
        </div>
      </section>

      <LiveTicker>Sofia M. overthrew Liam O. for #2 · 12s ago</LiveTicker>

      {/* Supreme Leader card in the mobile/tablet position. */}
      <div className="lg:hidden">
        <SupremeLeaderCard {...supremeLeader} />
      </div>

      <div className="mx-auto w-full lg:max-w-[600px] flex flex-col gap-1 px-4 pt-3 lg:px-0 lg:pt-6">
        {nextPlayers.map((p) => (
          <PlayerRow key={p.rank} {...p} />
        ))}
      </div>

      <Link
        href="/board"
        className="flex items-center justify-center mt-1.5 lg:mt-2"
        style={{
          minHeight: 44,
          margin: "6px 16px 0",
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        See the whole board
      </Link>

      <section
        className="mx-4 lg:mx-6 mt-4 lg:mt-8"
        style={{
          padding: "18px 16px",
          borderRadius: 20,
          background: "var(--color-surface)",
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
          HOW IT WORKS
        </h2>
        <div className="mt-4 flex flex-col gap-4 md:grid md:grid-cols-3 md:gap-6 lg:gap-10 lg:mt-6">
          <HowItWorksStep
            n={1}
            title="Join free"
            body="You start dead last. Everyone does."
          />
          <HowItWorksStep
            n={2}
            title="Pay $1, stage a coup"
            body="You go up. The person you passed goes down."
          />
          <HowItWorksStep
            n={3}
            title="Get overthrown, take it back"
            body="Or don't. It means nothing either way."
          />
        </div>
      </section>

      <footer
        className="mt-auto"
        style={{
          padding: "24px 16px 22px",
          textAlign: "center",
          fontSize: 12,
          lineHeight: 1.5,
          color: "var(--color-text-mute)",
        }}
      >
        A joke. Not affiliated with any real government or leader.
        <br />
        No prizes. No refunds. Adults only.
      </footer>
    </div>
  );
}

function HowItWorksStep({
  n,
  title,
  body,
}: {
  n: number;
  title: string;
  body: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "32px minmax(0, 1fr)",
        columnGap: 12,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-unbounded)",
          fontWeight: 900,
          fontSize: 22,
          color: "var(--color-lime)",
        }}
      >
        {n}
      </div>
      <div>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{title}</div>
        <div
          style={{
            fontSize: 13,
            lineHeight: 1.45,
            color: "var(--color-text-soft)",
            marginTop: 2,
          }}
        >
          {body}
        </div>
      </div>
    </div>
  );
}
