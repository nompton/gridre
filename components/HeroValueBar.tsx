"use client";

import { useState } from "react";
import { AddressSuggest } from "@/components/AddressSuggest";

// Hero address bar: hands the address to /home-value, which runs the instant
// estimate on arrival and then asks for contact details.
export default function HeroValueBar() {
  const [address, setAddress] = useState("");
  return (
    <form
      className="flex w-full max-w-xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-lg sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        const a = address.trim();
        window.location.href = a.length >= 5 ? `/home-value?address=${encodeURIComponent(a)}` : "/home-value";
      }}
    >
      <label htmlFor="hero-addr" className="sr-only">Your home address</label>
      <AddressSuggest
        id="hero-addr"
        value={address}
        onChange={setAddress}
        onPick={(line, parcel) => {
          window.location.href = `/home-value?address=${encodeURIComponent(line)}${parcel ? `&parcel=${encodeURIComponent(parcel)}` : ""}`;
        }}
        placeholder="Your home address"
        className="w-full min-w-0 rounded-xl px-4 py-3 text-sm text-black outline-none"
      />
      <button type="submit" className="shrink-0 rounded-xl bg-black px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
        what&apos;s it worth?
      </button>
    </form>
  );
}
