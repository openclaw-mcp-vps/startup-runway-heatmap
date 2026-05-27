import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Runway Heatmap — Visual Runway Tracker with Burn Rate Alerts",
  description: "Connect your bank and Stripe to visualize your startup runway with interactive heatmaps, scenario planning, and real-time burn rate alerts. Built for early-stage founders."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1e698763-cf97-4480-896e-b95c70637273"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
