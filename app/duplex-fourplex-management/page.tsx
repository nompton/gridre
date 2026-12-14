import Section from "@/components/Section";
import CityFaq from "@/components/CityFaq";
import OwnerAnalysis from "@/components/OwnerAnalysis";
import { getBrokerage } from "@/lib/brokerage";
import { SAFMR, SAFMR_SOURCE, SAFMR_YEAR, usd } from "@/lib/safmr";

// Owners of duplexes, triplexes, fourplexes and small apartment buildings in
// Norman, Moore and south Oklahoma City. Search Console showed GRID already near
// the top for these questions (Dec 2026) with no page made for them. Copy is
// about the buildings and the work, never about who rents
// ([[fair-housing-site-copy]]). Unit handling matches Atlas: each unit has its
// own lease, deposit, ledger and listing ([[multiunit-listing-specs]]).
const URL = "https://thegridre.com/duplex-fourplex-management";

export const metadata = {
  title: "Duplex, Fourplex & Small Apartment Property Management — Norman, Moore & OKC",
  description:
    "Property management for duplexes, triplexes, fourplexes and small apartment buildings in Norman, Moore and south Oklahoma City. Each unit leased, collected and reported on its own. Free rental analysis.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Duplex, fourplex & small apartment management | GRID Real Estate",
    description: "Managing 2–20 unit rental buildings in Norman, Moore and south OKC.",
    url: URL,
  },
};

const AREAS: [string, string][] = [
  ["Norman, central", "73069"],
  ["Norman, east", "73071"],
  ["Norman, west", "73072"],
  ["Moore", "73160"],
  ["Moore, south / Oklahoma City", "73170"],
  ["South Oklahoma City", "73159"],
  ["South Oklahoma City", "73139"],
  ["Oklahoma City, southeast", "73135"],
  ["Midwest City", "73110"],
];

const faqs = [
  {
    q: "Do you manage duplexes and fourplexes, or only single-family homes?",
    a: "Both. GRID manages duplexes, triplexes, fourplexes and small apartment buildings in Norman, Moore, Oklahoma City and Midwest City, as well as single-family rentals.",
  },
  {
    q: "How is each unit handled?",
    a: "Each unit has its own lease, security deposit (held in trust), rent ledger and listing with that unit's bedrooms, bathrooms and square footage. Your monthly statement shows the building and every unit in it.",
  },
  {
    q: "What happens when one unit comes open?",
    a: "That unit is turned and listed on its own while the others keep paying. We walk it with dated photos at move-out, schedule cleaning and repairs, and list it with photos and a 3D walkthrough on the major rental sites.",
  },
  {
    q: "Who pays the utilities in a duplex or fourplex?",
    a: "You decide per unit and per utility. Each listing says who pays which utility, and each resident sees it in their portal, so separately metered and shared services are both clear before anyone applies.",
  },
  {
    q: "What do 2-bedroom units rent for around Norman and Moore?",
    a: `HUD's ${SAFMR_YEAR} Small Area Fair Market Rent for a 2-bedroom is ${usd(SAFMR["73069"][2])} in central Norman (73069), ${usd(SAFMR["73160"][2])} in Moore (73160) and ${usd(SAFMR["73159"][2])} in south Oklahoma City (73159). Ask for a free rental analysis for your building's numbers.`,
  },
  {
    q: "Can you take over a building with tenants in place?",
    a: "Yes. We take over each unit's lease, deposit and contact details, and tell the residents where to pay rent from then on. Nobody has to move.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://thegridre.com" },
    { "@type": "ListItem", position: 2, name: "Property Management", item: "https://thegridre.com/manage" },
    { "@type": "ListItem", position: 3, name: "Duplex & Fourplex Management", item: URL },
  ],
};

export default async function DuplexFourplexPage() {
  const b = await getBrokerage();
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Property Management",
    name: "Duplex, fourplex and small apartment building management",
    provider: { "@type": "RealEstateAgent", "@id": "https://thegridre.com/#business", name: "GRID Real Estate", url: "https://thegridre.com" },
    areaServed: ["Norman", "Moore", "Oklahoma City", "Midwest City"].map((name) => ({ "@type": "City", name, containedInPlace: { "@type": "State", name: "Oklahoma" } })),
    url: URL,
  };
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="border-b border-black/10 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            <div className="text-sm font-medium text-black/60">
              <a href="/manage" className="underline underline-offset-4">Property management</a> · small multifamily
            </div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Duplex, fourplex and small apartment management.</h1>
            <p className="mt-5 text-sm leading-7 text-black/70">
              Two to twenty units in{" "}
              <a href="/norman" className="underline underline-offset-4">Norman</a>,{" "}
              <a href="/moore" className="underline underline-offset-4">Moore</a> and south{" "}
              <a href="/oklahoma-city" className="underline underline-offset-4">Oklahoma City</a>. GRID leases, collects and reports on each unit on
              its own, turns one unit while the rest keep paying, and keeps the whole building&apos;s books in your owner portal.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#analysis" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90">free rental analysis</a>
              <a href="/rent-estimate" className="rounded-full border border-black/20 px-5 py-3 text-sm font-medium hover:border-black/40">what will a unit rent for?</a>
              <a href={`tel:${b.phoneDigits}`} className="rounded-full border border-black/20 px-5 py-3 text-sm font-medium hover:border-black/40">call {b.phone}</a>
            </div>
          </div>
        </div>
      </section>

      <Section title="How a building runs with GRID" kicker="Unit by unit">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["A lease per unit", "Each unit has its own lease, deposit held in trust and rent ledger, so one late payment or one move-out never muddles the rest."],
            ["A listing per unit", "Every opening is listed with that unit's own bedrooms, bathrooms, square footage, photos and 3D walkthrough, and who pays which utility."],
            ["One turn at a time", "Move-out walk with dated photos, then cleaning, paint and repairs, while the other units keep paying. Shared areas get the same work orders and invoices."],
            ["One statement", "A monthly statement for the building with every unit's rent, repairs and invoices, all in your owner portal."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-black/10 bg-white p-5">
              <div className="text-sm font-semibold tracking-tight">{t}</div>
              <p className="mt-2 text-sm leading-6 text-black/70">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Unit rent benchmarks by area" kicker={`HUD ${SAFMR_YEAR}`}>
        <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-black/10 text-xs text-black/60">
              <tr>
                <th className="px-4 py-3 font-medium">Area</th>
                <th className="px-4 py-3 font-medium">ZIP</th>
                <th className="px-4 py-3 font-medium">1 bed</th>
                <th className="px-4 py-3 font-medium">2 beds</th>
                <th className="px-4 py-3 font-medium">3 beds</th>
              </tr>
            </thead>
            <tbody>
              {AREAS.map(([name, zip]) => (
                <tr key={zip} className="border-b border-black/5 last:border-0">
                  <td className="px-4 py-2.5">{name}</td>
                  <td className="px-4 py-2.5 text-black/60">{zip}</td>
                  <td className="px-4 py-2.5">{usd(SAFMR[zip][1])}</td>
                  <td className="px-4 py-2.5 font-medium">{usd(SAFMR[zip][2])}</td>
                  <td className="px-4 py-2.5">{usd(SAFMR[zip][3])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 max-w-3xl text-xs leading-5 text-black/55">
          HUD Small Area Fair Market Rents, a public benchmark of typical rent plus utilities for a modest unit in each ZIP (
          <a href={SAFMR_SOURCE} className="underline underline-offset-4" rel="noopener">source</a>). Not GRID&apos;s estimate
          for your building. For that, ask for a free rental analysis.
        </p>
      </Section>

      <CityFaq title="Small multifamily: owner questions" schema={faqSchema} />

      <OwnerAnalysis city="Norman, Moore and OKC" />
    </div>
  );
}
