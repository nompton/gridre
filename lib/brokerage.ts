// GRID's brokerage identity (name, office address, phone, email, OREC license)
// comes from Atlas, the system of record: GET https://portal.thegridre.com/api/brokerage
// (public, host-based: portal.thegridre.com answers with the GRID workspace).
//
// Fetched once per build (this is a static export, so "build time" is the only
// time). If Atlas is slow (>3s) or unreachable the build does NOT fail — it uses
// FALLBACK, which mirrors Atlas as of 2026-12. Update FALLBACK if the office moves
// and the build can't reach Atlas.

export type Brokerage = {
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string; // display form, e.g. "(405) 310-1221"
  phoneDigits: string; // 10 digits, for tel:/sms: links
  phoneE164: string; // "+14053101221", for structured data
  email: string;
  website: string;
  orecLicense: string;
};

const ATLAS_URL = "https://portal.thegridre.com/api/brokerage";
const TIMEOUT_MS = 3000;

function withPhone(b: Omit<Brokerage, "phoneDigits" | "phoneE164">): Brokerage {
  const digits = b.phone.replace(/\D/g, "").slice(-10);
  return { ...b, phoneDigits: digits, phoneE164: `+1${digits}` };
}

export const FALLBACK: Brokerage = withPhone({
  name: "GRID Real Estate LLC",
  street: "1263 S Eastern Ave. Suite B",
  city: "Moore",
  state: "OK",
  zip: "73160",
  phone: "(405) 310-1221",
  email: "info@thegridre.com",
  website: "https://thegridre.com",
  orecLicense: "212866",
});

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

async function load(): Promise<Brokerage> {
  try {
    const res = await fetch(ATLAS_URL, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { accept: "application/json" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const j = (await res.json()) as { brokerage?: Record<string, unknown> };
    const b = j?.brokerage ?? {};
    // Only trust a complete identity; otherwise keep the known-good values.
    const name = str(b.name);
    const street = str(b.address_street);
    const city = str(b.address_city);
    const phone = str(b.phone);
    if (!name || !street || !city || phone.replace(/\D/g, "").length < 10) {
      throw new Error("incomplete brokerage record");
    }
    return withPhone({
      name,
      street,
      city,
      state: str(b.address_state) || FALLBACK.state,
      zip: str(b.address_zip) || FALLBACK.zip,
      phone,
      email: str(b.email) || FALLBACK.email,
      // The marketing site lives on the apex domain; keep canonical URLs consistent.
      website: FALLBACK.website,
      orecLicense: str(b.orec_license) || FALLBACK.orecLicense,
    });
  } catch (e) {
    console.warn(`[brokerage] Atlas unavailable (${(e as Error).message}); using fallback identity`);
    return FALLBACK;
  }
}

let cached: Promise<Brokerage> | null = null;

/** GRID's brokerage identity from Atlas (cached for the build). Never throws. */
export function getBrokerage(): Promise<Brokerage> {
  if (!cached) cached = load();
  return cached;
}
