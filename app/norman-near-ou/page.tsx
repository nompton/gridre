import Section from "@/components/Section";
import CityFaq from "@/components/CityFaq";
import OwnerAnalysis from "@/components/OwnerAnalysis";
import RentBenchmark from "@/components/RentBenchmark";
import { getBrokerage } from "@/lib/brokerage";
import { SAFMR, usd } from "@/lib/safmr";

// Owners of rentals near the University of Oklahoma campus in Norman. Copy is
// about the place and the leasing calendar, never about who rents
// ([[fair-housing-site-copy]]).
export const metadata = {
  title: "Property Management Near OU — Norman Rentals by Campus",
  description:
    "Property management for Norman rentals near the University of Oklahoma: academic-year leasing calendar, co-signer paperwork, maintenance, and owner statements. Free rent estimate.",
  alternates: { canonical: "https://thegridre.com/norman-near-ou" },
  openGraph: {
    title: "Property management near OU | GRID Real Estate",
    description: "Leasing and managing rentals near the OU campus in Norman, Oklahoma.",
    url: "https://thegridre.com/norman-near-ou",
  },
};

const faqs = [
  {
    q: "When should a rental near OU be listed?",
    a: "Many leases near campus follow the school year and start in late July or August, so homes are usually shown in the spring before. A home that comes open mid-year still leases; it just takes the right price and good marketing. We set the timing with you when we take the home on.",
  },
  {
    q: "Do you handle co-signers (guarantors)?",
    a: "Yes. A co-signer fills out their part online, signs the guaranty electronically and is kept on file with the lease. The same written criteria apply to every applicant and every co-signer.",
  },
  {
    q: "How are rentals near campus kept up between leases?",
    a: "We walk the home at move-out with dated photos, schedule cleaning, paint and repairs with vetted local vendors, and get it ready before the next lease starts. You see each work order and invoice in your owner portal.",
  },
  {
    q: "What do rentals near campus rent for?",
    a: `HUD's 2026 Small Area Fair Market Rent for a 3-bedroom is ${usd(SAFMR["73069"][3])} in ZIP 73069 (central Norman and the campus area) and ${usd(SAFMR["73072"][3])} in 73072 (west and south Norman). For your home's number, ask for a free rent estimate.`,
  },
  {
    q: "Can you take over a home that's rented today?",
    a: "Yes. The tenants stay in place. We take over the lease, the deposit held in trust and the tenant contact details, and tell the tenants where to pay rent from then on.",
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
    { "@type": "ListItem", position: 2, name: "Norman Property Management", item: "https://thegridre.com/norman" },
    { "@type": "ListItem", position: 3, name: "Property Management Near OU", item: "https://thegridre.com/norman-near-ou" },
  ],
};

export default async function NormanNearOuPage() {
  const b = await getBrokerage();
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Property Management",
    name: "Property management near the University of Oklahoma",
    provider: { "@type": "RealEstateAgent", "@id": "https://thegridre.com/#business", name: "GRID Real Estate", url: "https://thegridre.com" },
    areaServed: { "@type": "City", name: "Norman", containedInPlace: { "@type": "State", name: "Oklahoma" } },
    url: "https://thegridre.com/norman-near-ou",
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
              <a href="/norman" className="underline underline-offset-4">Norman property management</a> · near OU
            </div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Property management for rentals near OU.</h1>
            <p className="mt-5 text-sm leading-7 text-black/70">
              Homes and duplexes around the University of Oklahoma campus, Campus Corner and central Norman lease on a
              calendar of their own. GRID times the listing to it, handles applications and co-signers online, turns the home
              between leases, and keeps the books in your owner portal.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#analysis" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90">free rental analysis</a>
              <a href="/rent-estimate" className="rounded-full border border-black/20 px-5 py-3 text-sm font-medium hover:border-black/40">what will it rent for?</a>
              <a href={`tel:${b.phoneDigits}`} className="rounded-full border border-black/20 px-5 py-3 text-sm font-medium hover:border-black/40">call {b.phone}</a>
            </div>
          </div>
        </div>
      </section>

      <Section title="How a near-campus rental runs with GRID" kicker="The year">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            ["Winter: price and plan", "We review last year's lease, recent leases nearby and the home's condition, and agree the rent and any work before showings start."],
            ["Spring: list and lease", "Professional photos, a 3D walkthrough and listings on the major rental sites. Applications, screening against written criteria, and co-signer forms all online."],
            ["Summer: turn the home", "Move-out walk with dated photos, then cleaning, paint and repairs scheduled so the home is ready on move-in day."],
            ["All year: rent and repairs", "Rent collected and paid out to you, repair requests logged and handled, statements and invoices in your owner portal."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-black/10 bg-white p-5">
              <div className="text-sm font-semibold tracking-tight">{t}</div>
              <p className="mt-2 text-sm leading-6 text-black/70">{d}</p>
            </div>
          ))}
        </div>
      </Section>

      <RentBenchmark city="Norman" />

      <CityFaq title="Rentals near OU: owner questions" schema={faqSchema} />

      <OwnerAnalysis city="Norman" />
    </div>
  );
}
