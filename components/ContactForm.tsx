"use client";

import { sendLead } from "@/lib/lead";

import { useMemo, useState } from "react";
import Turnstile from "@/components/Turnstile";

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  // Webhook endpoint from environment variable
  const endpoint = useMemo(
    () => process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
    []
  );

  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState<string>("");
  const [sentName, setSentName] = useState("");
  const [sentPhone, setSentPhone] = useState(false);
  // No default topic: a preselected "Property Management" filed renters and
  // vendor pitches as landlord leads in Atlas.
  const [topic, setTopic] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // ✅ Save the form element immediately (fixes reset bug)
    const formEl = e.currentTarget;

    setState("submitting");
    setError("");

    // Collect form data
    const form = new FormData(formEl);

    // Convert to plain object
    const payload = Object.fromEntries(form.entries());

    try {
      // Primary destination: the GRID backend (Messages inbox + CRM lead), via the
      // shared sender: plain errors, SMS consent only with a phone, GA/Meta
      // tracking, and it marks the visitor as sent so the slide-in stays away.
      await sendLead({
        name: String(payload.name || ""),
        email: String(payload.email || ""),
        phone: String(payload.phone || ""),
        interest: String(payload.inquiryType || ""),
        message: String(payload.message || ""),
        // Anti-bot honeypot + timing trap. [[bot-spam-defense]]
        website: String(payload.website || ""),
        form_rendered_at: String(payload.form_rendered_at || ""),
        cf_turnstile_response: String(payload["cf-turnstile-response"] || ""),
      });
      setSentName(String(payload.name || "").trim().split(/\s+/)[0] || "");
      setSentPhone(!!String(payload.phone || "").trim());

      // Also fire the legacy webhook if one is still configured, so anything
      // that relied on it keeps working. Best-effort — never blocks success.
      if (endpoint) {
        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }).catch(() => {});
      }

      setState("success");

      // ✅ Reset safely
      formEl.reset();
      setTopic("");
    } catch (err: any) {
      setState("error");
      setError((err instanceof TypeError ? "" : err?.message) || "That didn’t go through. Try again, or call (405) 310-1221.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      {/* Anti-bot honeypot: off-screen, no label a human sees, not tabbable, no
          autofill. A real user leaves it blank; a bot that fills every field
          trips it and the backend silently drops the submission. */}
      <div style={{ position: "absolute", left: "-9999px" }} aria-hidden="true">
        <label>Website<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <input type="hidden" name="form_rendered_at" defaultValue={Date.now()} />
      {/* Name */}
      <div className="grid gap-2">
        <label htmlFor="cf-name" className="text-sm font-medium">name</label>
        <input
          id="cf-name"
          name="name"
          autoComplete="name"
          required
          placeholder="Your name"
          className="rounded-xl border border-black/15 px-4 py-3 text-sm outline-none focus:border-black/30"
        />
      </div>

      {/* Email */}
      <div className="grid gap-2">
        <label htmlFor="cf-email" className="text-sm font-medium">email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@example.com"
          className="rounded-xl border border-black/15 px-4 py-3 text-sm outline-none focus:border-black/30"
        />
      </div>

      {/* Phone */}
      <div className="grid gap-2">
        <label htmlFor="cf-phone" className="text-sm font-medium">phone (optional)</label>
        <input
          id="cf-phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="405-555-1234"
          className="rounded-xl border border-black/15 px-4 py-3 text-sm outline-none focus:border-black/30"
        />
      </div>

      {/* Inquiry Type */}
      <div className="grid gap-2">
        <label htmlFor="cf-inquiry" className="text-sm font-medium">what can we help with?</label>
        <select
          id="cf-inquiry"
          name="inquiryType"
          required
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="rounded-xl border border-black/15 px-4 py-3 text-sm outline-none focus:border-black/30"
        >
          <option value="" disabled>choose one</option>
          <option>Property Management</option>
          <option>HOA Management</option>
          <option>Rental Owner Inquiry</option>
          <option>Board Proposal Request</option>
          <option>Investor Services</option>
          <option>Buying or Selling</option>
          <option value="Renting a home">Looking for a home to rent</option>
          <option>General Question</option>
        </select>
        {topic === "Renting a home" && (
          <p className="text-xs leading-5 text-black/60">
            Every home we have for rent is on{" "}
            <a href="https://rentokc.com" target="_blank" rel="noopener noreferrer" className="font-medium text-black underline underline-offset-4">rentokc.com</a>
            , with photos, 3D tours and the application. Or ask us here.
          </p>
        )}
      </div>

      {/* Message */}
      <div className="grid gap-2">
        <label htmlFor="cf-message" className="text-sm font-medium">message</label>
        <textarea
          id="cf-message"
          name="message"
          rows={5}
          required
          placeholder="Tell us a little about what you need..."
          className="rounded-xl border border-black/15 px-4 py-3 text-sm outline-none focus:border-black/30"
        />
      </div>

      {/* SMS consent disclosure — submitting the form is the opt-in. */}
      <p className="text-xs text-black/60">
        By submitting, you agree that GRID Real Estate LLC may contact you by
        phone, email, and text message about your inquiry. Message &amp; data
        rates may apply; message frequency varies. Reply STOP to opt out of
        texts at any time.
      </p>

      {/* Cloudflare Turnstile — bot check. [[bot-spam-defense]] */}
      <Turnstile />

      {/* Submit Button */}
      <button
        type="submit"
        disabled={state === "submitting"}
        className="rounded-xl bg-black px-4 py-3 text-sm font-medium text-white hover:opacity-90 disabled:opacity-60"
      >
        {state === "submitting" ? "sending..." : "send"}
      </button>

      {/* Success */}
      {state === "success" && (
        <div className="text-sm leading-6 text-black/75" role="status">
          <div className="font-semibold text-black">Thanks{sentName ? `, ${sentName}` : ""}. We got it.</div>
          GRID will reach out within one business day by {sentPhone ? "call or text" : "email"}.
        </div>
      )}

      {/* Error */}
      {state === "error" && (
        <div className="text-sm text-red-600" role="alert">{error}</div>
      )}
    </form>
  );
}