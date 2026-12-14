// A city's typical home sale price over the last 12 months, from Atlas's public
// market feed (county deed records), read once at build time so the number is
// in the page HTML. Homes only (no vacant lots), nominal deeds excluded.
// Never throws: on any failure it returns null and the page leaves the line out.

const API = "https://portal.thegridre.com/api/public/market";
const TIMEOUT_MS = 8000;

export type CitySales = { median: number; count: number; from: string };

function twelveMonthsAgo(): string {
  const d = new Date();
  d.setUTCFullYear(d.getUTCFullYear() - 1);
  return d.toISOString().slice(0, 10);
}

const cache = new Map<string, Promise<CitySales | null>>();

async function load(city: string): Promise<CitySales | null> {
  const from = twelveMonthsAgo();
  const qs = new URLSearchParams({ group: "year", from, city, minPrice: "40000", homesOnly: "1", site: "metro" });
  try {
    const res = await fetch(`${API}?${qs}`, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { "user-agent": "Mozilla/5.0 (thegridre.com build)" },
    });
    if (!res.ok) return null;
    const data = await res.json();
    const o = data?.overall;
    // A thin sample isn't a typical price; leave the line out rather than mislead.
    if (!o || !o.median || (o.count || 0) < 50) return null;
    return { median: Number(o.median), count: Number(o.count), from };
  } catch {
    return null;
  }
}

export function citySales(city: string): Promise<CitySales | null> {
  if (!cache.has(city)) cache.set(city, load(city));
  return cache.get(city)!;
}
