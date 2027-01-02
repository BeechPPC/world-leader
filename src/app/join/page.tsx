import type { Metadata } from "next";
import { ScreenShell } from "@/components/screen-shell";
import { StepHeader } from "@/components/step-header";
import { MagicLinkForm } from "@/app/join/magic-link-form";

export const metadata: Metadata = {
  title: "Claim your spot · World Leader Board",
  description:
    "Sign in with an emailed link. No password. Takes about 15 seconds.",
};

export default function JoinSignInPage() {
  return (
    <ScreenShell
      width="narrow"
      card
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
          No password. Enter your email and we&rsquo;ll send you a sign-in link.
        </p>
      </section>

      <div style={{ marginTop: 28 }}>
        <MagicLinkForm />
      </div>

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
