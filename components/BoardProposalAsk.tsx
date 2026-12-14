"use client";

import { useRef, useState } from "react";
import Turnstile from "@/components/Turnstile";
import { firstName, sendLead } from "@/lib/lead";

// Board ask on /associations: the community, its size, who manages it today and
// the asker's role, so the first call is already a proposal conversation. Atlas
// tags it an hoa-lead (interest mentions association) and queues a next-day
// follow-up task.
export default function BoardProposalAsk({ phone, phoneDigits }: { phone: string; phoneDigits: string }) {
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
    const community = get("community");
    if (!community) {
      setError("Please add the community's name.");
      return;
    }
    if (!name || (!email && !ph)) {
      setError("Please add your name and an email or phone number.");
      return;
    }
    setError("");
    setState("sending");
    try {
      await sendLead({
        form_type: "association",
        interest: "HOA / association management proposal",
        name,
        email,
        phone: ph,
        community,
        homes: get("homes"),
        current_management: get("current_management"),
        board_role: get("board_role"),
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
          GRID&apos;s association team will reach out within one business day by {sent.hasPhone ? "call or text" : "email"} to
          learn about your community and put together a management proposal.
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
      <input name="community" aria-label="Community name" placeholder="Community or association name" className={input} />
      <div className="grid gap-3 sm:grid-cols-2">
        <select name="homes" aria-label="Homes in the association" defaultValue="" className={input}>
          <option value="">How many homes?</option>
          <option>Under 50</option>
          <option>50–150</option>
          <option>150–300</option>
          <option>More than 300</option>
        </select>
        <select name="current_management" aria-label="Managed today by" defaultValue="" className={input}>
          <option value="">Managed today by…</option>
          <option>Self-managed by the board</option>
          <option>Another management company</option>
          <option>New community (developer)</option>
        </select>
      </div>
      <select name="board_role" aria-label="Your role" defaultValue="" className={input}>
        <option value="">Your role</option>
        <option>Board president</option>
        <option>Board member</option>
        <option>Developer or builder</option>
        <option>Homeowner</option>
      </select>
      <input name="name" aria-label="Name" autoComplete="name" placeholder="Your name" className={input} />
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="phone" aria-label="Phone" type="tel" autoComplete="tel" placeholder="Phone" className={input} />
        <input name="email" aria-label="Email" type="email" autoComplete="email" placeholder="Email" className={input} />
      </div>
      <textarea name="message" aria-label="Anything else" rows={2} placeholder="What's prompting the change? (optional)" className={input} />
      <p className="text-xs leading-5 text-black/60">
        By submitting, you agree that GRID Real Estate LLC may contact you by phone, email, and text message about
        managing your association. Message &amp; data rates may apply; frequency varies. Reply STOP to opt out of texts.
      </p>
      <Turnstile />
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
      >
        {state === "sending" ? "sending…" : "request a proposal"}
      </button>
      {error && <div className="text-sm text-red-600">{error}</div>}
    </form>
  );
}
