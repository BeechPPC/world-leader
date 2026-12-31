import type { Metadata } from "next";
import Link from "next/link";
import { ScreenShell } from "@/components/screen-shell";
import { StepHeader } from "@/components/step-header";

export const metadata: Metadata = {
  title: "Claim your spot · World Leader Board",
  description:
    "Sign in with Apple, Google or an emailed link. No password. Takes about 15 seconds.",
};

export default function JoinSignInPage() {
  return (
    <ScreenShell
      width="narrow"
      header={<StepHeader step={1} total={2} backHref="/" />}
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
          Claim your spot at the bottom
        </h1>
        <p
          style={{
            margin: "12px 0 0",
            fontSize: 16,
            lineHeight: 1.5,
            color: "var(--color-text-soft)",
          }}
        >
          No password. It takes about 15 seconds and costs nothing.
        </p>
      </section>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          padding: "28px 16px 0",
        }}
      >
        <Link
          href="/join/profile"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 56,
            borderRadius: 16,
            background: "var(--color-text)",
            color: "var(--color-ground)",
            fontSize: 16,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Continue with Apple
        </Link>
        <Link
          href="/join/profile"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 56,
            borderRadius: 16,
            background: "var(--color-surface)",
            border: "1.5px solid var(--color-border)",
            color: "var(--color-text)",
            fontSize: 16,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Continue with Google
        </Link>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "24px 16px",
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
        <span>or use your email</span>
        <span
          style={{
            flex: 1,
            height: 1,
            background: "var(--color-line)",
          }}
        />
      </div>

      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          padding: "0 16px",
        }}
      >
        <label
          htmlFor="email"
          style={{ fontSize: 13, fontWeight: 600 }}
        >
          Email address
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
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
        <Link
          href="/join/profile"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 52,
            marginTop: 4,
            borderRadius: 14,
            border: "1.5px solid var(--color-lime)",
            color: "var(--color-lime)",
            fontSize: 15,
            fontWeight: 700,
            textDecoration: "none",
          }}
        >
          Email me a sign-in link
        </Link>
      </form>

      <p
        style={{
          margin: "auto 0 0",
          padding: "24px 24px 24px",
          textAlign: "center",
          fontSize: 12,
          lineHeight: 1.5,
          color: "var(--color-text-mute)",
        }}
      >
        By joining you accept the terms: no prizes, no refunds, adults only.
      </p>
    </ScreenShell>
  );
}
