// Shared lead plumbing for thegridre.com's buyer and seller asks.
//
// Every ask posts to the GRID public endpoint in Atlas. form_type picks the
// lane: 'home_value' = seller (address required, seller nurture + monthly
// value emails), 'buyer' = home-search lead (buyer nurture). The optional
// detail fields (neighborhood, price_range, beds, timeframe, preapproved,
// also_selling) are read by Atlas when present and ignored otherwise, so the
// same details are also written into `message` for staff to read today.

import { trackLead, trackEstimate } from "./track";

export const LEAD_ENDPOINT = "https://portal.thegridre.com/api/public/contact/submit";
export const ESTIMATE_ENDPOINT = "https://portal.thegridre.com/api/public/home-value/estimate";
export const SITE = "thegridre.com";
export const SITE_KEY = "150d6505d2c0416481881cf6e24f6937";

// Remembered so the one gentle slide-in never shows to someone who already
// asked for something.
const SENT_KEY = "grid_lead_sent_at";

export type LeadFields = Record<string, string | boolean | undefined>;

// Where the visitor first found the site, kept for 30 days: a tagged link's
// utm_source/medium/campaign (the Google profile, a directory listing), else
// the referring site. Atlas shows it on the lead as "Found us through: …".
// Recorded on the first page they land on (components/SourceMemo), since by
// the time they submit, document.referrer is our own page.
const SOURCE_KEY = "grid_first_source";
const SOURCE_DAYS = 30;

export function rememberSource(): void {
  try {
    const prev = JSON.parse(localStorage.getItem(SOURCE_KEY) || "null");
    if (prev && Date.now() - Number(prev.at || 0) < SOURCE_DAYS * 864e5) return;
    const q = new URLSearchParams(window.location.search);
    const pick = (k: string) => (q.get(k) || "").slice(0, 40);
    let referrer = "";
    try {
      const r = document.referrer ? new URL(document.referrer) : null;
      if (r && r.hostname !== window.location.hostname) referrer = r.origin + "/";
    } catch {}
    const src = {
      at: Date.now(),
      utm_source: pick("utm_source"),
      utm_medium: pick("utm_medium"),
      utm_campaign: pick("utm_campaign"),
      referrer,
    };
    // Nothing to say (typed in, or a bookmark): leave room for a later tagged visit.
    if (!src.utm_source && !src.referrer) return;
    localStorage.setItem(SOURCE_KEY, JSON.stringify(src));
  } catch {}
}

function firstSource(): LeadFields {
  try {
    const s = JSON.parse(localStorage.getItem(SOURCE_KEY) || "null");
    if (!s || Date.now() - Number(s.at || 0) > SOURCE_DAYS * 864e5) return {};
    return { utm_source: s.utm_source, utm_medium: s.utm_medium, utm_campaign: s.utm_campaign, referrer: s.referrer };
  } catch {
    return {};
  }
}

export async function sendLead(fields: LeadFields): Promise<void> {
  const phone = String(fields.phone || "").trim();
  const body: LeadFields = {
    site: SITE,
    site_key: SITE_KEY,
    // The page the form sat on, so Atlas shows "via thegridre.com/moore".
    page: typeof window !== "undefined" ? window.location.pathname : undefined,
    ...(typeof window !== "undefined" ? firstSource() : {}),
    ...fields,
    // Submitting with a phone is the SMS opt-in; the disclosure sits above
    // every submit button.
    sms_consent: phone ? true : undefined,
  };
  // Drop empty optionals so Atlas sees only what the person actually told us.
  for (const k of Object.keys(body)) {
    if (body[k] === "" || body[k] === undefined) delete body[k];
  }
  const res = await fetch(LEAD_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  let data: any = null;
  try {
    data = await res.json();
  } catch {}
  if (!res.ok || (data && data.ok === false)) {
    throw new Error(data?.error || "Something went wrong. Please try again, or call or text us.");
  }
  try {
    localStorage.setItem(SENT_KEY, String(Date.now()));
  } catch {}
  trackLead(String(fields.form_type || "contact"));
}

export function leadSentRecently(days = 30): boolean {
  try {
    const t = Number(localStorage.getItem(SENT_KEY) || 0);
    return !!t && Date.now() - t < days * 864e5;
  } catch {
    return false;
  }
}

export type Estimate = {
  low: number;
  mid: number;
  high: number;
  beds?: number;
  baths?: number;
  sqft?: number;
  yearBuilt?: number;
  subdivision?: string;
  method?: string;
  compCount?: number;
  newConstruction?: boolean;
};

// Read-only instant estimate. Returns null when the address didn't match or
// the service is busy; the form then goes straight to "we'll prepare it".
// parcel: the address suggestion they picked ("site:account"), so the estimate
// values that exact house; sent only when one was picked.
export async function fetchEstimate(address: string, parcel = ""): Promise<Estimate | null> {
  try {
    const res = await fetch(ESTIMATE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parcel ? { address, parcel } : { address }),
    });
    if (!res.ok) return null;
    const d = await res.json();
    if (d?.ok && d.matched && d.estimate?.mid) {
      trackEstimate();
      return d.estimate as Estimate;
    }
  } catch {}
  return null;
}

export const money = (n: number) => "$" + Math.round(Number(n) || 0).toLocaleString("en-US");

export const firstName = (name: string) => (name || "").trim().split(/\s+/)[0] || "";
