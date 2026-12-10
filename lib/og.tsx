import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getBrokerage } from "@/lib/brokerage";

// Shared branded social-share card used by every route's opengraph-image.
// Rendered at build time (output: "export"), so fonts and the logo are read
// from the repo: Montserrat (OFL) in lib/og-fonts, the white GRID logo from
// public/brand. The phone comes from Atlas like the rest of the site.
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const root = process.cwd();
let assets: Promise<{ bold: Buffer; medium: Buffer; logo: string }> | null = null;
function loadAssets() {
  assets ??= Promise.all([
    readFile(path.join(root, "lib/og-fonts/Montserrat-Bold.ttf")),
    readFile(path.join(root, "lib/og-fonts/Montserrat-Medium.ttf")),
    readFile(path.join(root, "public/brand/grid_logo_white.png")),
  ]).then(([bold, medium, logo]) => ({ bold, medium, logo: `data:image/png;base64,${logo.toString("base64")}` }));
  return assets;
}

export async function ogImageResponse({
  eyebrow,
  title,
  footerLeft = "OKC & Tulsa Metro",
  footerRight,
}: {
  eyebrow: string;
  title: string;
  footerLeft?: string;
  footerRight?: string;
}) {
  const [{ bold, medium, logo }, b] = await Promise.all([loadAssets(), getBrokerage()]);
  // "GRID Real Estate" as an eyebrow repeats the logo; show it only when a page
  // gives a more specific one.
  const kicker = /^grid real estate$/i.test(eyebrow.trim()) ? null : eyebrow;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          color: "#ffffff",
          padding: "72px 80px",
          fontFamily: "Montserrat",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* 1420×478 source */}
          <img src={logo} width={208} height={70} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {kicker && (
            <div style={{ display: "flex", fontSize: 28, fontWeight: 500, letterSpacing: 4, color: "#9ca3af", textTransform: "uppercase", marginBottom: 20 }}>
              {kicker}
            </div>
          )}
          <div style={{ display: "flex", fontSize: title.length > 34 ? 72 : 84, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: "92%" }}>
            {title}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", borderTop: "2px solid #262626", paddingTop: 28 }}>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: "#d1d5db" }}>{footerLeft}</div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 500, color: "#d1d5db" }}>
            {footerRight ?? `thegridre.com · ${b.phone}`}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Montserrat", data: bold, weight: 700, style: "normal" },
        { name: "Montserrat", data: medium, weight: 500, style: "normal" },
      ],
    }
  );
}
