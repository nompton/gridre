import "./globals.css";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import MobileActionBar from "@/components/MobileActionBar";
import LeadNudge from "@/components/LeadNudge";
import Analytics from "@/components/Analytics";
import { getBrokerage } from "@/lib/brokerage";

import { Montserrat } from "next/font/google";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-montserrat",
});

export const metadata = {
  title: {
    default: "GRID Real Estate | Oklahoma Property & HOA Management",
    template: "%s | GRID Real Estate",
  },
  description:
    "Oklahoma's investor-focused real estate brokerage. Full-service property management, HOA and association management, and investor services across the OKC and Tulsa metros.",
  metadataBase: new URL("https://thegridre.com"),
  openGraph: {
    siteName: "GRID Real Estate",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/brand/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/brand/grid_icon.png",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Call/Text numbers for the phone bar come from Atlas at build time.
  const b = await getBrokerage();
  return (
    <html lang="en" className={montserrat.variable}>
      <body
        className="min-h-screen bg-white text-black font-sans antialiased"
      >
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
        <MobileActionBar phone={b.phone} phoneDigits={b.phoneDigits} />
        <LeadNudge />
        <Analytics />
      </body>
    </html>
  );
}