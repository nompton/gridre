"use client";

import { useRef, useState } from "react";
import Turnstile from "@/components/Turnstile";
import { firstName, sendLead } from "@/lib/lead";

// Buyer ask: "Get new listings in <city>". Short by design: name plus an email
// or phone. Price, beds, timing and pre-approval are optional, behind
// "add details". Posts form_type 'buyer' → buyer lead + buyer nurture in Atlas.
export default function BuyerAsk({
  city,
  phone,
  phoneDigits,
  heading,
}: {
  city?: string;
  phone: string;
  phoneDigits: string;
  heading?: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [more, setMore] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState({ name: "", hasPhone: false, hasEmail: false, area: "" });
  const renderedAt = useRef(String(Date.now()));
  const place = city || "the OKC or Tulsa metro";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || "").trim();
    const name = get("name");
    const email = get("email");
    const ph = get("phone");
    if (!name || (!email && !ph)) {
      setError("Please add your name and an email or phone number.");
      return;
    }
    setError("");
    setState("sending");
    const area = get("neighborhood") || city || "";
    const details: [string, string][] = [
      ["Area", area],
      ["Price range", get("price_range")],
      ["Beds", get("beds")],
      ["Timeframe", get("timeframe")],
      ["Pre-approved", get("preapproved")],
      ["Also selling", f.get("also_selling") === "on" ? "yes" : ""],
    ];
    const message = [
      `New listing alerts${area ? ` — ${area}` : ""}.`,
      ...details.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
      get("message"),
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await sendLead({
        form_type: "buyer",
        interest: `Buying a home${area ? ` in ${area}` : ""}`,
        name,
        email,
        phone: ph,
        neighborhood: area,
        price_range: get("price_range"),
        beds: get("beds"),
        timeframe: get("timeframe"),
        preapproved: get("preapproved"),
        also_selling: f.get("also_selling") === "on" ? "yes" : "",
        message,
        website: get("website"),
        form_rendered_at: renderedAt.current,
        cf_turnstile_response: get("cf-turnstile-response"),
      });
      setSent({ name, hasPhone: !!ph, hasEmail: !!email, area });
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
      <div className="rounded-2xl border border-black/10 bg-white p-6 text-sm leading-6 text-black/80" role="status">
        <div className="text-base font-semibold text-black">You&apos;re set{sent.name ? `, ${firstName(sent.name)}` : ""}.</div>
        <p className="mt-2">
          A GRID agent will reach out within one business day by {sent.hasPhone ? "call or text" : "email"} to confirm
          what you&apos;re looking for{sent.area ? ` in ${sent.area}` : ""}, then set up new-listing alerts that match.
        </p>
        <p className="mt-2">
          Next: if you haven&apos;t talked to a lender yet, we can introduce you to local lenders so you know your
          budget before you tour. Showings are on your schedule.
        </p>
        <p className="mt-3">
          Seen one you like already? Call or text{" "}
          <a className="font-semibold underline underline-offset-4" href={`tel:${phoneDigits}`}>{phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 text-black shadow-sm">
      <div className="text-lg font-semibold tracking-tight">{heading || `Get new listings in ${place}`}</div>
      <p className="mt-1 text-sm text-black/65">
        New homes for sale that match what you want, sent as they hit the market. A GRID agent can set up tours.
      </p>
      <form onSubmit={onSubmit} className="mt-4 grid gap-3">
        <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
          <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <input name="name" aria-label="Name" required autoComplete="name" placeholder="Your name" className={input} />
        <div className="grid gap-3 sm:grid-cols-2">
          <input name="phone" aria-label="Phone" type="tel" autoComplete="tel" placeholder="Phone" className={input} />
          <input name="email" aria-label="Email" type="email" autoComplete="email" placeholder="Email" className={input} />
        </div>

        {!more ? (
          <button type="button" onClick={() => setMore(true)} className="justify-self-start text-sm font-medium text-black/70 underline underline-offset-4 hover:text-black">
            + add details (optional)
          </button>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="neighborhood" aria-label="Area or neighborhood" defaultValue={city && !/metro/i.test(city) ? city : ""} placeholder="Area or neighborhood" className={input} />
            <select name="price_range" aria-label="Price range" defaultValue="" className={input}>
              <option value="">Price range</option>
              <option>Under $200k</option>
              <option>$200k–$300k</option>
              <option>$300k–$450k</option>
              <option>$450k–$650k</option>
              <option>$650k+</option>
            </select>
            <select name="beds" aria-label="Bedrooms" defaultValue="" className={input}>
              <option value="">Bedrooms</option>
              <option>1+</option>
              <option>2+</option>
              <option>3+</option>
              <option>4+</option>
              <option>5+</option>
            </select>
            <select name="timeframe" aria-label="When are you buying?" defaultValue="" className={input}>
              <option value="">When are you buying?</option>
              <option>Within 3 months</option>
              <option>3–6 months</option>
              <option>6–12 months</option>
              <option>Just looking</option>
            </select>
            <select name="preapproved" aria-label="Pre-approved?" defaultValue="" className={input}>
              <option value="">Pre-approved?</option>
              <option value="yes">Yes</option>
              <option value="not yet">Not yet</option>
              <option value="no">No, paying cash</option>
            </select>
            <label className="flex items-center gap-2 rounded-xl border border-black/10 px-4 py-3 text-sm text-black/75">
              <input type="checkbox" name="also_selling" /> I also have a home to sell
            </label>
          </div>
        )}
        {/* When details are hidden, still carry the page's city as the area. */}
        {!more && city && !/metro/i.test(city) && <input type="hidden" name="neighborhood" value={city} />}

        <p className="text-xs leading-5 text-black/60">
          Name plus a phone or email is all we need. By submitting, you agree that GRID Real Estate LLC may contact you
          by phone, email, and text message about homes for sale. Message &amp; data rates may apply; frequency varies.
          Reply STOP to opt out of texts.
        </p>
        <Turnstile />
        <button
          type="submit"
          disabled={state === "sending"}
          className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
        >
          {state === "sending" ? "sending…" : "send me new listings"}
        </button>
        {error && <div className="text-sm text-red-600">{error}</div>}
      </form>
    </div>
  );
}
