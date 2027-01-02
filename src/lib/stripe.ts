import "server-only";
import Stripe from "stripe";
import { env } from "@/lib/env";

// Server-side Stripe client. Pinned API version so behaviour is deterministic
// across library upgrades; bump deliberately after reading the changelog.
let cached: Stripe | null = null;

export function getStripe(): Stripe {
  if (cached) return cached;
  cached = new Stripe(env.stripeSecretKey(), {
    apiVersion: "2026-12-16.endive",
    typescript: true,
  });
  return cached;
}

// Pack definitions from the brief. Single source of truth: the Checkout
// Session uses these amounts, and the webhook uses these to compute how
// many votes to credit.
export const PACKS = {
  p1: { label: "1 vote", amountCents: 100, votes: 1 },
  p5: { label: "10 votes", amountCents: 500, votes: 10 },
  p10: { label: "25 votes", amountCents: 1000, votes: 25 },
  p20: { label: "60 votes", amountCents: 2000, votes: 60 },
} as const;

export type PackKey = keyof typeof PACKS;

export function isPackKey(s: string): s is PackKey {
  return s in PACKS;
}
