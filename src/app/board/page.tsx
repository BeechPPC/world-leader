import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ScreenShell } from "@/components/screen-shell";
import { Wordmark } from "@/components/wordmark";
import { LiveTicker } from "@/components/live-ticker";
import { LiveRefresher } from "@/components/live-refresher";
import { SupremeLeaderCard } from "@/components/supreme-leader-card";
import { PlayerRow } from "@/components/player-row";
import { BoltIcon } from "@/components/icons";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getBoardData, formatAgo } from "@/lib/board";

export const metadata: Metadata = {
  title: "The board · World Leader Board",
};

export const instant = false;

const REGIONS = ["World", "N. America", "S. America", "Europe", "Asia", "Oceania"];

export default async function BoardPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/join");

  const data = await getBoardData(user.id);
  if (!data.me) redirect("/join/profile");

  const totalBetween =
    data.me.position > 11 ? data.me.position - 11 : 0;
  const minRegionWarVotes = Math.max(
    ...data.regionWar.map((r) => r.votes),
    1,
  );

  return (
    <ScreenShell width="wide" header={<BoardHeader votes={data.me.votesBalance} />}>
      <LiveRefresher />
      {data.latestCoup ? (
        <LiveTicker>
          {data.latestCoup.moverName} took #{data.latestCoup.toPosition} ·{" "}
          {formatAgo(data.latestCoup.happenedAt)}
        </LiveTicker>
      ) : null}

      <RegionTabs />

      <div className="lg:grid lg:grid-cols-[1fr_minmax(320px,380px)] lg:gap-6 lg:px-4 lg:pt-2">
        <div>
          {data.supremeLeader ? (
            <SupremeLeaderCard
              name={data.supremeLeader.name}
              subline={`${data.supremeLeader.country} · ${data.supremeLeader.region}`}
              slogan={data.supremeLeader.slogan ?? "No slogan yet."}
              stats={{
                inPower: data.supremeLeader.inPower,
                toOverthrow: "5 votes",
              }}
            />
          ) : null}

          {data.cabinet.length > 0 ? (
            <>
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
                {data.cabinet.map((p) => (
                  <PlayerRow
                    key={p.id}
                    {...p}
                    truncateSlogan
                    minHeight={56}
                  />
                ))}
              </div>
            </>
          ) : null}

          {totalBetween > 0 ? (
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
              <span style={{ flex: 1, height: 1, background: "var(--color-line)" }} />
              <span>{totalBetween} between you and the Cabinet</span>
              <span style={{ flex: 1, height: 1, background: "var(--color-line)" }} />
            </div>
          ) : null}

          <SectionHeading sideNote="1 vote per spot" paddingTop={14}>
            {data.me.position >= 11 ? "THE BACKBENCH" : "YOUR NEIGHBOURHOOD"}
          </SectionHeading>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 4,
              padding: "0 16px",
            }}
          >
            {data.above ? (
              <PlayerRow
                {...data.above}
                truncateSlogan
                minHeight={56}
                movement={{ direction: "none" }}
              />
            ) : null}
            <YouBackbenchCard
              me={data.me}
            />
            {data.below ? (
              <PlayerRow
                {...data.below}
                truncateSlogan
                minHeight={56}
                movement={{ direction: "none" }}
              />
            ) : (
              <div
                style={{
                  padding: "14px 12px",
                  borderRadius: 14,
                  border: "1.5px dashed var(--color-border)",
                  textAlign: "center",
                  fontSize: 13,
                  color: "var(--color-text-mute)",
                }}
              >
                Nobody is below you. You are the floor.
              </div>
            )}
          </div>
        </div>

        <div>
          <RegionWar regions={data.regionWar} maxVotes={minRegionWarVotes} />
        </div>
      </div>

      <BuyBar
        showPacks={data.me.hasPurchased}
        aboveName={data.above?.name}
      />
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
      <div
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
        }}
      >
        <BoltIcon fill="var(--color-lime)" />
        <span>
          <span style={{ fontFamily: "var(--font-unbounded)", fontWeight: 700 }}>
            {votes}
          </span>{" "}
          {votes === 1 ? "vote" : "votes"}
        </span>
      </div>
    </header>
  );
}

function RegionTabs() {
  // V1: static. Region filtering is an open decision in the brief.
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
              border: `1.5px solid ${
                active ? "var(--color-lime)" : "var(--color-border)"
              }`,
              background: active ? "var(--color-lime)" : "transparent",
              color: active ? "var(--color-ground)" : "var(--color-text-soft)",
              fontSize: 13,
              fontWeight: active ? 700 : 600,
              flex: "none",
              cursor: "pointer",
            }}
            disabled={!active}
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

function YouBackbenchCard({
  me,
}: {
  me: NonNullable<Awaited<ReturnType<typeof getBoardData>>["me"]>;
}) {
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
          gridTemplateColumns: "34px 36px minmax(0, 1fr)",
          alignItems: "center",
          columnGap: 10,
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-unbounded)",
            fontWeight: 700,
            fontSize: me.position >= 1000 ? 13 : 15,
            color: "var(--color-lime)",
          }}
        >
          {me.position}
        </div>
        <div
          aria-hidden="true"
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: me.initialsColor,
            color: "var(--color-ground)",
            fontSize: 12,
            fontWeight: 700,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {me.initials}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700 }}>You</div>
          <div style={{ fontSize: 12, color: "var(--color-text-soft)" }}>
            {me.country} · {me.regionLabel}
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
            {me.slogan
              ? `"${me.slogan}"`
              : "Pick your campaign slogan"}
          </Link>
        </div>
      </div>
    </div>
  );
}

function RegionWar({
  regions,
  maxVotes,
}: {
  regions: { name: string; votes: number }[];
  maxVotes: number;
}) {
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
        {regions.map((r, i) => (
          <RegionBar
            key={r.name}
            name={r.name}
            votes={r.votes}
            percent={(r.votes / maxVotes) * 100}
            leader={i === 0 && r.votes > 0}
          />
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
  votes: number;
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
            width: `${Math.max(2, percent)}%`,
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
        {votes.toLocaleString()}
      </span>
    </div>
  );
}

function BuyBar({
  showPacks,
  aboveName,
}: {
  showPacks: boolean;
  aboveName: string | undefined;
}) {
  const ctaLabel = aboveName ? `Overthrow ${aboveName} · $1` : "Climb 1 spot · $1";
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
      {showPacks ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 8,
            marginBottom: 12,
          }}
        >
          {packs.map((p) => (
            <button
              key={p.votes}
              aria-pressed={p.selected}
              disabled
              style={{
                minHeight: 72,
                padding: "8px 4px",
                borderRadius: 14,
                border: `1.5px solid ${
                  p.selected ? "var(--color-lime)" : "var(--color-border)"
                }`,
                background: p.selected
                  ? "var(--color-lime-tint)"
                  : "var(--color-ground)",
                color: "var(--color-text)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
                cursor: "not-allowed",
                opacity: 0.85,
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
      ) : null}
      <button
        disabled
        style={{
          width: "100%",
          minHeight: 56,
          border: 0,
          borderRadius: 16,
          background: "var(--color-lime)",
          color: "var(--color-ground)",
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: 15,
          cursor: "not-allowed",
          opacity: 0.85,
        }}
      >
        {ctaLabel}
      </button>
      <p
        style={{
          margin: "10px 0 0",
          textAlign: "center",
          fontSize: 12,
          color: "var(--color-text-mute)",
        }}
      >
        Payments wire up when Stripe lands. Means absolutely nothing. No prizes. No refunds.
      </p>
    </section>
  );
}
