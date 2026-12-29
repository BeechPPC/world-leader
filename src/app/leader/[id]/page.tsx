import type { Metadata } from "next";
import { ScreenShell, PlaceholderBody } from "@/components/screen-shell";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/leader/[id]">): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `Leader #${id} · World Leader Board`,
    description: `Public profile for leader #${id}.`,
  };
}

export default async function LeaderPage({
  params,
}: PageProps<"/leader/[id]">) {
  const { id } = await params;
  return (
    <ScreenShell>
      <PlaceholderBody
        heading={`Leader #${id}`}
        body="Public player page. Position, slogan, country, reign history, share image."
        designRef={`leader id: ${id}`}
      />
    </ScreenShell>
  );
}
