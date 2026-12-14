"use client";

import { useEffect } from "react";
import { rememberSource } from "@/lib/lead";

// Notes where this visitor found the site (a tagged link or the referring
// site) on the page they land on, so a lead they send later can say so.
export default function SourceMemo() {
  useEffect(() => {
    rememberSource();
  }, []);
  return null;
}
