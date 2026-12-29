import type { Metadata } from "next";
import { ScreenShell, PlaceholderBody } from "@/components/screen-shell";

export const metadata: Metadata = {
  title: "Pick your campaign slogan · World Leader Board",
};

export default function SloganPage() {
  return (
    <ScreenShell>
      <PlaceholderBody
        heading="Pick your campaign slogan"
        body="Presets only. Locked options unlock as you climb or get overthrown."
        designRef="design/screens/slogan-picker.html"
      />
    </ScreenShell>
  );
}
