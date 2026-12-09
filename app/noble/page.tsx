import Image from "next/image";
import Section from "@/components/Section";
import BuySellAsks from "@/components/BuySellAsks";
import Card from "@/components/Card";
import GridWord from "@/components/GridWord";

export const metadata = {
  alternates: { canonical: "https://thegridre.com/noble" },
  title: "Noble Property Management",
  description:
    "Professional property management in Noble, OK. Noble is one of the fastest-growing communities in the OKC metro. GRID delivers premier marketing, full-service leasing, and owner-focused management.",
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "Property Management",
  "name": "Noble Property Management",
  "description": "Full-service rental property management in Noble, Oklahoma — a fast-growing community south of Norman. Professional marketing, tenant screening, maintenance coordination, and owner-focused reporting.",
  "provider": { "@type": "LocalBusiness", "@id": "https://thegridre.com/#business", "name": "GRID Real Estate", "url": "https://thegridre.com", "telephone": "+14053101221" },
  "areaServed": [
    { "@type": "City", "name": "Noble", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Norman", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Oklahoma City", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Moore", "containedIn": "Oklahoma" },
  ],
  "url": "https://thegridre.com/noble",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "How much does property management cost in Noble?", acceptedAnswer: { "@type": "Answer", text: "GRID Real Estate puts together a clear, straightforward management proposal for your Noble property — whether it's one home or a growing portfolio. Contact us for custom pricing based on your rental." } },
    { "@type": "Question", name: "What types of properties do you manage in Noble?", acceptedAnswer: { "@type": "Answer", text: "We manage single-family rentals and growing investor portfolios across Noble and the surrounding OKC metro, with full-service leasing, rent collection, maintenance coordination, and monthly reporting." } },
    { "@type": "Question", name: "How do you market vacancies in Noble?", acceptedAnswer: { "@type": "Answer", text: "Every Noble vacancy gets professional photography, a Matterport 3D tour, drone coverage, targeted social media marketing, and syndication across 100+ rental platforms — standard on every listing, not an upgrade." } },
    { "@type": "Question", name: "Do you manage Noble properties for out-of-state investors?", acceptedAnswer: { "@type": "Answer", text: "Yes. We provide local oversight, monthly reporting, and on-the-ground management for owners who invest in the Noble market from out of state, so you don't need to be here." } },
    { "@type": "Question", name: "Why invest in the Noble rental market?", acceptedAnswer: { "@type": "Answer", text: "Noble is one of the fastest-growing communities in the OKC metro. New development, rising demand, and a growing population south of Norman are reshaping the community and creating real opportunity for rental property owners." } },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://thegridre.com" },
    { "@type": "ListItem", position: 2, name: "Noble Property Management", item: "https://thegridre.com/noble" },
  ],
};

export default function NoblePage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="relative border-b border-black/10">
        <div className="absolute inset-0 overflow-hidden">
          <Image src="/images/listing-exterior.jpg" alt="Noble Oklahoma rental home — GRID Real Estate property management" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        <div className="relative flex min-h-[480px] items-center py-14">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="max-w-2xl text-white">
              <div className="text-sm font-medium text-white/80">Property Management — Noble, OK</div>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Noble property management. Built for what&apos;s coming.</h1>
              <p className="mt-5 text-sm leading-7 text-white/90">
                Noble is changing fast. New development, rising demand, and a growing population are reshaping this community south of Norman — and that momentum creates real opportunity for rental property owners. <GridWord /> manages Noble rentals with professional photography, Matterport 3D tours, drone coverage, targeted social media, and syndication across 100+ platforms.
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

      <Section title="Why Noble owners choose GRID" kicker="The difference">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="positioned for a growing market">
            Noble&apos;s growth curve means demand for quality rentals is rising. <GridWord /> helps owners capitalize on that momentum with marketing built to attract and retain great tenants.
          </Card>
          <Card title="thorough tenant screening">
            Full credit, criminal, and income verification on every applicant. As Noble attracts more residents, the renter pool is deeper — and we stay selective.
          </Card>
          <Card title="proactive maintenance">
            We coordinate maintenance with vetted vendors, clear work orders, and transparent pricing. Problems get handled before they become expensive.
          </Card>
          <Card title="compliance you can trust">
            <GridWord />&apos;s management practice is built on deep regulatory and compliance experience. Trust accounts and documentation handled correctly.
          </Card>
        </div>
      </Section>

      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="text-sm font-medium text-black/60 mb-2">Full-service management</div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl mb-4">Everything your Noble rental needs.</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mt-8">
            {[
              "Professional Photography",
              "Matterport 3D Tour",
              "Drone Coverage",
              "Social Media Marketing",
              "100+ Platform Syndication",
              "Tenant Screening",
              "Rent Collection",
              "Maintenance Coordination",
              "Oklahoma-compliant Leases",
              "Monthly Reporting",
              "Lease Renewals",
              "Eviction Coordination",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm">
                <span className="text-black/30">+</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BuySellAsks city="Noble" />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-black/10 bg-black p-10 text-white md:p-12">
            <div className="text-sm font-medium text-white/75">Noble property owners</div>
            <div className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Let&apos;s talk about your Noble rental.</div>
            <div className="mt-3 max-w-xl text-sm leading-7 text-white/80">
              One property or a growing portfolio — <GridWord /> will put together a clear, straightforward management proposal. Noble&apos;s market is moving. Let&apos;s make sure you&apos;re ahead of it.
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
