"use client";

import { useState, useTransition } from "react";

type Pack = {
  key: "p1" | "p5" | "p10" | "p20";
  votes: number;
  price: string;
  per: string;
};

const PACKS: Pack[] = [
  { key: "p1", votes: 1, price: "$1", per: "$1.00 each" },
  { key: "p5", votes: 10, price: "$5", per: "50c each" },
  { key: "p10", votes: 25, price: "$10", per: "40c each" },
  { key: "p20", votes: 60, price: "$20", per: "33c each" },
];

export function BuyBar({
  showPacks,
  aboveName,
}: {
  showPacks: boolean;
  aboveName: string | undefined;
}) {
  const [selected, setSelected] = useState<Pack["key"]>("p1");
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const ctaLabel =
    selected === "p1"
      ? aboveName
        ? `Overthrow ${aboveName} · $1`
        : "Climb 1 spot · $1"
      : `Buy ${PACKS.find((p) => p.key === selected)!.votes} votes · ${
          PACKS.find((p) => p.key === selected)!.price
        }`;

  function onClick() {
    setError(null);
    startTransition(async () => {
      try {
        const res = await fetch("/api/checkout/overthrow", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            pack: selected,
            spots: selected === "p1" ? 1 : 0,
          }),
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error ?? `checkout_${res.status}`);
        }
        const { url } = (await res.json()) as { url: string };
        window.location.assign(url);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong.");
      }
    });
  }

  return (
    <section
      aria-label="Buy moves"
      className="sticky bottom-0"
      style={{
        marginTop: "auto",
        padding: "16px 16px 20px",
        background: "var(--color-surface)",
        borderTop: "1.5px solid var(--color-border)",
        borderRadius: "24px 24px 0 0",
      }}
    >
      {showPacks ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: 8,
            marginBottom: 12,
          }}
        >
          {PACKS.map((p) => {
            const isSelected = selected === p.key;
            return (
              <button
                key={p.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelected(p.key)}
                disabled={pending}
                style={{
                  minHeight: 72,
                  padding: "8px 4px",
                  borderRadius: 14,
                  border: `1.5px solid ${
                    isSelected ? "var(--color-lime)" : "var(--color-border)"
                  }`,
                  background: isSelected
                    ? "var(--color-lime-tint)"
                    : "var(--color-ground)",
                  color: "var(--color-text)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                  cursor: pending ? "wait" : "pointer",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-unbounded)",
                    fontWeight: 700,
                    fontSize: 18,
                    color: isSelected
                      ? "var(--color-lime)"
                      : "var(--color-text)",
                  }}
                >
                  {p.votes}
                </span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>
                  {p.price}
                </span>
                <span
                  style={{ fontSize: 11, color: "var(--color-text-mute)" }}
                >
                  {p.per}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        style={{
          width: "100%",
          minHeight: 56,
          border: 0,
          borderRadius: 16,
          background: "var(--color-lime)",
          color: "var(--color-ground)",
          fontFamily: "var(--font-unbounded)",
          fontWeight: 700,
          fontSize: 15,
          cursor: pending ? "wait" : "pointer",
          opacity: pending ? 0.7 : 1,
        }}
      >
        {pending ? "Redirecting to Stripe…" : ctaLabel}
      </button>
      {error ? (
        <p
          role="alert"
          style={{
            margin: "8px 0 0",
            textAlign: "center",
            fontSize: 12,
            color: "var(--color-coral)",
          }}
        >
          {error === "not_signed_in"
            ? "Sign in to buy votes."
            : `Checkout failed: ${error}`}
        </p>
      ) : null}
      <p
        style={{
          margin: "10px 0 0",
          textAlign: "center",
          fontSize: 12,
          color: "var(--color-text-mute)",
        }}
      >
        Test mode. Means absolutely nothing. No prizes. No refunds.
      </p>
    </section>
  );
}
