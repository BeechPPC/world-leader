import Link from "next/link";
import { LiveRefresher } from "@/components/live-refresher";
import { LiveTicker } from "@/components/live-ticker";
import { SupremeLeaderCard } from "@/components/supreme-leader-card";
import { VacantThroneCard } from "@/components/vacant-throne-card";
import { PlayerRow } from "@/components/player-row";
import { Wordmark } from "@/components/wordmark";
import { getLandingData, formatAgo } from "@/lib/board";

// The landing page reads live board state on every request.
// Cache Components requires an explicit opt-out of partial prerendering
// for routes that do uncached data fetches without Suspense.
export const instant = false;

// Inner-content container. Everything the eye reads lives inside one of
// these; sections themselves are full-viewport-width so coloured bands
// (ticker, How It Works) stretch edge to edge on desktop instead of
// floating inside dark gutters.
const container = "w-full max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12";

export default async function Home() {
  const data = await getLandingData();
  const isEmpty = data.totalPlayers === 0;

  return (
    <main
      className="w-full min-h-screen flex flex-col"
      style={{
        background: "var(--color-ground)",
        color: "var(--color-text)",
      }}
    >
      <LiveRefresher />

      <header
        className="w-full"
        style={{ borderBottom: "1px solid var(--color-line)" }}
      >
        <div
          className={`${container} flex items-center justify-between`}
          style={{ padding: "14px 16px" }}
        >
          <Wordmark />
          <Link
            href="/join"
            style={{
              display: "flex",
              alignItems: "center",
              minHeight: 44,
              padding: "0 16px",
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
        </div>
      </header>

      <section className="w-full py-8 md:py-12 lg:py-20">
        <div
          className={`${container} lg:grid lg:grid-cols-[1.1fr_1fr] lg:gap-12 xl:gap-20 lg:items-center`}
        >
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
              className="text-[34px] sm:text-[44px] md:text-[56px] lg:text-[72px] xl:text-[84px]"
              style={{
                margin: "14px 0 0",
                fontFamily: "var(--font-unbounded)",
                fontWeight: 900,
                lineHeight: 1,
                letterSpacing: "-0.01em",
              }}
            >
              Become a world leader for $1.
            </h1>
            <p
              className="text-[16px] md:text-[20px] lg:max-w-[520px]"
              style={{
                margin: "18px 0 0",
                lineHeight: 1.5,
                color: "var(--color-text-soft)",
              }}
            >
              Join free at the bottom. Pay $1 to stage a coup on the person
              above you. They can pay to take it back.
            </p>
            <div
              className="mt-6 lg:mt-8 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5"
            >
              <Link
                href="/join"
                className="inline-flex items-center justify-center no-underline"
                style={{
                  minHeight: 56,
                  padding: "0 28px",
                  borderRadius: 16,
                  background: "var(--color-lime)",
                  color: "var(--color-ground)",
                  fontFamily: "var(--font-unbounded)",
                  fontWeight: 700,
                  fontSize: 16,
                }}
              >
                {isEmpty ? "Be the first · Free" : "Join at the bottom · Free"}
              </Link>
              <span
                style={{
                  fontSize: 13,
                  color: "var(--color-text-mute)",
                }}
              >
                {isEmpty
                  ? "No players yet. The floor is open."
                  : `${data.totalPlayers.toLocaleString()} ${pluralize(
                      "player",
                      data.totalPlayers,
                    )} across ${data.regionCount} ${pluralize(
                      "region",
                      data.regionCount,
                    )}`}
              </span>
            </div>
          </div>

          <div className="mt-8 lg:mt-0">
            {data.supremeLeader ? (
              <SupremeLeaderCard
                name={data.supremeLeader.name}
                subline={`${data.supremeLeader.country} · In power for ${data.supremeLeader.inPower}`}
                slogan={data.supremeLeader.slogan ?? "No slogan yet."}
                bare
              />
            ) : (
              <VacantThroneCard bare />
            )}
          </div>
        </div>
      </section>

      {data.latestCoup ? (
        <LiveTicker>
          {data.latestCoup.moverName} took #{data.latestCoup.toPosition} ·{" "}
          {formatAgo(data.latestCoup.happenedAt)}
        </LiveTicker>
      ) : null}

      {data.nextPlayers.length > 0 ? (
        <section className="w-full py-8 lg:py-12">
          <div className={container}>
            <h2
              style={{
                margin: "0 0 14px",
                fontFamily: "var(--font-unbounded)",
                fontWeight: 700,
                fontSize: 12,
                letterSpacing: "0.08em",
                color: "var(--color-text-soft)",
              }}
            >
              NEXT IN LINE
            </h2>
            <div className="flex flex-col gap-2 max-w-[720px]">
              {data.nextPlayers.map((p) => (
                <PlayerRow key={p.id} {...p} />
              ))}
            </div>
            <Link
              href="/board"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: 44,
                marginTop: 16,
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              See the whole board →
            </Link>
          </div>
        </section>
      ) : null}

      <section
        className="w-full py-12 md:py-16 lg:py-24"
        style={{
          background: "var(--color-surface)",
          borderTop: "1px solid var(--color-line)",
          borderBottom: "1px solid var(--color-line)",
        }}
      >
        <div className={container}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: "var(--color-lime)",
            }}
          >
            HOW IT WORKS
          </div>
          <h2
            className="text-[26px] md:text-[36px] lg:text-[44px]"
            style={{
              margin: "10px 0 0",
              fontFamily: "var(--font-unbounded)",
              fontWeight: 900,
              lineHeight: 1.1,
              maxWidth: 640,
            }}
          >
            Three steps to meaningless glory.
          </h2>

          <div className="mt-8 lg:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-14">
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
        </div>
      </section>

      <footer
        className="w-full mt-auto"
        style={{
          padding: "28px 16px 24px",
          textAlign: "center",
          fontSize: 12,
          lineHeight: 1.5,
          color: "var(--color-text-mute)",
        }}
      >
        <div className={container}>
          A joke. Not affiliated with any real government or leader.
          <br />
          No prizes. No refunds. Adults only.
        </div>
      </footer>
    </main>
  );
}

function pluralize(word: string, n: number): string {
  return n === 1 ? word : `${word}s`;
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
    <div className="lg:border-l lg:pl-6" style={{ borderColor: "var(--color-line)" }}>
      <div
        className="text-[40px] lg:text-[56px]"
        style={{
          fontFamily: "var(--font-unbounded)",
          fontWeight: 900,
          lineHeight: 1,
          color: "var(--color-lime)",
        }}
      >
        {n}
      </div>
      <div
        className="text-[18px] lg:text-[22px]"
        style={{
          marginTop: 12,
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        {title}
      </div>
      <div
        className="text-[14px] lg:text-[16px]"
        style={{
          marginTop: 8,
          lineHeight: 1.5,
          color: "var(--color-text-soft)",
        }}
      >
        {body}
      </div>
    </div>
  );
}
