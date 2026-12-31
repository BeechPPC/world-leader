import type { Metadata } from "next";
import Link from "next/link";
import { ScreenShell } from "@/components/screen-shell";
import { StepHeader } from "@/components/step-header";
import { SloganOption } from "@/components/slogan-option";

export const metadata: Metadata = {
  title: "Name, country, slogan · World Leader Board",
};

const STARTER_SLOGANS = [
  { text: "Just here for the view.", selected: true },
  { text: "Paid actual money for this.", selected: false },
  { text: "I don't know why I'm here either.", selected: false },
  { text: "Tell my boss I'm busy.", selected: false },
];

export default function JoinProfilePage() {
  return (
    <ScreenShell
      width="narrow"
      header={<StepHeader step={2} total={2} backHref="/join" />}
    >
      <section style={{ padding: "28px 16px 0" }}>
        <h1
          className="text-[26px] md:text-[32px]"
          style={{
            margin: 0,
            fontFamily: "var(--font-unbounded)",
            fontWeight: 900,
            lineHeight: 1.2,
          }}
        >
          What should the world call you?
        </h1>
      </section>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          padding: "24px 16px 0",
        }}
      >
        <label htmlFor="name" style={{ fontSize: 13, fontWeight: 600 }}>
          Display name
        </label>
        <input
          id="name"
          type="text"
          placeholder="e.g. Chris B."
          style={{
            height: 52,
            boxSizing: "border-box",
            padding: "0 14px",
            borderRadius: 14,
            border: "1.5px solid var(--color-border)",
            background: "var(--color-surface)",
            color: "var(--color-text)",
            fontSize: 16,
            fontFamily: "inherit",
          }}
        />
        <div style={{ fontSize: 12, color: "var(--color-text-mute)" }}>
          Keep it clean. Names are filtered.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          padding: "20px 16px 0",
        }}
      >
        <label htmlFor="country" style={{ fontSize: 13, fontWeight: 600 }}>
          Country
        </label>
        <select
          id="country"
          style={{
            height: 52,
            boxSizing: "border-box",
            padding: "0 14px",
            borderRadius: 14,
            border: "1.5px solid var(--color-border)",
            background: "var(--color-surface)",
            color: "var(--color-text)",
            fontSize: 16,
            fontFamily: "inherit",
          }}
        >
          <option>Australia (detected)</option>
          <option>New Zealand</option>
          <option>United Kingdom</option>
          <option>United States</option>
        </select>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            padding: "12px 14px",
            borderRadius: 14,
            background: "var(--color-surface)",
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>
              You&rsquo;re fighting for Oceania
            </div>
            <div
              style={{
                fontSize: 12,
                color: "var(--color-text-mute)",
                marginTop: 2,
              }}
            >
              Currently 4th of 5 in the Region War
            </div>
          </div>
          <div
            style={{
              fontFamily: "var(--font-unbounded)",
              fontWeight: 900,
              fontSize: 20,
              color: "var(--color-lime)",
            }}
          >
            4th
          </div>
        </div>
      </div>

      <div style={{ padding: "24px 16px 10px" }}>
        <h2 style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>
          Pick your campaign slogan
        </h2>
        <div
          style={{
            fontSize: 12,
            color: "var(--color-text-mute)",
            marginTop: 4,
          }}
        >
          Shown under your name. Change it any time.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          padding: "0 16px",
        }}
      >
        {STARTER_SLOGANS.map((s) => (
          <SloganOption key={s.text} text={s.text} selected={s.selected} />
        ))}
      </div>

      <div style={{ marginTop: "auto", padding: "24px 16px 20px" }}>
        <Link
          href="/welcome"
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
          Put me on the board
        </Link>
      </div>
    </ScreenShell>
  );
}
