export function PlayerRow({
  rank,
  name,
  initials,
  initialsColor,
  country,
  region,
  slogan,
}: {
  rank: number;
  name: string;
  initials: string;
  initialsColor: string;
  country: string;
  region: string;
  slogan?: string;
}) {
  const rankStr = String(rank);
  const rankFontSize = rankStr.length >= 4 ? 13 : 15;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "34px 36px minmax(0, 1fr)",
        alignItems: "center",
        columnGap: 10,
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
          color: "var(--color-text-soft)",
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
            }}
          >
            &ldquo;{slogan}&rdquo;
          </div>
        ) : null}
      </div>
    </div>
  );
}
