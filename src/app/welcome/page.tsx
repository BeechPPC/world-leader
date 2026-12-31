import type { Metadata } from "next";
import Link from "next/link";
import { ScreenShell } from "@/components/screen-shell";

export const metadata: Metadata = {
  title: "You're on the board · World Leader Board",
};

export default function WelcomePage() {
  return (
    <ScreenShell width="narrow" showWordmark={false}>
      <section
        style={{
          padding: "56px 16px 0",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: "var(--color-lime)",
          }}
        >
          YOU&rsquo;RE ON THE BOARD
        </div>
        <div
          className="text-[60px] md:text-[88px]"
          style={{
            marginTop: 14,
            fontFamily: "var(--font-unbounded)",
            fontWeight: 900,
            lineHeight: 1,
            color: "var(--color-lime)",
          }}
        >
          #1,204
        </div>
        <h1
          style={{
            margin: "14px 0 0",
            fontFamily: "var(--font-unbounded)",
            fontWeight: 700,
            fontSize: 20,
            lineHeight: 1.3,
          }}
        >
          in the world. Dead last.
        </h1>
        <div
          style={{
            display: "inline-block",
            marginTop: 14,
            padding: "8px 14px",
            borderRadius: 999,
            background: "var(--color-surface)",
            border: "1.5px solid var(--color-border)",
            fontSize: 13,
            fontWeight: 600,
            color: "var(--color-text-soft)",
          }}
        >
          #88 of 88 in Oceania
        </div>
      </section>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          padding: "32px 16px 0",
        }}
      >
        <NeighbourRow
          rank={1203}
          initials="TH"
          initialsColor="#7CE0FF"
          name="Tom H."
          sub="United Kingdom · Europe"
          slogan="Paid actual money for this."
        />
        <YouRow
          rank={1204}
          initials="CB"
          name="You"
          sub="Australia · Oceania"
          slogan="Just here for the view."
        />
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
      </div>

      <div style={{ marginTop: "auto", padding: "28px 16px 20px" }}>
        <Link
          href="/board"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 56,
            borderRadius: 16,
            background: "var(--color-lime)",
            color: "var(--color-ground)",
            fontFamily: "var(--font-unbounded)",
            fontWeight: 700,
            fontSize: 15,
            textDecoration: "none",
          }}
        >
          Overthrow Tom H. · $1
        </Link>
        <p
          style={{
            margin: "10px 0 0",
            textAlign: "center",
            fontSize: 12,
            color: "var(--color-text-mute)",
          }}
        >
          One tap with Apple Pay, Google Pay or card
        </p>
        <Link
          href="/board"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 44,
            marginTop: 4,
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Just show me the board
        </Link>
      </div>
    </ScreenShell>
  );
}

function NeighbourRow({
  rank,
  initials,
  initialsColor,
  name,
  sub,
  slogan,
}: {
  rank: number;
  initials: string;
  initialsColor: string;
  name: string;
  sub: string;
  slogan: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "52px 36px minmax(0, 1fr)",
        alignItems: "center",
        columnGap: 10,
        padding: "9px 12px",
        borderRadius: 14,
        background: "var(--color-surface)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: 13,
          color: "var(--color-text-soft)",
        }}
      >
        {rank.toLocaleString()}
      </div>
      <div
        aria-hidden="true"
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: initialsColor,
          color: "var(--color-ground)",
          fontSize: 12,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {initials}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 600 }}>{name}</div>
        <div style={{ fontSize: 12, color: "var(--color-text-mute)" }}>
          {sub}
        </div>
        <div
          style={{
            fontSize: 12,
            fontStyle: "italic",
            color: "var(--color-text-soft)",
            marginTop: 2,
          }}
        >
          &ldquo;{slogan}&rdquo;
        </div>
      </div>
    </div>
  );
}

function YouRow({
  rank,
  initials,
  name,
  sub,
  slogan,
}: {
  rank: number;
  initials: string;
  name: string;
  sub: string;
  slogan: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "52px 36px minmax(0, 1fr)",
        alignItems: "center",
        columnGap: 10,
        padding: 12,
        borderRadius: 16,
        background: "var(--color-lime-tint)",
        border: "1.5px solid var(--color-lime)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: 13,
          color: "var(--color-lime)",
        }}
      >
        {rank.toLocaleString()}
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
        {initials}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700 }}>{name}</div>
        <div style={{ fontSize: 12, color: "var(--color-text-soft)" }}>
          {sub}
        </div>
        <div
          style={{
            fontSize: 12,
            fontStyle: "italic",
            color: "var(--color-text)",
            marginTop: 2,
          }}
        >
          &ldquo;{slogan}&rdquo;
        </div>
      </div>
    </div>
  );
}
