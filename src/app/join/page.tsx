import type { Metadata } from "next";
import { ScreenShell, PlaceholderBody } from "@/components/screen-shell";

export const metadata: Metadata = {
  title: "Sign in · World Leader Board",
};

export default function JoinSignInPage() {
  return (
    <ScreenShell>
      <PlaceholderBody
        heading="Sign in"
        body="Apple, Google, or an emailed sign-in link. No passwords."
        designRef="design/screens/join-1-sign-in.html"
      />
    </ScreenShell>
  );
}
