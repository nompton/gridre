import Image from "next/image";
import Section from "@/components/Section";
import BuySellAsks from "@/components/BuySellAsks";
import Card from "@/components/Card";
import GridWord from "@/components/GridWord";

export const metadata = {
  title: "Midwest City Property Management",
  description:
    "Rental property management in Midwest City, OK by GRID Real Estate. Affordable housing demand and proximity to Tinker AFB make MWC a strong investor market. We offer tenant screening, professional marketing, and full-service management. Call (405) 310-1221.",
  alternates: { canonical: "https://thegridre.com/midwest-city" },
  openGraph: {
    title: "Midwest City Property Management — GRID Real Estate",
    description: "Full-service property management in Midwest City, Oklahoma. Strong rental demand near Tinker AFB, professional marketing, and investor-focused management.",
    url: "https://thegridre.com/midwest-city",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Property Management",
  "name": "Midwest City Property Management",
  "description": "Full-service rental property management in Midwest City, Oklahoma. Premier marketing, thorough tenant screening, Oklahoma-compliant leases, maintenance coordination, and clean monthly owner reporting for a rental market anchored by Tinker AFB.",
  "provider": { "@type": "LocalBusiness", "@id": "https://thegridre.com/#business", "name": "GRID Real Estate", "url": "https://thegridre.com", "telephone": "+14053101221" },
  "areaServed": [
    { "@type": "City", "name": "Midwest City", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Oklahoma City", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Moore", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Edmond", "containedIn": "Oklahoma" },
  ],
  "url": "https://thegridre.com/midwest-city",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "How much does property management cost in Midwest City?", acceptedAnswer: { "@type": "Answer", text: "GRID Real Estate offers straightforward property management pricing with no hidden fees or surprise markups. Contact us for a clear, no-obligation proposal based on your Midwest City property or portfolio." } },
    { "@type": "Question", name: "What types of properties do you manage in Midwest City?", acceptedAnswer: { "@type": "Answer", text: "We manage single-family rentals and investor portfolios across Midwest City and the surrounding OKC metro, with full-service management on every property." } },
    { "@type": "Question", name: "How do you market vacancies in Midwest City?", acceptedAnswer: { "@type": "Answer", text: "Every Midwest City listing gets professional photography, a Matterport 3D tour, drone coverage, Instagram and Facebook campaigns, and syndication across 100+ rental platforms so tenants searching online find your property first." } },
    { "@type": "Question", name: "Do you manage Midwest City properties for out-of-state investors?", acceptedAnswer: { "@type": "Answer", text: "Yes. If you own a Midwest City property remotely, GRID gives you local management, clear reporting, and a team that handles everything on the ground so you don't have to be here." } },
    { "@type": "Question", name: "Is Midwest City a good rental market?", acceptedAnswer: { "@type": "Answer", text: "Midwest City has a reliable rental market anchored by Tinker AFB, steady employment, and consistent demand for quality housing, which makes well-managed properties straightforward to own." } },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://thegridre.com" },
    { "@type": "ListItem", position: 2, name: "Midwest City Property Management", item: "https://thegridre.com/midwest-city" },
  ],
};

export default function MidwestCityPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="relative border-b border-black/10">
        <div className="absolute inset-0 overflow-hidden">
          <Image src="/images/midwest-city-rental-home.jpg" alt="Midwest City Oklahoma rental home — GRID Real Estate property management" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        <div className="relative flex min-h-[480px] items-center py-14">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="max-w-2xl text-white">
              <div className="text-sm font-medium text-white/80">Property Management — Midwest City, OK</div>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Midwest City property management. Handled professionally.</h1>
              <p className="mt-5 text-sm leading-7 text-white/90">
                Midwest City has a reliable rental market anchored by Tinker AFB, steady employment, and consistent demand for quality housing. <GridWord /> manages Midwest City properties with premier marketing and full-service management — so owners get qualified tenants, fast.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/contact" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90">get a management proposal</a>
                <a href="#home-value" className="rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20">what&apos;s my home worth?</a>
                <a href="tel:4053101221" className="hidden rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20 lg:inline-block">call (405) 310-1221</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section title="Why Midwest City owners choose GRID" kicker="The difference">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="a stable market that rewards good management">
            Midwest City's rental demand is consistent and reliable. Properties that are well-managed and well-marketed attract the kind of long-term tenants that make ownership straightforward.
          </Card>
          <Card title="premier marketing on every listing">
            Professional photography, Matterport 3D, drone coverage, Instagram and Facebook campaigns, and syndication across 100+ platforms. Tenants searching online find your property first.
          </Card>
          <Card title="thorough tenant screening">
            Full credit, background, and income verification on every applicant. Midwest City attracts quality tenants — we make sure we place the right ones.
          </Card>
          <Card title="out-of-state investor friendly">
            Own a Midwest City property remotely? <GridWord /> gives you local management, clear reporting, and a team that handles everything so you don't have to be here.
          </Card>
        </div>
      </Section>

      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-sm font-medium text-black/60 mb-2">Full-service management</div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl mb-3">Everything included. Nothing complicated.</h2>
          <p className="max-w-2xl text-sm leading-7 text-black/70 mb-8">
            Every Midwest City property we manage gets the full GRID treatment — premier marketing, thorough tenant screening, Oklahoma-compliant leases, proactive maintenance coordination, and clean monthly owner reporting. No hidden fees, no surprise markups.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="/manage" className="rounded-full border border-black/15 px-4 py-2 text-sm hover:border-black/30">see all management services</a>
            <a href="/contact" className="rounded-full bg-black px-4 py-2 text-sm text-white hover:opacity-90">get a proposal</a>
          </div>
        </div>
      </section>

      <BuySellAsks city="Midwest City" />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-black/10 bg-black p-10 text-white md:p-12">
            <div className="text-sm font-medium text-white/75">Midwest City property owners</div>
            <div className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Let's talk about your Midwest City property.</div>
            <div className="mt-3 max-w-xl text-sm leading-7 text-white/80">
              Tell us what you've got and we'll put together a clear, no-obligation management proposal.
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/contact" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90">request a proposal</a>
              <a href="tel:4053101221" className="rounded-full border border-white/35 px-5 py-3 text-sm font-medium text-white hover:border-white/60">call (405) 310-1221</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
