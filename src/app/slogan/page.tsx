import type { Metadata } from "next";
import Link from "next/link";
import { ScreenShell } from "@/components/screen-shell";
import { ScreenTitleHeader } from "@/components/step-header";
import {
  SloganOption,
  LockedSloganOption,
  LockedSupremeSlogan,
  SectionHeading,
} from "@/components/slogan-option";

export const metadata: Metadata = {
  title: "Pick your campaign slogan · World Leader Board",
};

const STARTER = [
  { text: "Just here for the view.", selected: true },
  { text: "Paid actual money for this.", selected: false },
  { text: "Putting this on my résumé.", selected: false },
  { text: "I don't know why I'm here either.", selected: false },
  { text: "Tell my boss I'm busy.", selected: false },
  { text: "Peaked in high school. Until now.", selected: false },
];

const EARNED = [
  {
    text: "Sorry, not sorry.",
    caption: "Unlocked when you staged a coup",
  },
  {
    text: "I'll be back.",
    caption: "Unlocked when Lukas W. overthrew you",
  },
];

export default function SloganPage() {
  return (
    <ScreenShell
      width="narrow"
      card
      header={
        <ScreenTitleHeader
          title="Pick your campaign slogan"
          backHref="/board"
          backLabel="Back to the board"
        />
      }
    >
      <section
        aria-label="Preview"
        style={{
          margin: "8px 16px 0",
          padding: 14,
          borderRadius: 16,
          background: "var(--color-lime-tint)",
          border: "1.5px solid var(--color-lime)",
        }}
      >
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "var(--color-lime)",
          }}
        >
          HOW THE WORLD SEES YOU
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "34px 36px minmax(0, 1fr)",
            alignItems: "center",
            columnGap: 10,
            marginTop: 10,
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
            <div
              style={{
                fontSize: 13,
                fontStyle: "italic",
                color: "var(--color-text)",
                marginTop: 3,
                lineHeight: 1.35,
              }}
            >
              &ldquo;Just here for the view.&rdquo;
            </div>
          </div>
        </div>
      </section>

      <SectionHeading sideNote="Free for everyone">STARTER SET</SectionHeading>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          padding: "0 16px",
        }}
      >
        {STARTER.map((s) => (
          <SloganOption key={s.text} text={s.text} selected={s.selected} />
        ))}
      </div>

      <SectionHeading sideNote="Unlocked by what happens to you">
        EARNED
      </SectionHeading>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          padding: "0 16px",
        }}
      >
        {EARNED.map((s) => (
          <SloganOption
            key={s.text}
            text={s.text}
            caption={s.caption}
            selected={false}
            minHeight={56}
          />
        ))}
      </div>

      <SectionHeading sideNote="Climb to unlock">LOCKED</SectionHeading>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          padding: "0 16px",
        }}
      >
        <LockedSloganOption
          text="Cabinet member. My dog is proud."
          requirement="Reach the Cabinet · 37 spots to go"
        />
        <LockedSupremeSlogan
          text="Mum said I would never amount to anything, look at me now... leader of the world."
          caption="Seize power to say it"
        />
      </div>

      {/* "Sore Loser pack" is hidden in v1 per brief (paid slogan packs out of scope). */}

      <div style={{ marginTop: "auto", padding: "20px 16px 20px" }}>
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
          Save slogan
        </Link>
      </div>
    </ScreenShell>
  );
}
