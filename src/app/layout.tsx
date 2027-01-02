import type { Metadata } from "next";
import { Unbounded, Inter } from "next/font/google";
import { HashAuthHandler } from "@/components/hash-auth-handler";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "World Leader Board",
  description:
    "The world's most meaningless leaderboard. Join free at the bottom. Pay $1 to stage a coup.",
  metadataBase: new URL("https://worldleader.online"),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${unbounded.variable} ${inter.variable}`}>
      <body>
        <HashAuthHandler />
        {children}
      </body>
    </html>
  );
}
