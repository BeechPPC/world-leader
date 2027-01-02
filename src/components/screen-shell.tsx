import type { ReactNode } from "react";
import { Wordmark } from "@/components/wordmark";

type Width = "narrow" | "default" | "wide";

const widthClasses: Record<Width, string> = {
  narrow: "max-w-[480px] md:max-w-[520px]",
  default: "max-w-[480px] md:max-w-[640px] lg:max-w-[800px]",
  wide: "max-w-[480px] md:max-w-[720px] lg:max-w-[1040px] xl:max-w-[1280px]",
};

export function ScreenShell({
  children,
  width = "default",
  showWordmark = true,
  header,
}: {
  children: ReactNode;
  width?: Width;
  showWordmark?: boolean;
  header?: ReactNode;
}) {
  return (
    <div
      className={`w-full ${widthClasses[width]} mx-auto min-h-screen flex flex-col`}
      style={{
        boxSizing: "border-box",
        background: "var(--color-ground)",
        color: "var(--color-text)",
      }}
    >
      {header
        ? header
        : showWordmark && (
            <header
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
              }}
            >
              <Wordmark />
            </header>
          )}
      {children}
    </div>
  );
}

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
    <section style={{ padding: "20px 16px 24px" }}>
      <h1
        style={{
          margin: 0,
          fontFamily: "var(--font-unbounded)",
          fontWeight: 900,
          fontSize: 26,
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
