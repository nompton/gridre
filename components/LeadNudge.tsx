"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { leadSentRecently } from "@/lib/lead";
import { AddressSuggest } from "@/components/AddressSuggest";

// The one gentle slide-in: after the visitor scrolls past half the page, at most
// once every 7 days, never on load, never on pages that already are the ask,
// and never after someone has sent us a form. Dismissible.
const KEY = "grid_nudge_seen_at";
const WEEK = 7 * 864e5;
// Management (incl. every city management page), association, investor and platform visitors have their own ask on
// the page; a home-value prompt is the wrong question there.
const OWNER_PAGES = /^\/(norman|norman-near-ou|oklahoma-landlord-guide|duplex-fourplex-management|moore|oklahoma-city|edmond|yukon|mustang|midwest-city|noble|tulsa|tulsa-metro|broken-arrow|bixby|jenks|owasso|sand-springs)\/?$/;
const SKIP = [OWNER_PAGES, /^\/manage/, /^\/rent-estimate/, /^\/associations/, /^\/invest/, /^\/platform/, /^\/home-value/, /^\/contact/, /^\/agent/, /^\/open-house/, /^\/tools/, /^\/privacy/];

export default function LeadNudge() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (SKIP.some((r) => r.test(path))) return;
    try {
      if (Date.now() - Number(localStorage.getItem(KEY) || 0) < WEEK) return;
    } catch {}
    if (leadSentRecently()) return;
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0 || window.scrollY / max < 0.5) return;
      // Don't cover an ask the visitor is already looking at.
      for (const id of ["buy-sell", "analysis", "proposal", "talk"]) {
        const el = document.getElementById(id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) return;
      }
      // Nor pop up while they're typing in a form.
      const focused = document.activeElement;
      if (focused && /^(INPUT|SELECT|TEXTAREA)$/.test(focused.tagName)) return;
      window.removeEventListener("scroll", onScroll);
      try {
        localStorage.setItem(KEY, String(Date.now()));
      } catch {}
      setOpen(true);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-label="What's your home worth?"
      className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-sm rounded-2xl border border-black/10 bg-white p-5 text-black shadow-xl sm:inset-x-auto sm:right-5 lg:bottom-5"
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close"
        className="absolute right-3 top-2 px-2 text-xl leading-none text-black/60 hover:text-black"
      >
        ×
      </button>
      <div className="pr-6 text-base font-semibold tracking-tight">Curious what your home is worth?</div>
      <p className="mt-1 text-sm text-black/65">Instant estimate from recent recorded sales. Free.</p>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const a = address.trim();
          window.location.href = a.length >= 5 ? `/home-value?address=${encodeURIComponent(a)}` : "/home-value";
        }}
      >
        <label htmlFor="nudge-addr" className="sr-only">Your home address</label>
        <AddressSuggest
          id="nudge-addr"
          value={address}
          onChange={setAddress}
          onPick={(line, parcel) => {
            window.location.href = `/home-value?address=${encodeURIComponent(line)}${parcel ? `&parcel=${encodeURIComponent(parcel)}` : ""}`;
          }}
          placeholder="Your address"
          className="w-full min-w-0 rounded-xl border border-black/15 px-3 py-2.5 text-sm outline-none focus:border-black/40"
        />
        <button type="submit" className="shrink-0 rounded-xl bg-black px-4 py-2.5 text-sm font-medium text-white">Check</button>
      </form>
      <a href="/buy-sell#buy" onClick={() => setOpen(false)} className="mt-3 inline-block text-sm font-medium text-black/70 underline underline-offset-4">
        Buying instead? Get new listings
      </a>
    </div>
  );
}
