import Image from "next/image";
import Section from "@/components/Section";
import BuySellAsks from "@/components/BuySellAsks";
import Card from "@/components/Card";
import GridWord from "@/components/GridWord";

export const metadata = {
  title: "Yukon Property Management",
  description:
    "Rental property management in Yukon, OK by GRID Real Estate. We handle tenant screening, maintenance, rent collection, and leasing with professional photography and Matterport 3D tours. Yukon owners call (405) 310-1221.",
  alternates: { canonical: "https://thegridre.com/yukon" },
  openGraph: {
    title: "Yukon Property Management — GRID Real Estate",
    description: "Full-service property management in Yukon, Oklahoma. Strong rental demand, professional marketing, and owner-focused management for Yukon investment properties.",
    url: "https://thegridre.com/yukon",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Property Management",
  "name": "Yukon Property Management",
  "description": "Full-service rental property management in Yukon, Oklahoma. Tenant screening, professional marketing, maintenance coordination, and monthly owner reporting for west OKC metro investment properties.",
  "provider": { "@type": "LocalBusiness", "@id": "https://thegridre.com/#business", "name": "GRID Real Estate", "url": "https://thegridre.com", "telephone": "+14053101221" },
  "areaServed": [
    { "@type": "City", "name": "Yukon", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Oklahoma City", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Mustang", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Edmond", "containedIn": "Oklahoma" },
  ],
  "url": "https://thegridre.com/yukon",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "How much does property management cost in Yukon?", acceptedAnswer: { "@type": "Answer", text: "GRID Real Estate keeps management fees straightforward with no hidden charges or surprise maintenance markups. Contact us for a clear proposal based on your Yukon rental." } },
    { "@type": "Question", name: "What types of properties do you manage in Yukon?", acceptedAnswer: { "@type": "Answer", text: "We manage rental properties across Yukon, including single-family homes and new-construction rentals in the growing west OKC metro. Tell us about your property and we'll put together a proposal." } },
    { "@type": "Question", name: "How do you market vacancies in Yukon?", acceptedAnswer: { "@type": "Answer", text: "Every Yukon vacancy gets professional photography, a Matterport 3D tour, drone coverage, Instagram and Facebook ad campaigns, and syndication to 100+ rental platforms. It's standard, not an upgrade." } },
    { "@type": "Question", name: "Do you manage Yukon properties for out-of-state investors?", acceptedAnswer: { "@type": "Answer", text: "Yes. We provide local oversight, proactive maintenance, qualified tenant screening, and monthly owner reporting so out-of-state owners can invest in the Yukon market with confidence." } },
    { "@type": "Question", name: "Why is professional marketing important in the west OKC metro?", acceptedAnswer: { "@type": "Answer", text: "Yukon is growing fast, and new construction means tenants have options. Professionally presented properties — real photography, 3D tours, and social media exposure — lease faster and attract higher-quality tenants across the west metro." } },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://thegridre.com" },
    { "@type": "ListItem", position: 2, name: "Yukon Property Management", item: "https://thegridre.com/yukon" },
  ],
};

export default function YukonPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="relative border-b border-black/10">
        <div className="absolute inset-0 overflow-hidden">
          <Image src="/images/yukon-rental-home.jpg" alt="Yukon Oklahoma rental home — GRID Real Estate property management" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        <div className="relative flex min-h-[480px] items-center py-14">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="max-w-2xl text-white">
              <div className="text-sm font-medium text-white/80">Property Management — Yukon, OK</div>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Yukon property management. Premier marketing included.</h1>
              <p className="mt-5 text-sm leading-7 text-white/90">
                Yukon is growing fast — and with that growth comes real rental demand from people moving to the west metro. <GridWord /> manages Yukon properties with professional photography, Matterport 3D tours, drone coverage, and social media campaigns on every listing. No extra charge.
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

      <Section title="Why Yukon owners choose GRID" kicker="The difference">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Yukon's growth means more competition">
            New construction in Yukon means tenants have options. Professional marketing — real photography, 3D tours, social media — is what separates fast-leasing properties from ones that sit.
          </Card>
          <Card title="full marketing toolkit on every vacancy">
            Professional photography, Matterport 3D, drone coverage, Instagram and Facebook ad campaigns, and syndication to 100+ rental platforms. Standard. Not optional.
          </Card>
          <Card title="owner-first management">
            <GridWord /> brings hands-on operating experience to every property we manage — proactive maintenance, qualified tenants, and clean books.
          </Card>
          <Card title="metro-wide reach">
            Our marketing reaches renters actively looking across the entire OKC west metro, not just people who happen to drive by.
          </Card>
        </div>
      </Section>

      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-sm font-medium text-black/60 mb-2">The GRID standard</div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl mb-4">Everything included. Nothing hidden.</h2>
          <p className="max-w-2xl text-sm leading-7 text-black/70 mb-8">
            Every property we manage in Yukon gets the full suite: premier marketing, thorough tenant screening, Oklahoma-compliant leases, maintenance coordination with vetted vendors, and monthly owner reporting. Management fees are straightforward with no hidden charges or surprise markups.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="/manage" className="rounded-full border border-black/15 px-4 py-2 text-sm hover:border-black/30">see full management services</a>
            <a href="/contact" className="rounded-full bg-black px-4 py-2 text-sm text-white hover:opacity-90">get a proposal</a>
          </div>
        </div>
      </section>

      <BuySellAsks city="Yukon" />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-black/10 bg-black p-10 text-white md:p-12">
            <div className="text-sm font-medium text-white/75">Yukon property owners</div>
            <div className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Ready to work together?</div>
            <div className="mt-3 max-w-xl text-sm leading-7 text-white/80">
              Tell us about your Yukon rental and we'll put together a clear management proposal.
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
