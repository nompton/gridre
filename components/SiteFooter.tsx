import { getBrokerage } from "@/lib/brokerage";

// Name, office address, phone and OREC license come from Atlas at build time.
export default async function SiteFooter() {
  const b = await getBrokerage();
  return (
    <footer className="border-t border-black/10 py-10 text-sm text-black/60">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 grid gap-8 md:grid-cols-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">{b.name}</div>
            <address className="not-italic space-y-1 text-sm text-black/60">
              <div>{b.street}</div>
              <div>{b.city}, {b.state} {b.zip}</div>
              <div className="mt-2">
                <a href={`tel:${b.phoneDigits}`} className="hover:text-black transition">{b.phone}</a>
                <span className="mx-2 text-black/30">·</span>
                <a href={`sms:${b.phoneE164}`} className="hover:text-black transition">Text us</a>
              </div>
              {b.orecLicense && <div className="text-xs text-black/60">OREC license #{b.orecLicense}</div>}
            </address>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">Services</div>
            <div className="space-y-1.5">
              <div><a href="/manage" className="hover:text-black transition">Property Management</a></div>
              <div><a href="/rent-estimate" className="hover:text-black transition">Rent Estimate</a></div>
              <div><a href="/oklahoma-landlord-guide" className="hover:text-black transition">Oklahoma Landlord Guide</a></div>
              <div><a href="/associations" className="hover:text-black transition">Association Management</a></div>
              <div><a href="/invest" className="hover:text-black transition">Investor Services</a></div>
              <div><a href="/buy-sell" className="hover:text-black transition">Buy &amp; Sell</a></div>
              <div><a href="/home-value" className="hover:text-black transition">Home Valuation</a></div>
              <div><a href="/platform" className="hover:text-black transition">Platform</a></div>
              <div><a href="https://rentokc.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition">Homes for Rent ↗</a></div>
              <div><a href="https://normancommercial.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition">Commercial Listings ↗</a></div>
            </div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">OKC Metro</div>
            <div className="space-y-1.5 mb-5">
              <div><a href="/norman" className="hover:text-black transition">Norman</a></div>
              <div><a href="/oklahoma-city" className="hover:text-black transition">Oklahoma City</a></div>
              <div><a href="/edmond" className="hover:text-black transition">Edmond</a></div>
              <div><a href="/yukon" className="hover:text-black transition">Yukon</a></div>
              <div><a href="/moore" className="hover:text-black transition">Moore</a></div>
              <div><a href="/mustang" className="hover:text-black transition">Mustang</a></div>
              <div><a href="/noble" className="hover:text-black transition">Noble</a></div>
              <div><a href="/midwest-city" className="hover:text-black transition">Midwest City</a></div>
            </div>
            <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">Tulsa Metro</div>
            <div className="space-y-1.5">
              <div><a href="/tulsa" className="hover:text-black transition">Tulsa</a></div>
              <div><a href="/bixby" className="hover:text-black transition">Bixby</a></div>
              <div><a href="/broken-arrow" className="hover:text-black transition">Broken Arrow</a></div>
              <div><a href="/jenks" className="hover:text-black transition">Jenks</a></div>
              <div><a href="/owasso" className="hover:text-black transition">Owasso</a></div>
              <div><a href="/sand-springs" className="hover:text-black transition">Sand Springs</a></div>
            </div>
          </div>
        </div>
        <div className="border-t border-black/10 pt-6 space-y-1.5">
          <div>© {new Date().getFullYear()} {b.name} — Oklahoma</div>
          <div><a href="/privacy" className="hover:text-black transition">privacy policy</a></div>
        </div>
      </div>
    </footer>
  );
}