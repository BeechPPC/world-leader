"use client";

import { useActionState, useState } from "react";
import {
  completeProfile,
  type CompleteProfileResult,
} from "@/app/join/actions";
import { COUNTRIES } from "@/lib/countries";
import { SloganOption } from "@/components/slogan-option";

type Slogan = { id: string; text: string };

const initial: CompleteProfileResult | null = null;

export function ProfileForm({ starterSlogans }: { starterSlogans: Slogan[] }) {
  const [state, formAction, pending] = useActionState(completeProfile, initial);
  const [selectedSloganId, setSelectedSloganId] = useState<string | null>(
    starterSlogans[0]?.id ?? null,
  );

  return (
    <form
      action={formAction}
      style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          padding: "24px 16px 0",
        }}
      >
        <label htmlFor="display_name" style={{ fontSize: 13, fontWeight: 600 }}>
          Display name
        </label>
        <input
          id="display_name"
          name="display_name"
          type="text"
          required
          minLength={2}
          maxLength={40}
          placeholder="e.g. Chris B."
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
        <div style={{ fontSize: 12, color: "var(--color-text-mute)" }}>
          Keep it clean. Names are filtered.
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 8,
          padding: "20px 16px 0",
        }}
      >
        <label htmlFor="country_code" style={{ fontSize: 13, fontWeight: 600 }}>
          Country
        </label>
        <select
          id="country_code"
          name="country_code"
          required
          defaultValue=""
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
        >
          <option value="" disabled>
            Select your country…
          </option>
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ padding: "24px 16px 10px" }}>
        <h2 style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>
          Pick your campaign slogan
        </h2>
        <div
          style={{
            fontSize: 12,
            color: "var(--color-text-mute)",
            marginTop: 4,
          }}
        >
          Shown under your name. Change it any time.
        </div>
      </div>
      <input type="hidden" name="slogan_id" value={selectedSloganId ?? ""} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 4,
          padding: "0 16px",
        }}
      >
        {starterSlogans.map((s) => (
          <label key={s.id} style={{ display: "block", cursor: "pointer" }}>
            <input
              type="radio"
              name="_slogan_choice"
              value={s.id}
              checked={selectedSloganId === s.id}
              onChange={() => setSelectedSloganId(s.id)}
              style={{ position: "absolute", opacity: 0, pointerEvents: "none" }}
            />
            <SloganOption
              text={s.text}
              selected={selectedSloganId === s.id}
            />
          </label>
        ))}
      </div>

      {state?.ok === false ? (
        <div
          role="alert"
          style={{
            margin: "12px 16px 0",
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

      <div style={{ marginTop: "auto", padding: "24px 16px 20px" }}>
        <button
          type="submit"
          disabled={pending}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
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
          {pending ? "Joining…" : "Put me on the board"}
        </button>
      </div>
    </form>
  );
}
