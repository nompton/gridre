import Image from "next/image";
import Section from "@/components/Section";
import Card from "@/components/Card";
import GridWord from "@/components/GridWord";
import InvestorAsk from "@/components/InvestorAsk";
import { getBrokerage } from "@/lib/brokerage";

export const metadata = {
  alternates: { canonical: "https://thegridre.com/invest" },
  title: "Real Estate Investor Services — OKC Metro",
  description: "Acquisition support, cash flow underwriting, and portfolio strategy for Oklahoma City Metro investors. Deal analysis, market insight, and a seamless handoff into professional management. Call (405) 310-1221.",
  openGraph: {
    title: "Real Estate Investor Services — OKC Metro | GRID Real Estate",
    description: "OKC Metro real estate investment services built for investors. Acquisition support, market analysis, and seamless handoff into professional property management.",
    url: "https://thegridre.com/invest",
  },
};

const investorServices = [
  { title: "Acquisition Support", body: "From identifying opportunities to closing, we walk through every deal with an investor's lens. Neighborhoods, rent potential, condition, and exit strategy all factored in." },
  { title: "Cash Flow & Underwriting", body: "We run real numbers on every deal. Rent comps, expense assumptions, cap rate, and cash-on-cash return. No optimistic projections designed to close a transaction." },
  { title: "Market Analysis", body: "OKC Metro insight on rental demand, neighborhood trajectory, zoning shifts, and where value is moving. Local knowledge that doesn't come from Zillow." },
  { title: "Portfolio Strategy", body: "Whether you're building from scratch or optimizing what you own, we help you think through allocation, leverage, and long-term positioning." },
  { title: "Management Integration", body: "Acquisitions handed directly into professional management. No gap, no transition friction. Buy it and hand it off in one conversation." },
  { title: "Disposition & Selling", body: "When it's time to sell, we bring the full GRID marketing stack. Professional photography, Matterport, and investor-to-investor positioning." },
];

// Answers stick to what the page already says GRID does.
const faqs = [
  {
    q: "Do you work with out-of-state investors?",
    a: "Yes. GRID can tour and evaluate properties for you, run the numbers, handle the purchase, and then manage the property once you own it, with documents signed online and monthly statements in your owner portal.",
  },
  {
    q: "What goes into the numbers on a rental property?",
    a: "Purchase price against recent recorded sales nearby, expected rent, property taxes, insurance and any HOA dues, reserves for maintenance and vacancy, and the cost of management. The goal is a clear cash-flow picture before you make an offer.",
  },
  {
    q: "Can GRID manage the property after I buy it?",
    a: "Yes. Acquisitions hand straight into GRID's property management: tenant placement, rent collection, maintenance coordination, and monthly owner reporting.",
  },
  {
    q: "Where in Oklahoma do you work with investors?",
    a: "Across the Oklahoma City metro (including Norman, Moore, Edmond, Yukon, Mustang, Noble and Midwest City) and the Tulsa metro.",
  },
  {
    q: "Can you help me sell a rental property?",
    a: "Yes. GRID lists investment properties with professional photography and a Matterport 3D tour, and positions them for both investor and owner-occupant buyers.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default async function InvestPage() {
  const b = await getBrokerage();
  return (
    <div>
      {/* HERO */}
      <section className="relative border-b border-black/10">
        <div className="relative h-[420px] w-full">
          <Image src="/images/campus_corner.webp" alt="Norman real estate investment" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-transparent" />
        </div>
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="max-w-2xl text-white">
              <div className="text-sm font-medium text-white/80">Investor Services</div>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
                invest with an owner's mindset
              </h1>
              <p className="mt-5 text-sm leading-7 text-white/90">
                <GridWord /> is built for investors. We understand returns, tenant demand, long-term value, and the OKC Metro neighborhoods shaping the next decade.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#talk" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90">talk investing</a>
                <a href="/manage" className="rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20">property management</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE GRID EDGE */}
      <Section title="The GRID edge" kicker="Why it matters who you work with">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div className="space-y-4">
            <p className="text-sm leading-7 text-black/75">
              Most real estate agents help investors as a secondary service. For <GridWord />, investors are the primary client. Our entire practice, management, marketing, compliance, and brokerage, is built around investors.
            </p>
            <p className="text-sm leading-7 text-black/75">
              That means when we evaluate a deal with you, we're thinking about what happens after closing. Tenant quality, maintenance demands, rent trajectory, and what the exit looks like in five years. Not just whether the transaction closes.
            </p>
            <p className="text-sm leading-7 text-black/75">
              Our compliance background adds a layer of protection most investors never think about until something goes wrong. Trust accounts, documentation, lease enforceability, and regulatory exposure. We know what to watch for.
            </p>

            {/* Interior photo */}
            <div className="relative h-[260px] overflow-hidden rounded-2xl border border-black/10">
              <Image src="/images/unit_loft_interior.webp" alt="Investment property interior" fill className="object-cover" />
            </div>
          </div>

          <div className="grid gap-4">
            <Card title="real operating experience">
              <GridWord /> brings years of hands-on operating experience. When we talk about returns, maintenance costs, and tenant behavior, it's from real experience, not theory.
            </Card>
            <Card title="acquisition to management in one step">
              Buy with <GridWord /> and your property moves directly into professional management. No transition period, no second onboarding, no gap in oversight.
            </Card>
            <Card title="regulatory fluency">
              Deep compliance experience means we flag issues before they become problems. Lease language, disclosure requirements, trust account practices, and landlord-tenant law in Oklahoma.
            </Card>
          </div>
        </div>
      </Section>

      {/* SERVICES GRID */}
      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <div className="text-sm font-medium text-black/60">Investor services</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">From acquisition to exit.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {investorServices.map((s) => (
              <div key={s.title} className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
                <div className="text-sm font-semibold tracking-tight">{s.title}</div>
                <p className="mt-2 text-sm leading-6 text-black/70">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY OKC METRO */}
      <Section title="Why the OKC Metro" kicker="The market">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div className="space-y-4">
            <p className="text-sm leading-7 text-black/75">
              The Oklahoma City Metro is one of the most stable rental markets in the country — low cost of entry, strong rental demand, and consistent cash flow without the volatility of coastal markets. University anchors, major employers, and steady population growth across the metro make it a long-term owner's market.
            </p>
            <p className="text-sm leading-7 text-black/75">
              <GridWord /> is deeply embedded in how the OKC Metro is growing — through active involvement in planning, local development projects, and a network of operators and community stakeholders. We see opportunities before they're widely known.
            </p>
            <div className="grid gap-3 sm:grid-cols-3 pt-2">
              {[
                { stat: "Low entry costs", note: "Strong cash flow relative to purchase price" },
                { stat: "Stable demand", note: "Consistent rental demand across price points" },
                { stat: "Metro growth", note: "Population and job growth across all submarkets" },
              ].map((item) => (
                <div key={item.stat} className="rounded-2xl border border-black/10 bg-white p-4">
                  <div className="text-sm font-semibold tracking-tight">{item.stat}</div>
                  <div className="mt-1 text-xs text-black/60 leading-5">{item.note}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href="#talk" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90">talk about investing in OKC</a>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="relative h-[200px] overflow-hidden rounded-2xl border border-black/10">
              <Image src="/images/logan_street_view.webp" alt="OKC Metro street view" fill className="object-cover" />
            </div>
            <div className="relative h-[200px] overflow-hidden rounded-2xl border border-black/10">
              <Image src="/images/logan_building_sky.webp" alt="OKC Metro building" fill className="object-cover" />
            </div>
          </div>
        </div>
      </Section>

      {/* TOOLS + NORMAN CONDOS CALLOUT */}
      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-6">
            <div className="text-sm font-medium text-black/60">Investor resources</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Tools built for Oklahoma investors.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <a href="/tools" className="group rounded-2xl border border-black/10 bg-white p-6 hover:border-black/25 transition-colors">
              <div className="text-2xl mb-3">📊</div>
              <div className="text-sm font-semibold tracking-tight">Real Estate Calculators</div>
              <p className="mt-2 text-sm leading-6 text-black/65">
                Rental proforma, rehab underwriter, mortgage scenarios, and closing cost estimates. Run the numbers on any Oklahoma deal — no sign-up required.
              </p>
              <div className="mt-4 text-sm font-medium text-black group-hover:underline underline-offset-4">open calculators →</div>
            </a>
            <a href="https://www.normanokcondos.com" target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-black/10 bg-white p-6 hover:border-black/25 transition-colors">
              <div className="text-2xl mb-3">🏙️</div>
              <div className="text-sm font-semibold tracking-tight">NormanOKCondos.com</div>
              <p className="mt-2 text-sm leading-6 text-black/65">
                GRID&apos;s dedicated Norman condo directory — every major complex, with unit layouts, market comps, HOA data, and floorplans. Built for buyers and investors researching the Norman condo market.
              </p>
              <div className="mt-4 text-sm font-medium text-black group-hover:underline underline-offset-4">explore the directory →</div>
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <div className="text-sm font-medium text-black/60">Common questions</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Investor FAQ</h2>
          </div>
          <div className="divide-y divide-black/10">
            {faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold tracking-tight marker:content-none">
                  {item.q}
                  <span className="shrink-0 text-black/40 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-black/70">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </section>

      <section id="talk" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-black/10 bg-black p-4 text-white sm:p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-sm font-medium text-white/75">Investing in Oklahoma?</div>
                <div className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Let&apos;s talk about your goals.</div>
                <div className="mt-3 max-w-md text-sm leading-7 text-white/80">
                  Whether you&apos;re evaluating your first rental or expanding a portfolio, tell us what you&apos;re after and we&apos;ll follow up within one business day with a real conversation about the numbers, the market, and the right move.
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={`tel:${b.phoneDigits}`} className="rounded-full border border-white/35 px-5 py-3 text-sm font-medium text-white hover:border-white/60">call {b.phone}</a>
                  <a href="/manage" className="rounded-full border border-white/35 px-5 py-3 text-sm font-medium text-white hover:border-white/60">property management</a>
                </div>
              </div>
              <div className="rounded-2xl bg-white p-4 text-black sm:p-6">
                <InvestorAsk phone={b.phone} phoneDigits={b.phoneDigits} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
