import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ScreenShell } from "@/components/screen-shell";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { countryByCode, regionName } from "@/lib/countries";

export const metadata: Metadata = {
  title: "You're on the board · World Leader Board",
};

export const instant = false;

export default async function WelcomePage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/join");

  const { data: me } = await supabase
    .from("players")
    .select("id, display_name, country_code, region, position, slogans(text)")
    .eq("id", user.id)
    .maybeSingle();

  if (!me) redirect("/join/profile");

  type PlayerRec = {
    id: string;
    display_name: string;
    country_code: string;
    region: string;
    position: number;
    slogans: { text: string } | null;
  };
  const meTyped = me as unknown as PlayerRec;

  // Fetch the player directly above (position - 1) and count below.
  const [aboveRes, totalCountRes, regionCountRes] = await Promise.all([
    meTyped.position > 1
      ? supabase
          .from("players")
          .select("id, display_name, country_code, region, position")
          .eq("position", meTyped.position - 1)
          .maybeSingle()
      : Promise.resolve({ data: null }),
    supabase.from("players").select("*", { count: "exact", head: true }),
    supabase
      .from("players")
      .select("*", { count: "exact", head: true })
      .eq("region", meTyped.region),
  ]);

  const playerAbove = aboveRes.data as
    | {
        id: string;
        display_name: string;
        country_code: string;
        region: string;
        position: number;
      }
    | null;
  const totalPlayers = totalCountRes.count ?? 0;
  const myRegionTotal = regionCountRes.count ?? 0;
  const myRegionRank = await supabase
    .from("players")
    .select("*", { count: "exact", head: true })
    .eq("region", meTyped.region)
    .lte("position", meTyped.position)
    .then((r) => r.count ?? 0);

  const isSupreme = meTyped.position === 1;
  const isFloor = meTyped.position === totalPlayers;

  const myCountry = countryByCode(meTyped.country_code);
  const regionLabel = regionName(meTyped.region as Parameters<typeof regionName>[0]);

  return (
    <ScreenShell width="narrow" showWordmark={false}>
      <section style={{ padding: "56px 16px 0", textAlign: "center" }}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: "var(--color-lime)",
          }}
        >
          YOU&rsquo;RE ON THE BOARD
        </div>
        <div
          className="text-[60px] md:text-[88px]"
          style={{
            marginTop: 14,
            fontFamily: "var(--font-unbounded)",
            fontWeight: 900,
            lineHeight: 1,
            color: isSupreme ? "var(--color-gold)" : "var(--color-lime)",
          }}
        >
          #{meTyped.position.toLocaleString()}
        </div>
        <h1
          style={{
            margin: "14px 0 0",
            fontFamily: "var(--font-unbounded)",
            fontWeight: 700,
            fontSize: 20,
            lineHeight: 1.3,
          }}
        >
          {isSupreme
            ? "in the world. Supreme Leader."
            : isFloor
              ? "in the world. Dead last."
              : "in the world."}
        </h1>
        <div
          style={{
            display: "inline-block",
            marginTop: 14,
            padding: "8px 14px",
            borderRadius: 999,
            background: "var(--color-surface)",
            border: "1.5px solid var(--color-border)",
            fontSize: 13,
            fontWeight: 600,
            color: "var(--color-text-soft)",
          }}
        >
          #{myRegionRank} of {myRegionTotal} in {regionLabel}
        </div>
      </section>

      <div style={{ marginTop: "auto", padding: "28px 16px 20px" }}>
        {playerAbove ? (
          <Link
            href="/board"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 56,
              borderRadius: 16,
              background: "var(--color-lime)",
              color: "var(--color-ground)",
              fontFamily: "var(--font-unbounded)",
              fontWeight: 700,
              fontSize: 15,
              textDecoration: "none",
            }}
          >
            Overthrow {playerAbove.display_name} · $1
          </Link>
        ) : (
          <Link
            href="/board"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 56,
              borderRadius: 16,
              background: "var(--color-lime)",
              color: "var(--color-ground)",
              fontFamily: "var(--font-unbounded)",
              fontWeight: 700,
              fontSize: 15,
              textDecoration: "none",
            }}
          >
            See the board
          </Link>
        )}
        <p
          style={{
            margin: "10px 0 0",
            textAlign: "center",
            fontSize: 12,
            color: "var(--color-text-mute)",
          }}
        >
          {myCountry ? `Fighting for ${myCountry.name}` : "Welcome in."}
        </p>
        <Link
          href="/board"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 44,
            marginTop: 4,
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          Just show me the board
        </Link>
      </div>
    </ScreenShell>
  );
}
