import type { ReactNode } from "react";

export function LiveTicker({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "9px 16px",
        background: "var(--color-surface)",
        borderTop: "1px solid var(--color-line)",
        borderBottom: "1px solid var(--color-line)",
        fontSize: 12,
        color: "var(--color-text-soft)",
      }}
    >
      <span
        className="live-dot"
        aria-hidden="true"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "var(--color-coral)",
          flex: "none",
        }}
      />
      <span
        style={{
          fontWeight: 700,
          color: "var(--color-coral)",
          letterSpacing: "0.08em",
        }}
      >
        LIVE
      </span>
      <span>{children}</span>
    </div>
  );
}
