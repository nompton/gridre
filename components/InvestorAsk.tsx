"use client";

import { useRef, useState } from "react";
import Turnstile from "@/components/Turnstile";
import { firstName, sendLead } from "@/lib/lead";

// Investor ask on /invest: what they're after (buy, sell, manage, 1031), a
// budget, areas, timing and how many rentals they own. Atlas tags it a
// landlord-lead (interest mentions investor) and queues a next-day "investor
// inquiry" follow-up task.
export default function InvestorAsk({ phone, phoneDigits }: { phone: string; phoneDigits: string }) {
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
    const goal = get("investor_goal");
    if (!name || (!email && !ph)) {
      setError("Please add your name and an email or phone number.");
      return;
    }
    setError("");
    setState("sending");
    try {
      await sendLead({
        form_type: "investor",
        interest: `Investor${goal ? ` — ${goal}` : ""}`,
        name,
        email,
        phone: ph,
        investor_goal: goal,
        price_range: get("price_range"),
        areas: get("areas"),
        timeframe: get("timeframe"),
        units: get("units"),
        message: get("message"),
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
          A GRID agent will reach out within one business day by {sent.hasPhone ? "call or text" : "email"} to talk
          through your goals, the numbers and what&apos;s available.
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
      <select name="investor_goal" aria-label="What are you looking to do?" defaultValue="" className={input}>
        <option value="">What are you looking to do?</option>
        <option>Buy rental property</option>
        <option>Sell a rental or portfolio</option>
        <option>1031 exchange</option>
        <option>Get my rentals managed</option>
        <option>Not sure yet</option>
      </select>
      <div className="grid gap-3 sm:grid-cols-2">
        <select name="price_range" aria-label="Budget" defaultValue="" className={input}>
          <option value="">Budget per property</option>
          <option>Under $150k</option>
          <option>$150k–$300k</option>
          <option>$300k–$600k</option>
          <option>$600k+</option>
        </select>
        <select name="timeframe" aria-label="Timing" defaultValue="" className={input}>
          <option value="">Timing</option>
          <option>Ready now</option>
          <option>In the next 3 months</option>
          <option>3–12 months</option>
          <option>Just researching</option>
        </select>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="areas" aria-label="Areas" placeholder="Areas (e.g. Norman, Moore)" className={input} />
        <select name="units" aria-label="Rentals you own today" defaultValue="" className={input}>
          <option value="">Rentals you own today</option>
          <option>None yet</option>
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
        your real estate goals. Message &amp; data rates may apply; frequency varies. Reply STOP to opt out of texts.
      </p>
      <Turnstile />
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
      >
        {state === "sending" ? "sending…" : "talk investing"}
      </button>
      {error && <div className="text-sm text-red-600">{error}</div>}
    </form>
  );
}
