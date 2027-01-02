// Server-side data access for the leaderboard.
// Everything here runs in Server Components / Server Actions.
// Uses the cookie-aware server client (anon key, so RLS applies).
//
// The board is public-readable per RLS, so these all work without a session.
// A session is only required to know *which* player is "You".

import "server-only";
import { createSupabaseServerClient } from "@/lib/supabase/server";

// Avatar tint palette from DESIGN.md. Picked deterministically per player.
const AVATAR_TINTS = [
  "#FFB86B",
  "#6BF0B0",
  "#FF9CC2",
  "#7CE0FF",
  "#B69CFF",
];

// Region labels used in the UI. Keyed by the enum value stored in Postgres.
const REGION_LABEL: Record<string, string> = {
  north_america: "N. America",
  south_america: "S. America",
  europe: "Europe",
  asia: "Asia",
  oceania: "Oceania",
};

// Best-effort country-code → country name. For v1 we only display these in
// the UI; a real i18n table can come later.
const COUNTRY_NAME: Record<string, string> = {
  AU: "Australia",
  NZ: "New Zealand",
  GB: "United Kingdom",
  US: "United States",
  CA: "Canada",
  IE: "Ireland",
  BR: "Brazil",
  MX: "Mexico",
  DE: "Germany",
  JP: "Japan",
  KR: "South Korea",
  IN: "India",
  SE: "Sweden",
};

function tintForId(id: string): string {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) | 0;
  return AVATAR_TINTS[Math.abs(h) % AVATAR_TINTS.length];
}

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? "").join("");
}

function countryName(code: string): string {
  return COUNTRY_NAME[code] ?? code;
}

function regionLabel(region: string): string {
  return REGION_LABEL[region] ?? region;
}

export type PlayerView = {
  id: string;
  rank: number;
  name: string;
  initials: string;
  initialsColor: string;
  country: string;
  region: string;
  slogan?: string;
};

type RawPlayer = {
  id: string;
  display_name: string;
  country_code: string;
  region: string;
  position: number;
  slogans: { text: string } | null;
};

function toView(p: RawPlayer): PlayerView {
  return {
    id: p.id,
    rank: p.position,
    name: p.display_name,
    initials: initialsFor(p.display_name),
    initialsColor: tintForId(p.id),
    country: countryName(p.country_code),
    region: regionLabel(p.region),
    slogan: p.slogans?.text,
  };
}

export type SupremeLeaderView = PlayerView & {
  inPower: string; // human-formatted ("2h 14m")
};

export type TickerView = {
  moverName: string;
  passedName: string | null;
  toPosition: number;
  happenedAt: string; // ISO
};

export type LandingData = {
  totalPlayers: number;
  regionCount: number;
  supremeLeader: SupremeLeaderView | null;
  nextPlayers: PlayerView[];
  latestCoup: TickerView | null;
};

export async function getLandingData(): Promise<LandingData> {
  const supabase = await createSupabaseServerClient();

  const [playersResult, reignResult, coupResult] = await Promise.all([
    supabase
      .from("players")
      .select("id, display_name, country_code, region, position, slogans(text)")
      .lte("position", 4)
      .order("position", { ascending: true }),
    supabase
      .from("reigns")
      .select("player_id, started_at")
      .is("ended_at", null)
      .limit(1)
      .maybeSingle(),
    supabase
      .from("coups")
      .select("player_id, to_position, created_at, players(display_name)")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
  ]);

  const players = (playersResult.data ?? []) as unknown as RawPlayer[];
  const totalPlayers = await supabase
    .from("players")
    .select("*", { count: "exact", head: true })
    .then((r) => r.count ?? 0);

  // Distinct region count. Cheaper than SELECT DISTINCT via SQL for v1 numbers.
  const regionCount = new Set(players.map((p) => p.region)).size;

  const supremeRow = players.find((p) => p.position === 1) ?? null;
  const reign = reignResult.data;

  const supremeLeader: SupremeLeaderView | null =
    supremeRow && reign
      ? { ...toView(supremeRow), inPower: formatInPower(reign.started_at) }
      : supremeRow
      ? { ...toView(supremeRow), inPower: "Just now" }
      : null;

  const nextPlayers = players.filter((p) => p.position >= 2).map(toView);

  const coup = coupResult.data as
    | {
        player_id: string;
        to_position: number;
        created_at: string;
        players: { display_name: string } | null;
      }
    | null;

  const latestCoup: TickerView | null = coup
    ? {
        moverName: coup.players?.display_name ?? "Someone",
        passedName: null,
        toPosition: coup.to_position,
        happenedAt: coup.created_at,
      }
    : null;

  return {
    totalPlayers,
    regionCount,
    supremeLeader,
    nextPlayers,
    latestCoup,
  };
}

export function formatInPower(startedAt: string): string {
  const ms = Date.now() - new Date(startedAt).getTime();
  if (ms < 60_000) return "Just now";
  const totalMin = Math.floor(ms / 60_000);
  const days = Math.floor(totalMin / (60 * 24));
  const hours = Math.floor((totalMin % (60 * 24)) / 60);
  const mins = totalMin % 60;
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

export type CabinetRow = PlayerView & {
  movement: { direction: "up" | "down" | "none"; amount?: number };
};

export type BoardData = {
  me: {
    id: string;
    position: number;
    votesBalance: number;
    region: string;
    regionLabel: string;
    country: string;
    initials: string;
    initialsColor: string;
    displayName: string;
    hasPurchased: boolean;
    slogan?: string;
  } | null;
  supremeLeader: SupremeLeaderView | null;
  cabinet: CabinetRow[];
  above: PlayerView | null;
  below: PlayerView | null;
  latestCoup: TickerView | null;
  regionWar: { name: string; votes: number }[];
  totalPlayers: number;
};

export async function getBoardData(userId: string | null): Promise<BoardData> {
  const supabase = await createSupabaseServerClient();

  const [cabinetRes, reignRes, coupRes, meRes, totalCountRes] = await Promise.all([
    // Cabinet: positions 1 to 10 (we'll pull #1 into Supreme Leader and the
    // rest into the cabinet rows).
    supabase
      .from("players")
      .select("id, display_name, country_code, region, position, slogans(text)")
      .lte("position", 10)
      .order("position", { ascending: true }),
    supabase
      .from("reigns")
      .select("player_id, started_at")
      .is("ended_at", null)
      .limit(1)
      .maybeSingle(),
    supabase
      .from("coups")
      .select("player_id, to_position, created_at, players(display_name)")
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    userId
      ? supabase
          .from("players")
          .select(
            "id, display_name, country_code, region, position, votes_balance, has_purchased, slogans(text)",
          )
          .eq("id", userId)
          .maybeSingle()
      : Promise.resolve({ data: null }),
    supabase.from("players").select("*", { count: "exact", head: true }),
  ]);

  const allTop = (cabinetRes.data ?? []) as unknown as RawPlayer[];
  const supremeRow = allTop.find((p) => p.position === 1) ?? null;
  const cabinetRaw = allTop.filter((p) => p.position >= 2);

  const reign = reignRes.data;
  const supremeLeader: SupremeLeaderView | null = supremeRow
    ? {
        ...toView(supremeRow),
        inPower: reign ? formatInPower(reign.started_at) : "Just now",
      }
    : null;

  // Movement arrows: derive from the player's most recent coup in the last
  // 24h. Shows "▲ N" for the net positions climbed, or "–" if none.
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { data: recentCoups } = await supabase
    .from("coups")
    .select("player_id, from_position, to_position")
    .gte("created_at", since);
  const netByPlayer = new Map<string, number>();
  for (const c of recentCoups ?? []) {
    const delta = (c.from_position as number) - (c.to_position as number);
    netByPlayer.set(
      c.player_id as string,
      (netByPlayer.get(c.player_id as string) ?? 0) + delta,
    );
  }
  const movementFor = (
    id: string,
  ): { direction: "up" | "down" | "none"; amount?: number } => {
    const net = netByPlayer.get(id) ?? 0;
    if (net > 0) return { direction: "up", amount: net };
    if (net < 0) return { direction: "down", amount: -net };
    return { direction: "none" };
  };

  const cabinet: CabinetRow[] = cabinetRaw.map((p) => ({
    ...toView(p),
    movement: movementFor(p.id),
  }));

  const meRow = meRes.data as
    | {
        id: string;
        display_name: string;
        country_code: string;
        region: string;
        position: number;
        votes_balance: number;
        has_purchased: boolean;
        slogans: { text: string } | null;
      }
    | null;

  let above: PlayerView | null = null;
  let below: PlayerView | null = null;
  if (meRow && meRow.position > 1) {
    const { data } = await supabase
      .from("players")
      .select("id, display_name, country_code, region, position, slogans(text)")
      .eq("position", meRow.position - 1)
      .maybeSingle();
    if (data) above = toView(data as unknown as RawPlayer);
  }
  if (meRow) {
    const { data } = await supabase
      .from("players")
      .select("id, display_name, country_code, region, position, slogans(text)")
      .eq("position", meRow.position + 1)
      .maybeSingle();
    if (data) below = toView(data as unknown as RawPlayer);
  }

  const coup = coupRes.data as
    | {
        player_id: string;
        to_position: number;
        created_at: string;
        players: { display_name: string } | null;
      }
    | null;
  const latestCoup: TickerView | null = coup
    ? {
        moverName: coup.players?.display_name ?? "Someone",
        passedName: null,
        toPosition: coup.to_position,
        happenedAt: coup.created_at,
      }
    : null;

  // Region War: sum purchase votes in last 7 days by region. Done via the
  // admin client so we can use the security-definer aggregate view if it
  // exists; for v1 we just sum locally from the recent purchases stream,
  // which is fine while numbers are small.
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
  const { data: recentPurchases } = await supabase
    .from("purchases")
    .select("votes_granted, players!inner(region)")
    .gte("created_at", weekAgo);

  const byRegion = new Map<string, number>();
  for (const p of recentPurchases ?? []) {
    const reg = (p as unknown as { players: { region: string } }).players
      .region;
    byRegion.set(reg, (byRegion.get(reg) ?? 0) + (p.votes_granted as number));
  }
  const regionWar = (["asia", "europe", "north_america", "oceania", "south_america"] as const).map(
    (r) => ({ name: regionLabel(r), votes: byRegion.get(r) ?? 0 }),
  );
  regionWar.sort((a, b) => b.votes - a.votes);

  const me = meRow
    ? {
        id: meRow.id,
        position: meRow.position,
        votesBalance: meRow.votes_balance,
        region: meRow.region,
        regionLabel: regionLabel(meRow.region),
        country: countryName(meRow.country_code),
        initials: initialsFor(meRow.display_name),
        initialsColor: tintForId(meRow.id),
        displayName: meRow.display_name,
        hasPurchased: meRow.has_purchased,
        slogan: meRow.slogans?.text,
      }
    : null;

  return {
    me,
    supremeLeader,
    cabinet,
    above,
    below,
    latestCoup,
    regionWar,
    totalPlayers: totalCountRes.count ?? 0,
  };
}

export function formatAgo(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime();
  const secs = Math.floor(ms / 1000);
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
