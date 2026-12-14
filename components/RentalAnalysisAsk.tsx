"use client";

import { useRef, useState } from "react";
import Turnstile from "@/components/Turnstile";
import { firstName, sendLead } from "@/lib/lead";

// Owner ask: "Free rental analysis". The rental's address, where it stands
// today and how many rentals they own, so the agent's first call is already a
// proposal conversation. Atlas tags it a landlord lead (interest mentions
// management) and queues a next-day follow-up task.
export default function RentalAnalysisAsk({ phone, phoneDigits }: { phone: string; phoneDigits: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [sent, setSent] = useState({ name: "", hasPhone: false });
  const renderedAt = useRef(String(Date.now()));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || "").trim();
    const name = get("name");
    const email = get("email");
    const ph = get("phone");
    const address = get("property_address");
    if (!address) {
      setError("Please add the rental's address.");
      return;
    }
    if (!name || (!email && !ph)) {
      setError("Please add your name and an email or phone number.");
      return;
    }
    setError("");
    setState("sending");
    const status = get("rental_status");
    const units = get("units");
    const message = [
      `Free rental analysis: ${address}.`,
      status && `Right now: ${status}`,
      units && `Rentals they own: ${units}`,
      get("message"),
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await sendLead({
        form_type: "management",
        interest: "Rental analysis — property management",
        name,
        email,
        phone: ph,
        property_address: address,
        rental_status: status,
        units,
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

  const input =
    "w-full min-w-0 rounded-xl border border-black/15 bg-white px-4 py-3 text-sm text-black outline-none focus:border-black/40";

  if (state === "done") {
    return (
      <div className="text-sm leading-6 text-black/80" role="status">
        <div className="text-base font-semibold text-black">Thanks{sent.name ? `, ${firstName(sent.name)}` : ""}. We&apos;re on it.</div>
        <p className="mt-2">
          A GRID manager will reach out within one business day by {sent.hasPhone ? "call or text" : "email"} with a rent
          estimate for your property and a straightforward management proposal.
        </p>
        <p className="mt-3">
          Want to talk sooner? Call or text{" "}
          <a className="font-semibold underline underline-offset-4" href={`tel:${phoneDigits}`}>{phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3">
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <input name="property_address" aria-label="Rental address" autoComplete="street-address" placeholder="Rental address" className={input} />
      <div className="grid gap-3 sm:grid-cols-2">
        <select name="rental_status" aria-label="Right now it's" defaultValue="" className={input}>
          <option value="">Right now it&apos;s…</option>
          <option>Vacant</option>
          <option>Rented, I manage it</option>
          <option>Rented, managed by another company</option>
          <option>Not a rental yet</option>
        </select>
        <select name="units" aria-label="Rentals you own" defaultValue="" className={input}>
          <option value="">Rentals you own</option>
          <option>1</option>
          <option>2–4</option>
          <option>5–10</option>
          <option>More than 10</option>
        </select>
      </div>
      <input name="name" aria-label="Name" autoComplete="name" placeholder="Your name" className={input} />
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="phone" aria-label="Phone" type="tel" autoComplete="tel" placeholder="Phone" className={input} />
        <input name="email" aria-label="Email" type="email" autoComplete="email" placeholder="Email" className={input} />
      </div>
      <textarea name="message" aria-label="Anything else" rows={2} placeholder="Anything else? (optional)" className={input} />
      <p className="text-xs leading-5 text-black/60">
        By submitting, you agree that GRID Real Estate LLC may contact you by phone, email, and text message about
        managing your property. Message &amp; data rates may apply; frequency varies. Reply STOP to opt out of texts.
      </p>
      <Turnstile />
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
      >
        {state === "sending" ? "sending…" : "get my rental analysis"}
      </button>
      {error && <div className="text-sm text-red-600">{error}</div>}
    </form>
  );
}
