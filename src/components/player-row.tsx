type Movement = {
  direction: "up" | "down" | "none";
  amount?: number;
};

function rankColor(rank: number): string {
  if (rank === 2) return "var(--color-silver)";
  if (rank === 3) return "var(--color-bronze)";
  return "var(--color-text-soft)";
}

function MovementBadge({ movement }: { movement: Movement }) {
  if (movement.direction === "none") {
    return (
      <div
        style={{
          fontSize: 12,
          fontWeight: 700,
          color: "var(--color-text-mute)",
        }}
      >
        –
      </div>
    );
  }
  const isUp = movement.direction === "up";
  return (
    <div
      style={{
        fontSize: 12,
        fontWeight: 700,
        color: isUp ? "var(--color-lime)" : "var(--color-coral)",
      }}
    >
      {isUp ? "▲" : "▼"} {movement.amount}
    </div>
  );
}

export function PlayerRow({
  rank,
  name,
  initials,
  initialsColor,
  country,
  region,
  slogan,
  movement,
  truncateSlogan = false,
  minHeight,
}: {
  rank: number;
  name: string;
  initials: string;
  initialsColor: string;
  country: string;
  region: string;
  slogan?: string;
  movement?: Movement;
  truncateSlogan?: boolean;
  minHeight?: number;
}) {
  const rankStr = String(rank);
  const rankFontSize = rankStr.length >= 4 ? 13 : 15;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: movement
          ? "34px 36px minmax(0, 1fr) auto"
          : "34px 36px minmax(0, 1fr)",
        alignItems: "center",
        columnGap: 10,
        minHeight,
        padding: "9px 12px",
        borderRadius: 14,
        background: "var(--color-surface)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: rankFontSize,
          color: rankColor(rank),
        }}
      >
        {rank}
      </div>
      <div
        aria-hidden="true"
        style={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          background: initialsColor,
          color: "var(--color-ground)",
          fontSize: 12,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {initials}
      </div>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 600 }}>{name}</div>
        <div style={{ fontSize: 12, color: "var(--color-text-mute)" }}>
          {country} · {region}
        </div>
        {slogan ? (
          <div
            style={{
              fontSize: 12,
              fontStyle: "italic",
              color: "var(--color-text-soft)",
              marginTop: 2,
              whiteSpace: truncateSlogan ? "nowrap" : undefined,
              overflow: truncateSlogan ? "hidden" : undefined,
              textOverflow: truncateSlogan ? "ellipsis" : undefined,
            }}
          >
            &ldquo;{slogan}&rdquo;
          </div>
        ) : null}
      </div>
      {movement ? <MovementBadge movement={movement} /> : null}
    </div>
  );
}
