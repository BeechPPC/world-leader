"use client";

import { useActionState } from "react";
import { sendMagicLink, type SendMagicLinkResult } from "@/app/join/actions";

const initial: SendMagicLinkResult | null = null;

export function MagicLinkForm() {
  const [state, formAction, pending] = useActionState(sendMagicLink, initial);

  if (state?.ok) {
    return (
      <div
        style={{
          padding: "20px 16px 0",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <div
          style={{
            padding: "16px 14px",
            borderRadius: 14,
            border: "1.5px solid var(--color-lime)",
            background: "var(--color-lime-tint)",
            fontSize: 14,
            lineHeight: 1.5,
          }}
        >
          <div style={{ fontWeight: 700, marginBottom: 4 }}>Check your inbox</div>
          <div style={{ color: "var(--color-text-soft)" }}>
            We emailed a sign-in link to <strong>{state.email}</strong>. Open it
            on any device to finish signing in.
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        padding: "0 16px",
      }}
    >
      <label htmlFor="email" style={{ fontSize: 13, fontWeight: 600 }}>
        Email address
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        placeholder="you@example.com"
        disabled={pending}
        style={{
          height: 52,
          boxSizing: "border-box",
          padding: "0 14px",
          borderRadius: 14,
          border: "1.5px solid var(--color-border)",
          background: "var(--color-surface)",
          color: "var(--color-text)",
          fontSize: 16,
          fontFamily: "inherit",
        }}
      />
      <button
        type="submit"
        disabled={pending}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: 52,
          marginTop: 4,
          borderRadius: 14,
          border: "1.5px solid var(--color-lime)",
          background: "transparent",
          color: "var(--color-lime)",
          fontSize: 15,
          fontWeight: 700,
          cursor: pending ? "wait" : "pointer",
          opacity: pending ? 0.7 : 1,
        }}
      >
        {pending ? "Sending…" : "Email me a sign-in link"}
      </button>
      {state?.ok === false ? (
        <div
          role="alert"
          style={{
            marginTop: 4,
            padding: "10px 12px",
            borderRadius: 10,
            background: "rgba(255, 107, 129, 0.12)",
            color: "var(--color-coral)",
            fontSize: 13,
          }}
        >
          {state.error}
        </div>
      ) : null}
    </form>
  );
}
