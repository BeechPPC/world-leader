import type { Metadata } from "next";
import { ScreenShell, PlaceholderBody } from "@/components/screen-shell";

export const metadata: Metadata = {
  title: "The board · World Leader Board",
};

// In production this route is the signed-in version of `/`.
// For now it renders a placeholder; the full board port is still to come.
export default function BoardPage() {
  return (
    <ScreenShell>
      <PlaceholderBody
        heading="The board"
        body="Supreme Leader, the Cabinet, your neighbourhood in the Backbench, Region War, and the buy bar fixed to the bottom."
        designRef="design/screens/board.html"
      />
    </ScreenShell>
  );
}
