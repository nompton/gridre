"use client";

import { usePathname } from "next/navigation";

// Phone-only sticky bottom bar: Call / Text / the page's main ask. Numbers come
// from Atlas (lib/brokerage.ts via the layout). Hidden at lg and up, and on the
// internal tool pages.
const HIDE = [/^\/agent/, /^\/open-house/, /^\/tools/];

export default function MobileActionBar({ phone, phoneDigits }: { phone: string; phoneDigits: string }) {
  const path = usePathname() || "/";
  if (HIDE.some((r) => r.test(path))) return null;
  // The main button opens the page's own form: rental owners get the rental
  // analysis (on /manage and every city management page), boards the proposal
  // form, investors theirs; everyone else the home value check.
  const CITY = /^\/(norman|norman-near-ou|oklahoma-landlord-guide|duplex-fourplex-management|moore|oklahoma-city|edmond|yukon|mustang|midwest-city|noble|tulsa|tulsa-metro|broken-arrow|bixby|jenks|owasso|sand-springs)\/?$/;
  const primary = /^\/manage\/?$/.test(path) || CITY.test(path)
    ? { href: "#analysis", label: "Rental analysis" }
    : /^\/rent-estimate\/?$/.test(path)
      ? { href: "#top", label: "Rent estimate" }
    : /^\/associations\/?$/.test(path)
      ? { href: "#proposal", label: "Get a proposal" }
      : /^\/invest\/?$/.test(path)
        ? { href: "#talk", label: "Talk investing" }
        : /^\/platform\/associations/.test(path)
          ? { href: "/associations#proposal", label: "Get a proposal" }
        : /^\/platform/.test(path)
          ? { href: "/manage#analysis", label: "Get a proposal" }
          : path.startsWith("/home-value")
            ? { href: "#buy", label: "Get listings" }
            : { href: "/home-value", label: "Home value" };
  const btn = "flex flex-1 items-center justify-center rounded-xl px-2 py-3 text-sm font-semibold";
  return (
    <>
      <div aria-hidden="true" className="h-16 lg:hidden" />
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-white/95 px-3 pt-2 backdrop-blur lg:hidden"
        style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom))" }}
      >
        <div className="mx-auto flex max-w-md gap-2">
          <a href={`tel:${phoneDigits}`} className={`${btn} border border-black/15 text-black`} aria-label={`Call ${phone}`}>Call</a>
          <a href={`sms:+1${phoneDigits}`} className={`${btn} border border-black/15 text-black`} aria-label={`Text ${phone}`}>Text</a>
          <a href={primary.href} className={`${btn} flex-[1.6] bg-black text-white`}>{primary.label}</a>
        </div>
      </nav>
    </>
  );
}
