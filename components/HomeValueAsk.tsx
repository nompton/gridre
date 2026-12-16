"use client";

import { useEffect, useRef, useState } from "react";
import Turnstile from "@/components/Turnstile";
import { AddressSuggest } from "@/components/AddressSuggest";
import { fetchEstimate, firstName, money, sendLead, type Estimate } from "@/lib/lead";

// Seller ask: "What's your home worth?"
// Step 1 is just an address bar; it returns an instant, read-only estimate from
// recent recorded sales (Atlas). Step 2 asks for a name and an email or phone
// so a GRID agent can send the full valuation and monthly value updates
// (form_type 'home_value' → seller lead + seller nurture in Atlas).
export default function HomeValueAsk({
  city,
  phone,
  phoneDigits,
  heading,
  autoFromQuery = false,
}: {
  city?: string; // e.g. "Moore" — prefills the placeholder and completes a bare street
  phone: string; // display form from Atlas
  phoneDigits: string;
  heading?: string;
  autoFromQuery?: boolean; // /home-value?address=… runs the estimate on load
}) {
  const [address, setAddress] = useState("");
  const [step, setStep] = useState<"address" | "looking" | "details" | "sending" | "done">("address");
  const [estimate, setEstimate] = useState<Estimate | null>(null);
  const [error, setError] = useState("");
  const [sentTo, setSentTo] = useState({ name: "", hasPhone: false, hasEmail: false });
  const renderedAt = useRef(String(Date.now()));
  const place = city || "Oklahoma";

  // A bare street ("123 Main St") gets the page's city so the estimator can
  // find it; anything with a comma is left as typed.
  function fullAddress(a: string) {
    const t = a.trim();
    if (!t || t.includes(",") || !city || /metro/i.test(city)) return t;
    return `${t}, ${city}, OK`;
  }

  // parcel: the suggestion they picked ("site:account"), so the estimate values that exact house.
  async function lookUp(a: string, parcel = "") {
    const addr = a.trim();
    if (addr.length < 5) {
      setError("Enter a street address to get an estimate.");
      return;
    }
    setError("");
    setStep("looking");
    setEstimate(await fetchEstimate(fullAddress(addr), parcel));
    setStep("details");
  }

  useEffect(() => {
    if (!autoFromQuery) return;
    try {
      const qs = new URLSearchParams(window.location.search);
      const q = qs.get("address");
      if (q && q.trim().length >= 5) {
        setAddress(q.trim());
        lookUp(q, qs.get("parcel") || "");
      }
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function onDetails(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const ph = String(f.get("phone") || "").trim();
    if (!name || (!email && !ph)) {
      setError("Please add your name and an email or phone number.");
      return;
    }
    setError("");
    setStep("sending");
    const timeframe = String(f.get("timeframe") || "");
    const alsoBuying = f.get("also_buying") === "on";
    const lines = [
      `Home value request — ${fullAddress(address)}.`,
      estimate ? `Instant estimate shown: ${money(estimate.low)}–${money(estimate.high)} (mid ${money(estimate.mid)}).` : "No instant estimate matched; needs a custom valuation.",
      timeframe ? `Timeframe: ${timeframe}.` : "",
      alsoBuying ? "Also looking to buy." : "",
      String(f.get("message") || "").trim(),
    ].filter(Boolean);
    try {
      await sendLead({
        form_type: "home_value",
        interest: `Home value / selling${city ? ` in ${city}` : ""}`,
        name,
        email,
        phone: ph,
        property_address: fullAddress(address),
        neighborhood: estimate?.subdivision || "",
        timeframe,
        message: lines.join("\n"),
        website: String(f.get("website") || ""),
        form_rendered_at: renderedAt.current,
        cf_turnstile_response: String(f.get("cf-turnstile-response") || ""),
      });
      setSentTo({ name, hasPhone: !!ph, hasEmail: !!email });
      setStep("done");
    } catch (err: any) {
      setStep("details");
      setError((err instanceof TypeError ? "" : err?.message) || "That didn’t go through. Try again, or call (405) 310-1221.");
    }
  }

  const input =
    "w-full min-w-0 rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-black outline-none focus:border-black/40";

  if (step === "done") {
    const how = sentTo.hasPhone ? "a call or text" : "an email";
    return (
      <div className="rounded-2xl border border-black/10 bg-white p-6 text-sm leading-6 text-black/80" role="status">
        <div className="text-base font-semibold text-black">Thanks{sentTo.name ? `, ${firstName(sentTo.name)}` : ""} — it&apos;s on its way.</div>
        <p className="mt-2">
          A GRID agent will reach out within one business day with {how} about{" "}
          <span className="font-medium">{fullAddress(address)}</span>.
        </p>
        <p className="mt-2">
          Next: we&apos;ll compare your home with the latest nearby sales, ask about any updates, and send a full valuation
          {sentTo.hasEmail ? ", then a short home-value update by email each month (unsubscribe anytime)" : ""}.
        </p>
        <p className="mt-3">
          Want to talk sooner? Call or text{" "}
          <a className="font-semibold underline underline-offset-4" href={`tel:${phoneDigits}`}>{phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 text-black shadow-sm">
      <div className="text-lg font-semibold tracking-tight">{heading || `What's your ${place} home worth?`}</div>
      <p className="mt-1 text-sm text-black/65">Get an instant estimate from recent recorded sales. Free, no obligation.</p>

      <form
        className="mt-4 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          lookUp(address);
        }}
      >
        <label htmlFor={`hv-addr-${city || "x"}`} className="sr-only">Your home address</label>
        <AddressSuggest
          id={`hv-addr-${city || "x"}`}
          value={address}
          onChange={(v) => {
            setAddress(v);
            if (step === "details") setStep("address");
          }}
          onPick={(line, parcel) => lookUp(line, parcel)}
          placeholder={city && !/metro/i.test(city) ? `123 Main St, ${city}` : "123 Main St, Moore, OK"}
          className={input}
        />
        <button
          type="submit"
          disabled={step === "looking"}
          className="shrink-0 rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
        >
          {step === "looking" ? "checking sales…" : "get my estimate"}
        </button>
      </form>

      {(step === "details" || step === "sending") && (
        <div className="mt-5">
          {estimate ? (
            <div className="rounded-xl bg-black/[0.03] p-4">
              <div className="text-xs font-medium uppercase tracking-widest text-black/60">Instant estimate</div>
              <div className="mt-1 text-2xl font-semibold tracking-tight">
                {money(estimate.low)} – {money(estimate.high)}
              </div>
              <div className="text-sm text-black/70">Most likely around {money(estimate.mid)}</div>
              <p className="mt-2 text-xs leading-5 text-black/55">
                {estimate.method === "comps" && estimate.compCount
                  ? `Based on ${estimate.compCount} recent recorded sales${estimate.subdivision ? ` in ${estimate.subdivision}` : " nearby"}. `
                  : "Based on recorded sales and county data. "}
                An automated estimate, not an appraisal. It can&apos;t see your updates or condition. A GRID agent can.
              </p>
            </div>
          ) : (
            <div className="rounded-xl bg-black/[0.03] p-4 text-sm text-black/70">
              We couldn&apos;t match that address to recent sales automatically. A GRID agent can still prepare a
              valuation from the latest nearby sales. Add your details below.
            </div>
          )}

          <form onSubmit={onDetails} className="mt-4 grid gap-3">
            <div className="text-sm font-semibold">Get your full valuation and monthly value updates</div>
            <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
              <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <input name="name" aria-label="Name" required autoComplete="name" placeholder="Your name" className={input} />
            <div className="grid gap-3 sm:grid-cols-2">
              <input name="phone" aria-label="Phone" type="tel" autoComplete="tel" placeholder="Phone" className={input} />
              <input name="email" aria-label="Email" type="email" autoComplete="email" placeholder="Email" className={input} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <select name="timeframe" aria-label="When might you sell?" defaultValue="" className={input}>
                <option value="">When might you sell? (optional)</option>
                <option>Within 3 months</option>
                <option>3–6 months</option>
                <option>6–12 months</option>
                <option>Just curious</option>
              </select>
              <label className="flex items-center gap-2 rounded-xl border border-black/10 px-4 py-3 text-sm text-black/75">
                <input type="checkbox" name="also_buying" /> I&apos;d also buy another home
              </label>
            </div>
            <p className="text-xs leading-5 text-black/60">
              Name plus a phone or email is all we need. By submitting, you agree that GRID Real Estate LLC may contact
              you by phone, email, and text message about your home. Message &amp; data rates may apply; frequency varies.
              Reply STOP to opt out of texts.
            </p>
            <Turnstile />
            <button
              type="submit"
              disabled={step === "sending"}
              className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
            >
              {step === "sending" ? "sending…" : "send my full valuation"}
            </button>
          </form>
        </div>
      )}

      {error && <div className="mt-3 text-sm text-red-600">{error}</div>}
      <p className="mt-4 text-xs text-black/60">
        Rather talk? Call or text <a className="font-medium underline underline-offset-4" href={`tel:${phoneDigits}`}>{phone}</a>.
      </p>
    </div>
  );
}
