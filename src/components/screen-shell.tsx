import type { ReactNode } from "react";
import Link from "next/link";
import { Wordmark } from "@/components/wordmark";

// Simple placeholder body used by stub routes (region/country/leader) until
// their real designs ship.
export function PlaceholderBody({
  heading,
  body,
  designRef,
}: {
  heading: string;
  body: string;
  designRef: string;
}) {
  return (
    <section style={{ padding: "8px 0 24px" }}>
      <h1
        style={{
          margin: 0,
          fontFamily: "var(--font-unbounded)",
          fontWeight: 900,
          fontSize: 28,
          lineHeight: 1.2,
        }}
      >
        {heading}
      </h1>
      <p
        style={{
          margin: "14px 0 0",
          fontSize: 16,
          lineHeight: 1.5,
          color: "var(--color-text-soft)",
        }}
      >
        {body}
      </p>
      <p
        style={{
          margin: "24px 0 0",
          fontSize: 12,
          color: "var(--color-text-mute)",
        }}
      >
        Screen reference: <code>{designRef}</code>
      </p>
    </section>
  );
}

type Width = "narrow" | "default" | "wide";

const contentMaxWidth: Record<Width, string> = {
  narrow: "max-w-[560px]",
  default: "max-w-[720px]",
  wide: "max-w-[1280px]",
};

// The outer container size is always the same (up to 1280) so the page
// header sits edge to edge and matches the landing. `width` only controls
// how wide the content card inside is.
const outerContainer = "w-full max-w-[1280px] mx-auto px-4 md:px-8 lg:px-12";

export function ScreenShell({
  children,
  width = "default",
  showWordmark = true,
  header,
  card = false,
}: {
  children: ReactNode;
  width?: Width;
  showWordmark?: boolean;
  // Custom header element that replaces the default (for step headers,
  // screen-title headers, board header with votes pill, etc.). Renders
  // inside the full-width header band so the bottom border spans the page.
  header?: ReactNode;
  // When true, wraps content in a surface-coloured card with a border and
  // vertical padding. Use for form screens and stand-alone pages that
  // otherwise float in the middle of desktop dark space.
  card?: boolean;
}) {
  return (
    <main
      className="w-full min-h-screen flex flex-col"
      style={{
        background: "var(--color-ground)",
        color: "var(--color-text)",
      }}
    >
      <header
        className="w-full"
        style={{ borderBottom: "1px solid var(--color-line)" }}
      >
        <div className={outerContainer}>
          {header ? (
            header
          ) : showWordmark ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "14px 0",
              }}
            >
              <Link
                href="/"
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <Wordmark />
              </Link>
            </div>
          ) : null}
        </div>
      </header>

      <div
        className={`${outerContainer} py-6 lg:py-12 flex-1 flex flex-col`}
      >
        <div
          className={`w-full ${contentMaxWidth[width]} mx-auto flex flex-col flex-1 overflow-hidden`}
          style={
            card
              ? {
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-line)",
                  borderRadius: 20,
                }
              : undefined
          }
        >
          {children}
        </div>
      </div>
    </main>
  );
}
