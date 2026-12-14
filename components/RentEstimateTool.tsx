"use client";

import { useRef, useState } from "react";
import Turnstile from "@/components/Turnstile";
import { firstName, sendLead } from "@/lib/lead";
import { BEDROOM_LABELS, SAFMR, SAFMR_YEAR, fmrFor, usd } from "@/lib/safmr";

// "What would my house rent for?" Step 1 answers at once, in the browser, from
// HUD's public Small Area Fair Market Rent for the home's ZIP and bedroom count
// (no request, nothing logged). Step 2 asks for the address and a way to reach
// the owner, and a GRID manager sends the real estimate for that home. It lands
// in Atlas as a management lead (form_type management, landlord-lead) with the
// benchmark that was shown and the page it came from.
export default function RentEstimateTool({ phone, phoneDigits }: { phone: string; phoneDigits: string }) {
  const [zip, setZip] = useState("");
  const [beds, setBeds] = useState("3");
  const [shown, setShown] = useState<{ zip: string; beds: number; fmr: number | null } | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [sent, setSent] = useState({ name: "", hasPhone: false });
  const renderedAt = useRef(String(Date.now()));

  const input =
    "w-full min-w-0 rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-black outline-none focus:border-black/40";

  function onCheck(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const z = zip.trim();
    if (!/^\d{5}$/.test(z)) {
      setError("Please enter the home's 5-digit ZIP code.");
      return;
    }
    setError("");
    const b = Number(beds);
    setShown({ zip: z, beds: b, fmr: fmrFor(z, b) });
  }

  async function onSend(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!shown) return;
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || "").trim();
    const name = get("name");
    const email = get("email");
    const ph = get("phone");
    const address = get("property_address");
    if (!address) {
      setError("Please add the home's street address.");
      return;
    }
    if (!name || (!email && !ph)) {
      setError("Please add your name and an email or phone number.");
      return;
    }
    setError("");
    setState("sending");
    const bedLabel = BEDROOM_LABELS[shown.beds];
    const benchmark = shown.fmr
      ? `HUD ${SAFMR_YEAR} fair market rent, ${bedLabel} in ${shown.zip}: ${usd(shown.fmr)}`
      : `ZIP ${shown.zip} (no HUD benchmark on the site)`;
    const status = get("rental_status");
    const message = [
      `Rent estimate: ${address} (${shown.zip}).`,
      `${bedLabel}${get("baths") ? `, ${get("baths")} baths` : ""}${get("sqft") ? `, ${get("sqft")} sq ft` : ""}.`,
      status && `Right now: ${status}`,
      get("message"),
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await sendLead({
        form_type: "management",
        interest: "Rent estimate — property management",
        name,
        email,
        phone: ph,
        property_address: `${address} ${shown.zip}`.trim(),
        beds: String(shown.beds),
        baths: get("baths"),
        sqft: get("sqft"),
        rental_status: status,
        rent_benchmark: benchmark,
        message,
        website: get("website"),
        form_rendered_at: renderedAt.current,
        cf_turnstile_response: get("cf-turnstile-response"),
      });
      setSent({ name, hasPhone: !!ph });
      setState("done");
    } catch (err: any) {
      setState("idle");
      setError((err instanceof TypeError ? "" : err?.message) || "That didn’t go through. Try again, or call (405) 310-1221.");
    }
  }

  if (state === "done") {
    return (
      <div className="text-sm leading-6 text-black/80" role="status">
        <div className="text-base font-semibold text-black">Thanks{sent.name ? `, ${firstName(sent.name)}` : ""}. We&apos;re on it.</div>
        <p className="mt-2">
          A GRID manager will look at the home and recent leases nearby and send your rent estimate within one business
          day by {sent.hasPhone ? "call or text" : "email"}.
        </p>
        <p className="mt-3">
          Want to talk sooner? Call or text{" "}
          <a className="font-semibold underline underline-offset-4" href={`tel:${phoneDigits}`}>{phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5">
      <form onSubmit={onCheck} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
        <input
          name="zip"
          aria-label="ZIP code"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          placeholder="ZIP code"
          value={zip}
          onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
          className={input}
        />
        <select aria-label="Bedrooms" value={beds} onChange={(e) => setBeds(e.target.value)} className={input}>
          {BEDROOM_LABELS.map((l, i) => (
            <option key={l} value={String(i)}>{i === 4 ? "4+ beds" : l}</option>
          ))}
        </select>
        <button type="submit" className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90">
          check rents
        </button>
      </form>

      {shown && (
        <div className="rounded-2xl border border-black/10 bg-black/[0.02] p-5" role="status">
          {shown.fmr ? (
            <>
              <div className="text-sm text-black/70">
                HUD {SAFMR_YEAR} fair market rent · {shown.beds === 4 ? "4+ beds" : BEDROOM_LABELS[shown.beds]} · ZIP {shown.zip}
              </div>
              <div className="mt-1 text-3xl font-semibold tracking-tight">{usd(shown.fmr)}<span className="text-base font-medium text-black/60">/mo</span></div>
              <p className="mt-2 text-xs leading-5 text-black/60">
                HUD&apos;s benchmark for a typical modest home&apos;s rent plus utilities in this ZIP. Your home could rent
                above or below it. For the number on your home, tell us where it is below.
              </p>
            </>
          ) : (
            <p className="text-sm leading-6 text-black/70">
              {SAFMR[shown.zip] ? "" : `ZIP ${shown.zip} isn't in HUD's Oklahoma City metro table. `}
              Tell us where the home is and a GRID manager will send a rent estimate.
            </p>
          )}
        </div>
      )}

      {shown && (
        <form onSubmit={onSend} className="grid gap-3">
          <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
            <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
          </div>
          <div className="text-sm font-semibold">Get the estimate for your home</div>
          <input name="property_address" aria-label="Street address" autoComplete="street-address" placeholder="Street address" className={input} />
          <div className="grid gap-3 sm:grid-cols-3">
            <select name="baths" aria-label="Bathrooms" defaultValue="" className={input}>
              <option value="">Baths</option>
              <option>1</option>
              <option>1.5</option>
              <option>2</option>
              <option>2.5</option>
              <option>3+</option>
            </select>
            <input name="sqft" aria-label="Square feet" inputMode="numeric" placeholder="Sq ft (optional)" className={input} />
            <select name="rental_status" aria-label="Right now it's" defaultValue="" className={input}>
              <option value="">Right now it&apos;s…</option>
              <option>Vacant</option>
              <option>Rented, I manage it</option>
              <option>Rented, managed by another company</option>
              <option>I live there now</option>
            </select>
          </div>
          <input name="name" aria-label="Name" autoComplete="name" placeholder="Your name" className={input} />
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="phone" aria-label="Phone" type="tel" autoComplete="tel" placeholder="Phone" className={input} />
            <input name="email" aria-label="Email" type="email" autoComplete="email" placeholder="Email" className={input} />
          </div>
          <p className="text-xs leading-5 text-black/60">
            By submitting, you agree that GRID Real Estate LLC may contact you by phone, email, and text message about
            your property. Message &amp; data rates may apply; frequency varies. Reply STOP to opt out of texts.
          </p>
          <Turnstile />
          <button
            type="submit"
            disabled={state === "sending"}
            className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
          >
            {state === "sending" ? "sending…" : "send my rent estimate"}
          </button>
        </form>
      )}
      {error && <div className="text-sm text-red-600">{error}</div>}
    </div>
  );
}
