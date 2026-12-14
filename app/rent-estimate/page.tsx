import Section from "@/components/Section";
import CityFaq from "@/components/CityFaq";
import RentEstimateTool from "@/components/RentEstimateTool";
import { getBrokerage } from "@/lib/brokerage";
import { CITY_ZIPS, SAFMR, SAFMR_YEAR, usd } from "@/lib/safmr";

export const metadata = {
  title: "What Will My House Rent For? Free OKC-Area Rent Estimate",
  description:
    "Check HUD's 2026 rent benchmark for your ZIP and bedroom count, then get a free rent estimate for your home from a GRID property manager within one business day.",
  alternates: { canonical: "https://thegridre.com/rent-estimate" },
  openGraph: {
    title: "What will my house rent for? | GRID Real Estate",
    description: "Free rent estimate for homes in Oklahoma City, Norman, Moore, Edmond, Yukon and the OKC metro.",
    url: "https://thegridre.com/rent-estimate",
  },
};

const faqs = [
  {
    q: "How do you estimate what my house will rent for?",
    a: "A GRID manager looks at the home itself (bedrooms, baths, square feet, condition, garage and yard) and at what similar homes nearby have actually leased for recently, then sends a monthly rent we would list it at and why. The HUD figure on this page is a public starting point, not the estimate for your home.",
  },
  {
    q: "What is a HUD Fair Market Rent?",
    a: `HUD sets a Fair Market Rent each year for housing vouchers. In the Oklahoma City metro it is set by ZIP code (a Small Area Fair Market Rent) and by bedroom count. It covers rent plus utilities for a typical modest home, so a renovated or larger home often leases above it. The figures here are HUD's FY ${SAFMR_YEAR} numbers.`,
  },
  {
    q: "Does the rent estimate cost anything?",
    a: "No. The estimate is free and there is no obligation to have GRID manage the home.",
  },
  {
    q: "Which areas do you give rent estimates for?",
    a: "Oklahoma City and the surrounding metro: Norman, Moore, Edmond, Yukon, Mustang, Midwest City, Noble and nearby towns, plus the Tulsa metro. The instant HUD benchmark covers ZIP codes in the Oklahoma City HUD metro area.",
  },
  {
    q: "My home is rented already, or managed by another company. Can I still ask?",
    a: "Yes. Many owners ask before a lease renewal or before switching managers. If you switch, your tenants can stay in place; we take over the lease, the deposit held in trust and the tenant contact details.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// A small city-by-city table: the middle ZIP figure for a 3-bedroom in each city.
function threeBedSummary() {
  return Object.entries(CITY_ZIPS).map(([city, zips]) => {
    const vals = zips.map((z) => SAFMR[z]?.[3]).filter((v): v is number => !!v).sort((a, b) => a - b);
    return { city, low: vals[0], high: vals[vals.length - 1] };
  });
}

const CITY_LINKS: Record<string, string> = {
  Norman: "/norman",
  Moore: "/moore",
  Edmond: "/edmond",
  Yukon: "/yukon",
  Mustang: "/mustang",
  "Midwest City": "/midwest-city",
  Noble: "/noble",
  "Oklahoma City": "/oklahoma-city",
};

export default async function RentEstimatePage() {
  const b = await getBrokerage();
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Rental property rent estimate",
    name: "Free rent estimate",
    provider: { "@type": "RealEstateAgent", "@id": "https://thegridre.com/#business", name: b.name, url: "https://thegridre.com", telephone: b.phoneE164 },
    areaServed: Object.keys(CITY_ZIPS).map((c) => ({ "@type": "City", name: c, containedInPlace: { "@type": "State", name: "Oklahoma" } })),
    url: "https://thegridre.com/rent-estimate",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
  const rows = threeBedSummary();
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section id="top" className="scroll-mt-24 border-b border-black/10 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-start">
          <div>
            <div className="text-sm font-medium text-black/60">For rental owners</div>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight md:text-5xl">What will my house rent for?</h1>
            <p className="mt-5 text-sm leading-7 text-black/70">
              Enter the ZIP code and bedrooms to see HUD&apos;s {SAFMR_YEAR} rent benchmark right away. Then tell us the address
              and a GRID property manager sends a rent estimate for your home, based on the home and on recent leases nearby,
              within one business day. Free, no obligation.
            </p>
            <p className="mt-4 text-sm leading-7 text-black/70">
              Prefer to talk? Call or text{" "}
              <a href={`tel:${b.phoneDigits}`} className="font-semibold text-black underline underline-offset-4">{b.phone}</a>.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-4 shadow-sm sm:p-6">
            <RentEstimateTool phone={b.phone} phoneDigits={b.phoneDigits} />
          </div>
        </div>
      </section>

      <Section title={`3-bedroom rent benchmarks across the OKC metro (HUD ${SAFMR_YEAR})`} kicker="By city">
        <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead className="bg-black/[0.03] text-black/70">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">City</th>
                <th scope="col" className="px-4 py-3 font-medium">3-bedroom, by ZIP</th>
                <th scope="col" className="px-4 py-3 font-medium">Property management</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.city} className="border-t border-black/5">
                  <th scope="row" className="px-4 py-3 font-medium">{r.city}</th>
                  <td className="px-4 py-3">{r.low === r.high ? `${usd(r.low)}/mo` : `${usd(r.low)} – ${usd(r.high)}/mo`}</td>
                  <td className="px-4 py-3">
                    <a href={CITY_LINKS[r.city]} className="underline underline-offset-4">{r.city} property management</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs leading-5 text-black/60">
          HUD FY {SAFMR_YEAR} Small Area Fair Market Rents for the main residential ZIP codes in each city; rent plus utilities
          for a typical modest home. Each city page lists its ZIPs by bedroom count.
        </p>
      </Section>

      <CityFaq title="Rent estimate questions" schema={faqSchema} />

      <Section title="Then, if you want, we lease and manage it" kicker="What happens next">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Priced from real leases", "We set the rent from homes like yours that leased nearby, not from a listing-site guess."],
            ["Marketed properly", "Professional photos, a 3D walkthrough and syndication to the big rental sites, so the home is seen."],
            ["Managed with clean books", "Rent collected and paid out to you, every expense and statement in your owner portal."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-black/10 bg-white p-5">
              <div className="text-sm font-semibold tracking-tight">{t}</div>
              <p className="mt-2 text-sm leading-6 text-black/70">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <a href="/manage" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90">see how GRID manages rentals</a>
        </div>
      </Section>
    </div>
  );
}
