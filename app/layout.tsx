import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GrassTracker — Block Doomscrolling, Reward Outdoor Time",
  description: "Location-based social media blocker that rewards you for going outside. Block apps indoors, earn points and achievements for touching grass.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5d04bb9d-a82b-47f5-8a29-610ef34f1a03"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
