import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ScreenShell } from "@/components/screen-shell";
import { StepHeader } from "@/components/step-header";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/app/join/profile/profile-form";

export const metadata: Metadata = {
  title: "Name, country, slogan · World Leader Board",
};

export const instant = false;

export default async function JoinProfilePage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/join");

  // Already joined?
  const { data: player } = await supabase
    .from("players")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  if (player) redirect("/board");

  const { data: starterSlogans } = await supabase
    .from("slogans")
    .select("id, text")
    .eq("unlock_rule", "free")
    .order("text");

  return (
    <ScreenShell
      width="narrow"
      card
      header={<StepHeader step={2} total={2} backHref="/join" />}
    >
      <section style={{ padding: "28px 16px 0" }}>
        <h1
          className="text-[26px] md:text-[32px]"
          style={{
            margin: 0,
            fontFamily: "var(--font-unbounded)",
            fontWeight: 900,
            lineHeight: 1.2,
          }}
        >
          What should the world call you?
        </h1>
      </section>

      <ProfileForm starterSlogans={starterSlogans ?? []} />
    </ScreenShell>
  );
}
