"use client";

import { trackLead } from "@/lib/track";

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
      // Primary destination: the GRID backend (Messages inbox + CRM lead).
      const res = await fetch(
        "https://portal.thegridre.com/api/public/contact/submit",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            site: "thegridre.com",
            site_key: "150d6505d2c0416481881cf6e24f6937",
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            interest: payload.inquiryType,
            message: payload.message,
            // Anti-bot honeypot + timing trap — the backend silently drops a
            // submission where the hidden decoy is filled or the form was posted
            // too fast. [[bot-spam-defense]]
            website: payload.website,
            form_rendered_at: payload.form_rendered_at,
            // Cloudflare Turnstile token (gated + fail-open on the backend).
            cf_turnstile_response: payload["cf-turnstile-response"],
            // Submitting the form is the affirmative opt-in — the consent
            // disclosure sits right above the Send button below.
            sms_consent: true,
          }),
        }
      );

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Request failed.");
      }

      // Also fire the legacy webhook if one is still configured, so anything
      // that relied on it keeps working. Best-effort — never blocks success.
      if (endpoint) {
        fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }).catch(() => {});
      }

      // ✅ Success
      trackLead("contact");
      setState("success");

      // ✅ Reset safely
      formEl.reset();
    } catch (err: any) {
      setState("error");
      setError(err?.message || "Something went wrong.");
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
          defaultValue="Property Management"
          className="rounded-xl border border-black/15 px-4 py-3 text-sm outline-none focus:border-black/30"
        >
          <option>Property Management</option>
          <option>HOA Management</option>
          <option>Rental Owner Inquiry</option>
          <option>Board Proposal Request</option>
          <option>Investor Services</option>
          <option>Buying or Selling</option>
          <option>General Question</option>
        </select>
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
      <p className="text-xs text-black/50">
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
        <div className="text-sm text-black/70">
          Thanks. We got it and will follow up shortly.
        </div>
      )}

      {/* Error */}
      {state === "error" && (
        <div className="text-sm text-red-600">Error: {error}</div>
      )}
    </form>
  );
}