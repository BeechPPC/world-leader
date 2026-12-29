import type { Metadata } from "next";
import { ScreenShell, PlaceholderBody } from "@/components/screen-shell";

export const metadata: Metadata = {
  title: "Your name, country and slogan · World Leader Board",
};

export default function JoinProfilePage() {
  return (
    <ScreenShell>
      <PlaceholderBody
        heading="Name, country, slogan"
        body="Pick a display name, confirm your country, choose a starter campaign slogan."
        designRef="design/screens/join-2-name-country-slogan.html"
      />
    </ScreenShell>
  );
}
