import { getBrokerage } from "@/lib/brokerage";
import Image from "next/image";
import Section from "@/components/Section";
import BuySellAsks from "@/components/BuySellAsks";
import OwnerAnalysis from "@/components/OwnerAnalysis";
import Card from "@/components/Card";
import GridWord from "@/components/GridWord";
import MarketSnapshot from "@/components/MarketSnapshot";
import CityFaq from "@/components/CityFaq";

export const metadata = {
  title: "Owasso Property Management",
  description:
    "Owasso, OK property management from GRID: marketing, tenant screening, maintenance, and owner reporting in the Tulsa metro. Free rental analysis.",
  alternates: { canonical: "https://thegridre.com/owasso" },
  openGraph: {
    title: "Owasso Property Management — GRID Real Estate",
    description: "Full-service rental property management in Owasso, Oklahoma. Consistent rental demand, professional Matterport marketing, and investor-focused management in the Tulsa Metro.",
    url: "https://thegridre.com/owasso",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Property Management",
  "name": "Owasso Property Management",
  "description": "Full-service rental property management in Owasso, Oklahoma. Tenant screening, professional marketing, maintenance coordination, and monthly owner reporting across the Tulsa Metro.",
  "provider": { "@type": "LocalBusiness", "@id": "https://thegridre.com/#business", "name": "GRID Real Estate", "url": "https://thegridre.com" },
  "areaServed": [
    { "@type": "City", "name": "Owasso", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Tulsa", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Broken Arrow", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Sand Springs", "containedIn": "Oklahoma" },
  ],
  "url": "https://thegridre.com/owasso",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "How much does property management cost in Owasso?", acceptedAnswer: { "@type": "Answer", text: "GRID Real Estate offers straightforward property management pricing with no hidden fees or surprise maintenance markups. Contact us for a custom proposal based on your Owasso property or portfolio." } },
    { "@type": "Question", name: "What types of properties do you manage in Owasso?", acceptedAnswer: { "@type": "Answer", text: "We manage single-family rentals, small multifamily properties, and growing investor portfolios across Owasso and the surrounding Tulsa Metro." } },
    { "@type": "Question", name: "How do you market vacancies in Owasso?", acceptedAnswer: { "@type": "Answer", text: "Every Owasso vacancy gets professional photography, a Matterport 3D virtual tour, drone coverage, targeted Instagram and Facebook campaigns, and syndication across 100+ rental platforms." } },
    { "@type": "Question", name: "Do you manage Owasso properties for out-of-state investors?", acceptedAnswer: { "@type": "Answer", text: "Yes. We work with out-of-state owners who invest in the Owasso and Tulsa Metro market. We provide local oversight, monthly reporting, and handle everything on the ground." } },
    { "@type": "Question", name: "Why invest in the Owasso rental market?", acceptedAnswer: { "@type": "Answer", text: "Owasso has been one of Oklahoma's fastest-growing cities for over a decade, with new development, newer housing stock, and consistent rental demand — making it one of the Tulsa Metro's most reliable rental markets." } },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://thegridre.com" },
    { "@type": "ListItem", position: 2, name: "Owasso Property Management", item: "https://thegridre.com/owasso" },
  ],
};

export default async function OwassoPage() {
  const b = await getBrokerage();
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="relative border-b border-black/10">
        <div className="absolute inset-0 overflow-hidden">
          <Image src="/images/listing-exterior.webp" alt="Owasso Oklahoma rental home — GRID Real Estate property management" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        <div className="relative flex min-h-[480px] items-center py-14">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="max-w-2xl text-white">
              <div className="text-sm font-medium text-white/80">Property Management — Owasso, OK</div>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Owasso property management with professional marketing.</h1>
              <p className="mt-5 text-sm leading-7 text-white/90">
                Owasso has been one of Oklahoma's fastest-growing cities for over a decade — new development, newer housing stock, and consistent rental demand. <GridWord /> manages Owasso rentals with professional photography, Matterport 3D, drone coverage, and targeted campaigns on every listing.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#analysis" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90">get a management proposal</a>
                <a href="#home-value" className="rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20">what&apos;s my home worth?</a>
                <a href={`tel:${b.phoneDigits}`} className="hidden rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20 lg:inline-block">call {b.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section title="Why Owasso owners choose GRID" kicker="The difference">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Owasso keeps growing">
            Year after year, Owasso draws new residents from Tulsa and beyond — drawn by newer housing stock, new retail and jobs, and a city that's still building. That growth means consistent rental demand.
          </Card>
          <Card title="professional marketing on every vacancy">
            Professional photography, Matterport 3D tours, drone coverage, Instagram and Facebook campaigns, and syndication to 100+ rental platforms. Every vacancy, no exceptions.
          </Card>
          <Card title="tenant screening that protects your investment">
            Full credit, background, and income verification on every applicant. Owasso's strong applicant pool means we can be thorough — and we are.
          </Card>
          <Card title="owner reporting you can actually read">
            Monthly statements with clear income, expense, and maintenance records. No surprises, no confusion.
          </Card>
        </div>
      </Section>

      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="text-sm font-medium text-black/60">Owasso rental market</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">North Tulsa's fastest-growing rental market.</h2>
              <p className="mt-4 text-sm leading-7 text-black/75">
                Owasso's growth story is still being written. New subdivisions, retail corridors, and employer investment have made it one of the most active markets in the Tulsa Metro. Properties here hold their value, especially when they're managed and marketed well.
              </p>
              <p className="mt-4 text-sm leading-7 text-black/75">
                <GridWord /> manages Owasso properties with the discipline serious investors expect. Proactive maintenance, clear communication, and marketing built to minimize vacancy.
              </p>
              <div className="mt-6">
                <a href="/manage" className="rounded-full border border-black/15 px-4 py-2 text-sm hover:border-black/30">see full management services</a>
              </div>
            </div>
            <div className="space-y-3">
              {["Professional Photography", "Matterport 3D Tour", "Drone Coverage", "Social Media Campaigns", "100+ Platform Syndication", "Full Tenant Screening", "Oklahoma-compliant Leases", "Monthly Owner Reporting"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm">
                  <span className="text-black/30">+</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section title="Owasso market snapshot" kicker="Live market data">
        <MarketSnapshot
          city="Owasso"
          title="Owasso home market — recorded sales"
          blurb="Real recorded sales across Owasso, straight from the Atlas market-data feed. Useful context whether you're buying a rental or weighing what yours could do."
        />
      </Section>

      <CityFaq title="Owasso property management FAQ" schema={faqSchema} />


      <BuySellAsks city="Owasso" />

      <OwnerAnalysis city="Owasso" />
    </div>
  );
}
