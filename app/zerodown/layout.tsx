import type { ReactNode } from "react";

// Campaign landing page (client component) — metadata lives here.
// One listing (March 2026, another brokerage's) that has likely sold: kept up for
// any ad still pointing here, but out of search and the sitemap.
export const metadata = {
  robots: { index: false, follow: true },
  alternates: { canonical: "https://thegridre.com/zerodown" },
  title: "Zero Down Home Opportunity — Oklahoma",
  description:
    "A move-in-ready Oklahoma home available with a zero-down purchase option. See photos and details, and get in touch with GRID Real Estate.",
};

export default function ZeroDownLayout({ children }: { children: ReactNode }) {
  return children;
}
