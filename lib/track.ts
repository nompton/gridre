// Conversion events for the Meta pixel + GA4 (installed in components/Analytics).
// Only the form type and hostname are sent: never name, email, phone or address.
export function trackLead(formType?: string): void {
  try {
    (window as any).gridTrackLead?.(formType || "contact");
  } catch {}
}

export function trackEstimate(): void {
  try {
    (window as any).gridTrackEstimate?.();
  } catch {}
}
