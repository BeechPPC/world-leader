import Link from "next/link";
import { BackChevron } from "@/components/icons";

// Step header for the two-screen join flow. Rendered inside the shell's
// full-width header band, so it contributes vertical padding and content
// only — horizontal padding comes from the shell's container.

export function StepHeader({
  step,
  total,
  backHref,
  backLabel = "Back",
}: {
  step: number;
  total: number;
  backHref: string;
  backLabel?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "12px 0",
      }}
    >
      <Link
        href={backHref}
        aria-label={backLabel}
        style={{
          width: 44,
          height: 44,
          marginLeft: -12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-text)",
          borderRadius: 999,
        }}
      >
        <BackChevron />
      </Link>
      <div
        role="img"
        aria-label={`Step ${step} of ${total}`}
        style={{
          flex: 1,
          maxWidth: 360,
          display: "grid",
          gridTemplateColumns: `repeat(${total}, minmax(0, 1fr))`,
          gap: 6,
        }}
      >
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            style={{
              height: 6,
              borderRadius: 999,
              background:
                i < step ? "var(--color-lime)" : "var(--color-line)",
            }}
          />
        ))}
      </div>
      <span
        style={{
          fontSize: 12,
          color: "var(--color-text-mute)",
          whiteSpace: "nowrap",
        }}
      >
        Step {step} of {total}
      </span>
    </div>
  );
}

export function ScreenTitleHeader({
  title,
  backHref,
  backLabel = "Back",
}: {
  title: string;
  backHref: string;
  backLabel?: string;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 4,
        padding: "12px 0",
      }}
    >
      <Link
        href={backHref}
        aria-label={backLabel}
        style={{
          width: 44,
          height: 44,
          marginLeft: -12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--color-text)",
          borderRadius: 999,
        }}
      >
        <BackChevron />
      </Link>
      <h1
        style={{
          margin: 0,
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: 15,
        }}
      >
        {title}
      </h1>
    </div>
  );
}
