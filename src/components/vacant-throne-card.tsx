import { CrownIcon } from "@/components/icons";

// Empty-state companion to SupremeLeaderCard. Holds the right slot of the
// desktop hero when no one has joined the board yet, so the layout reads
// as intentional rather than half-finished.
export function VacantThroneCard({ bare = false }: { bare?: boolean }) {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        margin: bare ? 0 : "18px 16px 0",
        padding: 18,
        borderRadius: 20,
        background: "var(--color-gold-tint)",
        border: "1.5px dashed var(--color-gold)",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 6,
          top: -14,
          fontFamily: "var(--font-unbounded)",
          fontWeight: 900,
          fontSize: 150,
          lineHeight: 1,
          color: "var(--color-gold)",
          opacity: 0.14,
        }}
      >
        ?
      </div>
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 8,
          color: "var(--color-gold)",
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.1em",
        }}
      >
        <CrownIcon />
        <span>SUPREME LEADER</span>
      </div>
      <div
        style={{
          position: "relative",
          marginTop: 10,
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: 26,
          lineHeight: 1.15,
          color: "var(--color-gold-text)",
        }}
      >
        Vacant
      </div>
      <div
        style={{
          position: "relative",
          marginTop: 4,
          fontSize: 13,
          color: "var(--color-gold-text-soft)",
        }}
      >
        Nobody has seized power yet.
      </div>
      <blockquote
        style={{
          position: "relative",
          margin: "12px 0 0",
          fontSize: 15,
          fontStyle: "italic",
          fontWeight: 500,
          lineHeight: 1.4,
          color: "var(--color-gold-text)",
        }}
      >
        &ldquo;The throne is open. Be the first to claim it.&rdquo;
      </blockquote>
    </section>
  );
}
