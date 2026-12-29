import type { Metadata } from "next";
import { ScreenShell, PlaceholderBody } from "@/components/screen-shell";

export const metadata: Metadata = {
  title: "Dead last · World Leader Board",
};

export default function WelcomePage() {
  return (
    <ScreenShell>
      <PlaceholderBody
        heading="Dead last."
        body="You've arrived at the bottom. The player directly above you is one tap away."
        designRef="design/screens/arrival.html"
      />
    </ScreenShell>
  );
}
