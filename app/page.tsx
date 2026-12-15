import Image from "next/image";
import Section from "@/components/Section";
import Card from "@/components/Card";
import GridWord from "@/components/GridWord";
import MarketSnapshot from "@/components/MarketSnapshot";
import HeroValueBar from "@/components/HeroValueBar";
import BuySellAsks from "@/components/BuySellAsks";
import OwnerAnalysis from "@/components/OwnerAnalysis";
import { getBrokerage, type Brokerage } from "@/lib/brokerage";

export const metadata = {
  alternates: { canonical: "https://thegridre.com" },
  title: "Oklahoma Property Management — OKC & Tulsa Metro",
  description: "Buy, sell, and manage real estate in the OKC and Tulsa metros. Instant home value estimates, new-listing alerts, and property management. (405) 310-1221.",
  openGraph: {
    title: "Oklahoma Property Management — OKC & Tulsa Metro | GRID Real Estate",
    description: "Property management across the Oklahoma City and Tulsa Metro areas. Professional photography, Matterport 3D, social media marketing, and full-service leasing.",
    url: "https://thegridre.com",
  },
};

// Name, phone and office address come from Atlas at build time (lib/brokerage.ts).
const localBusinessSchema = (b: Brokerage) => ({
  "@context": "https://schema.org",
  "@type": ["RealEstateAgent", "LocalBusiness"],
  "@id": "https://thegridre.com/#business",
  name: "GRID Real Estate",
  legalName: b.name,
  description: "Property management, HOA and association management, and investor real estate services across the Oklahoma City and Tulsa Metro areas.",
  url: "https://thegridre.com",
  logo: "https://thegridre.com/brand/grid_logo.png",
  image: "https://thegridre.com/brand/grid_logo.png",
  priceRange: "$$",
  telephone: b.phoneE164,
  email: b.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: b.street,
    addressLocality: b.city,
    addressRegion: b.state,
    postalCode: b.zip,
    addressCountry: "US",
  },
  // The Moore office (1263 S Eastern Ave), per the U.S. Census geocoder.
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.3282,
    longitude: -97.4769,
  },
  areaServed: [
    { "@type": "City", name: "Norman", containedIn: "Oklahoma" },
    { "@type": "City", name: "Noble", containedIn: "Oklahoma" },
    { "@type": "City", name: "Oklahoma City", containedIn: "Oklahoma" },
    { "@type": "City", name: "Edmond", containedIn: "Oklahoma" },
    { "@type": "City", name: "Yukon", containedIn: "Oklahoma" },
    { "@type": "City", name: "Moore", containedIn: "Oklahoma" },
    { "@type": "City", name: "Mustang", containedIn: "Oklahoma" },
    { "@type": "City", name: "Midwest City", containedIn: "Oklahoma" },
    { "@type": "City", name: "Tulsa", containedIn: "Oklahoma" },
    { "@type": "City", name: "Bixby", containedIn: "Oklahoma" },
    { "@type": "City", name: "Broken Arrow", containedIn: "Oklahoma" },
    { "@type": "City", name: "Jenks", containedIn: "Oklahoma" },
    { "@type": "City", name: "Owasso", containedIn: "Oklahoma" },
    { "@type": "City", name: "Sand Springs", containedIn: "Oklahoma" },
  ],
  sameAs: [
    "https://hoaadvisorsok.com",
    "https://rentokc.com",
    "https://rentnormanok.com",
    "https://oldsilkstocking.com",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Real Estate Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Property Management", url: "https://thegridre.com/manage" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Free Rent Estimate", url: "https://thegridre.com/rent-estimate" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "HOA and Association Management", url: "https://thegridre.com/associations" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Investor Services", url: "https://thegridre.com/invest" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Buy & Sell Real Estate", url: "https://thegridre.com/buy-sell" } },
    ],
  },
});

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://thegridre.com/#website",
  name: "GRID Real Estate",
  url: "https://thegridre.com",
  inLanguage: "en-US",
  publisher: { "@id": "https://thegridre.com/#business" },
};

export default async function HomePage() {
  const brokerage = await getBrokerage();
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema(brokerage)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      {/* Hero grows to fit content on mobile (min-h, not fixed h) so the wordmark
          never hugs the nav and the buttons never spill past the hero edge. */}
      <section className="relative flex min-h-[560px] items-center overflow-hidden">
        <div className="absolute inset-0">
          {/* Plain img + srcSet: the site is a static export (images unoptimized), so
              next/image would send phones the full 1600px file. */}
          <img
            src="/images/east-village.webp"
            srcSet="/images/east-village-800.webp 800w, /images/east-village-1200.webp 1200w, /images/east-village.webp 1600w"
            sizes="100vw"
            fetchPriority="high"
            decoding="async"
            alt="GRID Real Estate — property and HOA management in Norman, Oklahoma"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-4 py-14 md:py-16">
          <div className="max-w-2xl text-white">
            <div className="mb-5">
              <Image src="/brand/grid_logo_white.png" alt="GRID Real Estate" width={240} height={70} priority className="h-auto w-44 drop-shadow-lg sm:w-60" />
            </div>
            <h1 className="text-3xl font-semibold tracking-tight drop-shadow-md sm:text-4xl md:text-5xl">Buy, sell, and manage Oklahoma real estate — OKC and Tulsa Metro</h1>
            <p className="mt-5 max-w-xl text-white/90 text-sm leading-7 drop-shadow-sm">
              See what your home could sell for today, get new listings as they hit the market, or hand <GridWord /> your rentals and associations to manage.
            </p>
            <div className="mt-7">
              <HeroValueBar />
              {/* py-2 on each link: phone-sized tap targets (~36px) without changing the look */}
              <div className="mt-1 flex flex-wrap gap-x-5 text-sm font-medium text-white">
                <a href="#buy" className="py-2 underline underline-offset-4 hover:text-white/80">buying? get new listings →</a>
                <a href="#analysis" className="py-2 underline underline-offset-4 hover:text-white/80">own a rental? free rental analysis →</a>
                <a href="/associations" className="py-2 underline underline-offset-4 hover:text-white/80">associations</a>
                <a href="/invest" className="py-2 underline underline-offset-4 hover:text-white/80">investors</a>
                <a href="https://rentokc.com" className="py-2 underline underline-offset-4 hover:text-white/80">homes for rent</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-black/10 bg-black/[0.02] py-10">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 md:grid-cols-4">
          <div>
            <div className="text-sm font-semibold">management-first</div>
            <div className="mt-1 text-sm text-black/70">Property and association management is the core of what we do, not a side service.</div>
          </div>
          <div>
            <div className="text-sm font-semibold">regulatory fluency</div>
            <div className="mt-1 text-sm text-black/70">Deep compliance background means trust accounts, documentation, and risk management handled correctly.</div>
          </div>
          <div>
            <div className="text-sm font-semibold">owners and operators</div>
            <div className="mt-1 text-sm text-black/70">We've seen the good, bad, and ugly in the property management business. We know what good management actually looks like.</div>
          </div>
          <div>
            <div className="text-sm font-semibold">tenant-first approach</div>
            <div className="mt-1 text-sm text-black/70">Well-maintained properties and clear communication keep residents renewing. That's good for everyone.</div>
          </div>
        </div>
      </section>
      <BuySellAsks
        kicker="Buying or selling"
        title="What's your home worth? What's for sale?"
        blurb="Get an instant estimate for your home from recent recorded sales, or new listings across the OKC and Tulsa metros as they hit the market. A GRID agent follows up within one business day."
      />
      {/* Rental owners are GRID's core client: their ask sits right after the
          buyer/seller asks, not behind a link. */}
      <OwnerAnalysis city="Oklahoma" />

      {/* INVESTOR FLOW SECTION */}
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-10">
            <div className="text-sm font-medium text-black/60">For investors</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">One company. The full investment cycle.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-black/70">
              Most brokerages help you buy or sell. <GridWord /> stays with you through the whole thing — finding the deal, running the numbers, managing the asset, and selling when it's time.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <a href="/invest" className="group rounded-2xl border border-black/10 bg-white p-6 shadow-sm hover:border-black/25 transition-colors">
              <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">01 — Find</div>
              <div className="text-sm font-semibold tracking-tight">Investor Services</div>
              <p className="mt-2 text-sm leading-6 text-black/70">Acquisition support, cash flow underwriting, market analysis, and portfolio strategy. We run real numbers on every deal.</p>
              <div className="mt-4 text-sm font-medium text-black group-hover:underline underline-offset-4">learn more →</div>
            </a>
            <a href="/manage" className="group rounded-2xl border border-black/10 bg-white p-6 shadow-sm hover:border-black/25 transition-colors">
              <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">02 — Manage</div>
              <div className="text-sm font-semibold tracking-tight">Property Management</div>
              <p className="mt-2 text-sm leading-6 text-black/70">Professional marketing, tenant placement, rent collection, maintenance, and clean monthly reporting. Acquisitions handed directly into management.</p>
              <div className="mt-4 text-sm font-medium text-black group-hover:underline underline-offset-4">learn more →</div>
            </a>
            <a href="/buy-sell" className="group rounded-2xl border border-black/10 bg-white p-6 shadow-sm hover:border-black/25 transition-colors">
              <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">03 — Exit</div>
              <div className="text-sm font-semibold tracking-tight">Buy &amp; Sell</div>
              <p className="mt-2 text-sm leading-6 text-black/70">When it's time to sell, we bring professional photography, Matterport 3D, and investor-to-investor positioning to maximize your return.</p>
              <div className="mt-4 text-sm font-medium text-black group-hover:underline underline-offset-4">learn more →</div>
            </a>
          </div>
          <div className="mt-4 rounded-2xl border border-black/10 bg-black/[0.02] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold tracking-tight">Also managing HOAs and associations</div>
                <p className="mt-1 text-sm text-black/65">Financial oversight, covenant enforcement, vendor coordination, and board support for Norman communities.</p>
              </div>
              <a href="/associations" className="shrink-0 rounded-full border border-black/15 px-4 py-2 text-sm hover:border-black/30 transition-colors">association management →</a>
            </div>
          </div>
        </div>
      </section>
      {/* PLATFORM / ATLAS TEASER */}
      <section className="border-y border-black/10 bg-black py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-white" /> Proprietary technology
              </div>
              <h2 className="mt-5 text-2xl font-semibold tracking-tight md:text-3xl">Management you can see into.</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/80">
                <span className="font-semibold text-white">Atlas</span> is <GridWord />&apos;s own brokerage software — the proprietary platform we built in-house. Verified trust accounting, per-tenant ledgers, and owner statements you can open on any device, any time.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="/platform" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90">explore the platform</a>
                <a href="https://portal.thegridre.com" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/15">owner login</a>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ["Verified", "trust accounting & reconciliation"],
                ["24/7", "statements on any device"],
                ["Per-tenant", "ledgers and full rental P&L"],
                ["Built-in", "OREC compliance on every file"],
              ].map(([stat, note]) => (
                <div key={note} className="rounded-2xl border border-white/15 bg-white/[0.03] p-5">
                  <div className="text-xl font-semibold tracking-tight">{stat}</div>
                  <div className="mt-1 text-xs leading-5 text-white/60">{note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="text-sm font-medium text-black/60">About GRID</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Built for Oklahoma. OKC and Tulsa Metro.</h2>
              <p className="mt-5 text-sm leading-7 text-black/75">
                <GridWord /> is a licensed Oklahoma brokerage focused on property management. Our background spans brokerage compliance, disciplined trust accounting, and years of hands-on property management across the OKC and Tulsa markets.
              </p>
              <p className="mt-4 text-sm leading-7 text-black/75">
                We manage every property with real discipline — and market them to a higher standard. Professional photography, Matterport 3D, drone, and social media campaigns are standard on every listing.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="/about" className="rounded-full border border-black/15 px-4 py-2 text-sm hover:border-black/30">about GRID</a>
                <a href="/contact" className="rounded-full bg-black px-4 py-2 text-sm text-white hover:opacity-90">get in touch</a>
              </div>
            </div>
            <div className="relative h-[360px] overflow-hidden rounded-3xl border border-black/10">
              <Image src="/images/front_porch_entry.webp" alt="Norman property" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>
      <Section title="OKC metro market snapshot" kicker="Live market data">
        <MarketSnapshot
          title="Oklahoma City metro — recorded home sales"
          blurb="Real recorded sales pooled across the OKC metro (Cleveland, Oklahoma & Canadian counties), straight from the Atlas market-data feed — the same data engine behind our management and investor work."
        />
      </Section>

      <section className="border-y border-black/10 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <div className="text-sm font-medium text-black/60">Service area</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Property management across Oklahoma.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-black/70">
              <GridWord /> manages rental properties across the OKC and Tulsa metros. Our office is in Moore, with deep coverage across both major metro areas.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">OKC Metro</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: "/norman", label: "Norman" },
                  { href: "/oklahoma-city", label: "Oklahoma City" },
                  { href: "/edmond", label: "Edmond" },
                  { href: "/yukon", label: "Yukon" },
                  { href: "/moore", label: "Moore" },
                  { href: "/mustang", label: "Mustang" },
                  { href: "/noble", label: "Noble" },
                  { href: "/midwest-city", label: "Midwest City" },
                ].map((city) => (
                  <a key={city.href} href={city.href} className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm hover:border-black/25 transition-colors">
                    {city.label} <span className="text-black/30 text-xs ml-1">→</span>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3"><a href="/tulsa-metro" className="hover:text-black hover:underline underline-offset-4">Tulsa Metro</a></div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { href: "/tulsa", label: "Tulsa" },
                  { href: "/bixby", label: "Bixby" },
                  { href: "/broken-arrow", label: "Broken Arrow" },
                  { href: "/jenks", label: "Jenks" },
                  { href: "/owasso", label: "Owasso" },
                  { href: "/sand-springs", label: "Sand Springs" },
                ].map((city) => (
                  <a key={city.href} href={city.href} className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm hover:border-black/25 transition-colors">
                    {city.label} <span className="text-black/30 text-xs ml-1">→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-black/10 bg-black p-10 text-white md:p-12">
            <div className="text-sm font-medium text-white/75">Ready to work together?</div>
            <div className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Management, investments, or associations. Let's talk.</div>
            <div className="mt-3 max-w-xl text-sm leading-7 text-white/80">
              Whether you own one rental or a growing portfolio, manage an HOA, or want to invest anywhere in the OKC or Tulsa Metro, <GridWord /> is built for you.
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/contact" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90">contact <GridWord /></a>
              <a href="/home-value" className="rounded-full border border-white/35 px-5 py-3 text-sm font-medium text-white hover:border-white/60">what&apos;s my home worth?</a>
              <a href="tel:4053101221" className="rounded-full border border-white/35 px-5 py-3 text-sm font-medium text-white hover:border-white/60">call (405) 310-1221</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
