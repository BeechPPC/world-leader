import type { Metadata } from "next";
import { ScreenShell, PlaceholderBody } from "@/components/screen-shell";

export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/country/[code]">): Promise<Metadata> {
  const { code } = await params;
  return {
    title: `Leader of ${code.toUpperCase()} · World Leader Board`,
    description: `The leader of ${code.toUpperCase()}. A joke. Not affiliated with any real government.`,
  };
}

export default async function CountryPage({
  params,
}: PageProps<"/country/[code]">) {
  const { code } = await params;
  return (
    <ScreenShell>
      <PlaceholderBody
        heading={`Leader of ${code.toUpperCase()}`}
        body="Country page. Filtered board, country ranks, flag strip."
        designRef={`country code: ${code}`}
      />
    </ScreenShell>
  );
}
