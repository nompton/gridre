import "./globals.css";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import MobileActionBar from "@/components/MobileActionBar";
import LeadNudge from "@/components/LeadNudge";
import Analytics from "@/components/Analytics";
import SourceMemo from "@/components/SourceMemo";
import { getBrokerage } from "@/lib/brokerage";

import localFont from "next/font/local";

// Montserrat (latin, variable 400–900) ships with the site, so a build never
// depends on reaching Google Fonts (a failed fetch there had failed deploys).
const montserrat = localFont({
  src: "./fonts/montserrat-latin-var.woff2",
  weight: "400 900",
  style: "normal",
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata = {
  title: {
    default: "GRID Real Estate | Oklahoma Property & HOA Management",
    template: "%s | GRID Real Estate",
  },
  description:
    "Oklahoma's investor-focused real estate brokerage: property management, HOA management, and investor services across the OKC and Tulsa metros.",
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

// Right after a deploy, a page can briefly reference a script file the new build
// no longer has; Next then shows "Application error" until a manual reload.
// Reload once (at most every 30s) when a /_next/ script fails to load.
const CHUNK_RECOVERY =
  "(function(){function r(){try{var k='grid_chunk_reload',t=+sessionStorage.getItem(k)||0;if(Date.now()-t<30000)return;sessionStorage.setItem(k,String(Date.now()));}catch(e){}location.reload();}" +
  "window.addEventListener('error',function(e){var t=e&&e.target;if(t&&t.tagName==='SCRIPT'&&/\\/_next\\//.test(t.src||''))r();else if(e&&e.message&&/ChunkLoadError|Loading chunk/.test(e.message))r();},true);" +
  "window.addEventListener('unhandledrejection',function(e){var m=String(e&&e.reason&&(e.reason.name+' '+e.reason.message)||'');if(/ChunkLoadError|Loading chunk/.test(m))r();});})();";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Call/Text numbers for the phone bar come from Atlas at build time.
  const b = await getBrokerage();
  return (
    <html lang="en" className={montserrat.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CHUNK_RECOVERY }} />
      </head>
      <body
        className="min-h-screen bg-white text-black font-sans antialiased"
      >
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
        <MobileActionBar phone={b.phone} phoneDigits={b.phoneDigits} />
        <LeadNudge />
        <Analytics />
        <SourceMemo />
      </body>
    </html>
  );
}