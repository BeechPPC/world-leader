export function SupremeLeaderCard({
  name,
  subline,
  slogan,
  bare = false,
  stats,
}: {
  name: string;
  subline: string;
  slogan: string;
  // When true, drops the mobile outer margin so the card can be placed
  // inside a layout container (e.g. the desktop hero's right column).
  bare?: boolean;
  stats?: {
    inPower: string;
    toOverthrow: string;
  };
}) {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        margin: bare ? 0 : "18px 16px 0",
        padding: 18,
        borderRadius: 20,
        background: "var(--color-gold-tint)",
        border: "1.5px solid var(--color-gold)",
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
        1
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
        <svg
          aria-hidden="true"
          width="18"
          height="18"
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
        }}
      >
        {name}
      </div>
      <div
        style={{
          position: "relative",
          marginTop: 4,
          fontSize: 13,
          color: "var(--color-gold-text-soft)",
        }}
      >
        {subline}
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
        &ldquo;{slogan}&rdquo;
      </blockquote>
      {stats ? (
        <div
          style={{
            position: "relative",
            display: "flex",
            gap: 10,
            marginTop: 16,
          }}
        >
          <StatTile label="IN POWER" value={stats.inPower} />
          <StatTile
            label="TO OVERTHROW"
            value={stats.toOverthrow}
            valueColor="var(--color-gold)"
          />
        </div>
      ) : null}
    </section>
  );
}

function StatTile({
  label,
  value,
  valueColor = "var(--color-text)",
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div
      style={{
        flex: 1,
        padding: "10px 12px",
        borderRadius: 12,
        background: "var(--color-ground)",
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: "var(--color-text-mute)",
          letterSpacing: "0.06em",
        }}
      >
        {label}
      </div>
      <div
        style={{
          marginTop: 2,
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: 15,
          color: valueColor,
        }}
      >
        {value}
      </div>
    </div>
  );
}
