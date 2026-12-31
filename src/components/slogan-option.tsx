import type { ReactNode } from "react";
import { LockIcon } from "@/components/icons";

type SelectableProps = {
  text: string;
  selected: boolean;
  caption?: string;
  minHeight?: number;
};

export function SloganOption({
  text,
  selected,
  caption,
  minHeight = 48,
}: SelectableProps) {
  return (
    <button
      aria-pressed={selected}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        minHeight,
        padding: "8px 12px",
        borderRadius: 14,
        border: `1.5px solid ${
          selected ? "var(--color-lime)" : "var(--color-surface)"
        }`,
        background: selected ? "var(--color-lime-tint)" : "var(--color-surface)",
        color: "var(--color-text)",
        textAlign: "left",
        cursor: "pointer",
      }}
    >
      <span style={{ display: "block" }}>
        <span
          style={{
            display: "block",
            fontSize: 14,
            fontStyle: "italic",
            lineHeight: 1.35,
          }}
        >
          &ldquo;{text}&rdquo;
        </span>
        {caption ? (
          <span
            style={{
              display: "block",
              fontSize: 12,
              color: "var(--color-text-mute)",
              marginTop: 2,
            }}
          >
            {caption}
          </span>
        ) : null}
      </span>
      <RadioRing selected={selected} />
    </button>
  );
}

export function RadioRing({ selected }: { selected: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        flex: "none",
        width: 20,
        height: 20,
        boxSizing: "border-box",
        borderRadius: "50%",
        border: `2px solid ${
          selected ? "var(--color-lime)" : "var(--color-bar-idle)"
        }`,
        background: selected ? "var(--color-lime)" : "transparent",
      }}
    />
  );
}

export function LockedSloganOption({
  text,
  requirement,
}: {
  text: string;
  requirement: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        minHeight: 56,
        padding: "8px 12px",
        borderRadius: 14,
        border: "1.5px dashed var(--color-border)",
        background: "var(--color-surface-locked)",
      }}
    >
      <div>
        <div
          style={{
            fontSize: 14,
            fontStyle: "italic",
            lineHeight: 1.35,
            color: "var(--color-text-soft)",
          }}
        >
          &ldquo;{text}&rdquo;
        </div>
        <div
          style={{
            fontSize: 12,
            color: "var(--color-text-mute)",
            marginTop: 2,
          }}
        >
          {requirement}
        </div>
      </div>
      <LockIcon color="var(--color-text-mute)" label="Locked" />
    </div>
  );
}

export function LockedSupremeSlogan({
  text,
  caption,
}: {
  text: string;
  caption: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: 12,
        borderRadius: 14,
        border: "1.5px dashed #8A6D1F",
        background: "var(--color-gold-tint)",
      }}
    >
      <div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: "var(--color-gold)",
          }}
        >
          <SupremeCrown />
          <span>SUPREME LEADER ONLY</span>
        </div>
        <div
          style={{
            fontSize: 14,
            fontStyle: "italic",
            lineHeight: 1.4,
            color: "var(--color-gold-text)",
            marginTop: 6,
          }}
        >
          &ldquo;{text}&rdquo;
        </div>
        <div
          style={{
            fontSize: 12,
            color: "var(--color-gold-text-soft)",
            marginTop: 4,
          }}
        >
          {caption}
        </div>
      </div>
      <LockIcon color="var(--color-gold)" label="Locked" />
    </div>
  );
}

function SupremeCrown() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d="M4 15 3 7l5 4 4-7 4 7 5-4-1 8z" />
      <path d="M4 19h16" />
    </svg>
  );
}

export function SectionHeading({
  children,
  sideNote,
}: {
  children: ReactNode;
  sideNote?: ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        padding: "22px 16px 10px",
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
