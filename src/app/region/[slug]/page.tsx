import type { Metadata } from "next";
import { ScreenShell, PlaceholderBody } from "@/components/screen-shell";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/region/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const name = slug.replace(/-/g, " ");
  return {
    title: `Leader of ${name} · World Leader Board`,
    description: `The leader of ${name} (and everyone trying to overthrow them). A joke.`,
  };
}

export default async function RegionPage({
  params,
}: PageProps<"/region/[slug]">) {
  const { slug } = await params;
  return (
    <ScreenShell>
      <PlaceholderBody
        heading={`Leader of ${slug.replace(/-/g, " ")}`}
        body="Region page. Filtered board, regional ranks, regional ticker."
        designRef={`region slug: ${slug}`}
      />
    </ScreenShell>
  );
}
