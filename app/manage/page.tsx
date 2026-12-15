import Image from "next/image";
import Section from "@/components/Section";
import Card from "@/components/Card";
import GridWord from "@/components/GridWord";
import RentalAnalysisAsk from "@/components/RentalAnalysisAsk";
import { getBrokerage } from "@/lib/brokerage";
import MatterportTour from "@/components/MatterportTour";

export const metadata = {
  alternates: { canonical: "https://thegridre.com/manage" },
  title: "Property Management in Norman, OKC & Tulsa",
  description: "Full-service property management in Norman, Moore, OKC & Tulsa. Free rental analysis, tenant screening, rent collection, and owner reporting. Free rent estimate.",
  openGraph: {
    title: "Property Management in Norman, OKC & Tulsa | GRID Real Estate",
    description: "Professional rental property management for Oklahoma owners and investors. Tenant placement, Matterport tours, trust account management, and clean monthly reporting.",
    url: "https://thegridre.com/manage",
  },
};

const services = [
  { title: "Tenant Screening & Placement", body: "Full credit, criminal history, and income verification, measured against written criteria applied the same way to every applicant." },
  { title: "Rent Collection & Disbursement", body: "Automated collection with consistent owner disbursements and monthly statements. No chasing, no guessing." },
  { title: "Maintenance Coordination", body: "Vetted vendor relationships, clear work orders, and transparent pricing. Problems get handled, not ignored." },
  { title: "Lease Management & Renewals", body: "Oklahoma-compliant leases, timely renewals, and a well-kept home that gives residents a reason to renew." },
  { title: "Owner Reporting", body: "Monthly statements with clear income, expense, and maintenance records. Always accessible from any device." },
  { title: "Trust Account Management", body: "Disciplined financial controls and documentation built on real compliance experience. Your funds are handled correctly." },
  { title: "Eviction & Legal Coordination", body: "When needed, we manage the process with documentation, timelines, and local legal coordination." },
  { title: "Professional Listing Marketing", body: "Professional photography, Matterport 3D tours, drone coverage, social media campaigns, and syndication across 100+ rental platforms. Every listing, every time." },
];

const faqs = [
  {
    q: "How much does property management cost in Norman, OK?",
    a: "GRID Real Estate offers straightforward property management pricing with no hidden fees or surprise maintenance markups. Contact us for a custom proposal based on your property or portfolio.",
  },
  {
    q: "Do you manage single-family rentals in Norman?",
    a: "Yes. We manage single-family homes, small multifamily properties, and investment portfolios of all sizes in Norman and the surrounding OKC Metro area.",
  },
  {
    q: "How do you screen tenants?",
    a: "We run full credit checks, background verification, and income confirmation on every applicant. Every application is measured against the same written criteria, applied the same way to everyone.",
  },
  {
    q: "Do you manage properties for out-of-state owners?",
    a: "Yes. We work with out-of-state investors who own rental properties in Oklahoma. We provide local oversight, clear monthly reporting, and handle everything so you don't have to be on-site.",
  },
  {
    q: "Can I switch to GRID from my current property manager?",
    a: "Yes, and your tenants can stay in place. Check your current management agreement for its notice period, then we coordinate the handoff: the current leases, tenant contact details, security deposits held in trust, keys, and any open maintenance. Your tenants get a notice explaining where to pay rent from then on.",
  },
  {
    q: "How are security deposits handled?",
    a: "Deposits are held in a trust account, separate from operating money. Under Oklahoma law (41 O.S. § 115), a deposit is returned, with a written list of any deductions, within 45 days after the lease ends and the tenant asks for it in writing. We handle the move-out inspection, photos and the itemized return.",
  },
  {
    q: "What is included in GRID's property management service?",
    a: "Our full-service management includes tenant screening and placement, rent collection and disbursement, maintenance coordination, lease management and renewals, monthly owner reporting, trust account management, and eviction coordination when needed.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// How an owner gets started, for a vacant home or one already rented (and
// possibly managed by someone else today).
const steps = [
  { n: "01", title: "Free rental analysis", body: "Tell us about the property. A GRID manager sends a rent estimate and a straightforward management proposal within one business day." },
  { n: "02", title: "Sign online", body: "Review and sign the management agreement from your phone or computer. Questions first? Call or text and talk it through." },
  { n: "03", title: "We take over", body: "Vacant: photos, a 3D tour and a listing go up. Already rented: we bring over the lease, deposit and tenant details, and tell your tenants how to pay rent." },
  { n: "04", title: "Rent and statements", body: "Rent is collected and disbursed to you, with monthly statements and every expense in your owner portal." },
];

export default async function ManagePage() {
  const b = await getBrokerage();
  return (
    <div>
      <section className="relative border-b border-black/10">
        <div className="relative h-[420px] w-full">
          <Image src="/images/balcony.webp" alt="Norman rental property" fill priority className="object-cover" />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-transparent" />
        </div>
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-4">
            <div className="max-w-2xl text-white">
              <div className="text-sm font-medium text-white/80">own it. don&apos;t manage it.</div>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Property management in Norman, Oklahoma City &amp; Tulsa.</h1>
              <p className="mt-5 text-sm leading-7 text-white/90">
                <GridWord /> handles the day-to-day so you can focus on the next acquisition. Professional management with clean books, consistent screening, and zero surprises.
              </p>
              <p className="mt-3 text-sm leading-7 text-white/90">
                Based just up I-35 in Moore, with homes managed across <a href="/norman" className="underline underline-offset-2">Norman</a>, from <a href="/norman-near-ou" className="underline underline-offset-2">near OU</a> to the east side.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#analysis" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90">free rental analysis</a>
                <a href="/rent-estimate" className="rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20">what will it rent for?</a>
                <a href={`tel:${b.phoneDigits}`} className="rounded-full border border-white/50 bg-white/10 px-5 py-3 text-sm font-medium text-white hover:bg-white/20">call {b.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section title="Why owners choose GRID" kicker="The difference">
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="operators, not just agents">
            <GridWord /> brings years of hands-on operating experience to management. We know what deferred maintenance costs, what a fair and consistent screening process looks like, and how to keep both sides of the relationship working.
          </Card>
          <Card title="tenant-first management">
            Well-treated tenants stay longer, take better care of the property, and cause fewer problems. We treat residents with respect, communicate clearly, and keep properties maintained. That's good business.
          </Card>
          <Card title="compliance you can trust">
            <GridWord />'s management practice is built on deep regulatory experience. Trust accounts, documentation, and financial controls are handled to the professional standard most managers never reach.
          </Card>
          <Card title="professional marketing on every listing">
            Every vacancy gets professional marketing services including photography, Matterport 3D tour, drone coverage, and MLS syndication. Vacancies fill faster because we present properties better.
          </Card>
        </div>
      </Section>

      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <div className="text-sm font-medium text-black/60">Included in every listing</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">The full marketing toolkit.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-black/70">
              Every property we manage gets professional marketing treatment when it comes time to lease. Our marketing toolkit includes Matterport tours, professional photography, drone coverage, and full digital syndication across hundreds of rental sites.
            </p>
          </div>
          <div className="mb-8 grid gap-3 md:grid-cols-3">
            <div className="relative h-[220px] overflow-hidden rounded-2xl border border-black/10 md:col-span-2">
              <Image src="/images/mosier_exterior.webp" alt="Professional exterior photography" fill className="object-cover" />
              <div className="absolute bottom-3 left-3 rounded-lg bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">Professional photography</div>
            </div>
            <div className="relative h-[220px] overflow-hidden rounded-2xl border border-black/10">
              <Image src="/images/mosier_aerial.webp" alt="Drone aerial photography" fill className="object-cover" />
              <div className="absolute bottom-3 left-3 rounded-lg bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">Drone coverage</div>
            </div>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <div className="relative h-[200px] overflow-hidden rounded-2xl border border-black/10">
              <Image src="/images/mosier_kitchen.webp" alt="Interior photography" fill className="object-cover" />
            </div>
            <div className="relative h-[200px] overflow-hidden rounded-2xl border border-black/10">
              <Image src="/images/mosier_living.webp" alt="Living area photography" fill className="object-cover" />
            </div>
            <div className="relative h-[200px] overflow-hidden rounded-2xl border border-black/10">
              <Image src="/images/mosier_bedroom.webp" alt="Bedroom photography" fill className="object-cover" />
            </div>
          </div>
          <div className="mt-10 rounded-2xl border border-black/10 bg-white p-8">
            <div className="mb-6">
              <div className="text-sm font-semibold tracking-tight">Matterport 3D Tour</div>
              <p className="mt-2 text-sm leading-6 text-black/70">
                Every rental listing includes a full Matterport virtual tour. In-person showings are limited to serious, pre-qualified tenants.
              </p>
            </div>
            <div className="overflow-hidden rounded-xl border border-black/10">
              <MatterportTour model="1N1cK9f4b9Y" title="Matterport 3D tour of a GRID rental" />
            </div>
          </div>
        </div>
      </section>

      <Section title="Full-service management" kicker="What we handle">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold tracking-tight">{s.title}</div>
              <p className="mt-2 text-sm leading-6 text-black/70">{s.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <section className="py-4">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-black/10 bg-black p-8 text-white md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" /> Proprietary technology
                </div>
                <div className="mt-4 text-xl font-semibold tracking-tight md:text-2xl">Your books, your statements, always in view.</div>
                <p className="mt-3 text-sm leading-7 text-white/80">
                  <span className="font-semibold text-white">Atlas</span> is <GridWord />&apos;s own brokerage software, built in-house. Verified trust accounting, per-tenant ledgers, and owner statements on any device, any time.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="/platform" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90">explore the platform</a>
                <a href="https://portal.thegridre.com" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/15">owner login</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section title="Property management by city" kicker="Where we manage">
        <p className="-mt-4 mb-6 max-w-3xl text-sm leading-7 text-black/70">
          Each city page has that city&apos;s rent benchmarks by ZIP code and bedroom count, recorded home sales, and answers
          for owners there. Want a number for your home now?{" "}
          <a href="/rent-estimate" className="font-medium text-black underline underline-offset-4">See what it would rent for</a>. New to renting a home out? Read the{" "}
          <a href="/oklahoma-landlord-guide" className="font-medium text-black underline underline-offset-4">Oklahoma landlord guide</a>.
        </p>
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          <div>
            <div className="text-sm font-semibold">Oklahoma City metro</div>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {[["Norman", "/norman"], ["Near OU (Norman)", "/norman-near-ou"], ["Duplexes & fourplexes", "/duplex-fourplex-management"], ["Oklahoma City", "/oklahoma-city"], ["Moore", "/moore"], ["Edmond", "/edmond"], ["Yukon", "/yukon"], ["Mustang", "/mustang"], ["Midwest City", "/midwest-city"], ["Noble", "/noble"]].map(([c, h]) => (
                <li key={h}><a href={h} className="underline underline-offset-4 hover:text-black">{c} property management</a></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="text-sm font-semibold"><a href="/tulsa-metro" className="underline underline-offset-4 hover:text-black">Tulsa metro property management</a></div>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {[["Tulsa", "/tulsa"], ["Broken Arrow", "/broken-arrow"], ["Bixby", "/bixby"], ["Jenks", "/jenks"], ["Owasso", "/owasso"], ["Sand Springs", "/sand-springs"]].map(([c, h]) => (
                <li key={h}><a href={h} className="underline underline-offset-4 hover:text-black">{c} property management</a></li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <div className="text-sm font-medium text-black/60">Our clients</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Who we manage for</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <div className="space-y-4">
              <div className="rounded-2xl border border-black/10 bg-white p-6">
                <div className="text-sm font-semibold tracking-tight">Individual investors and landlords</div>
                <p className="mt-3 text-sm leading-7 text-black/75">
                  Whether you own one rental or a handful of properties, we provide the same professional management standard. No portfolio is too small to deserve proper management.
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-6">
                <div className="text-sm font-semibold tracking-tight">Out-of-state investors</div>
                <p className="mt-3 text-sm leading-7 text-black/75">
                  Oklahoma is an attractive market for remote investors: steady rental demand, affordable prices, and long-term growth across both metros. <GridWord /> gives you local eyes and hands so you can own here confidently without being here.
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-6">
                <div className="text-sm font-semibold tracking-tight">Growing portfolios</div>
                <p className="mt-3 text-sm leading-7 text-black/75">
                  If you're scaling, we grow with you. Centralized reporting, consistent processes, and a management team that understands your goals across multiple properties.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative h-[280px] overflow-hidden rounded-2xl border border-black/10">
                <Image src="/images/unit_loft_interior.webp" alt="Rental unit interior" fill className="object-cover" />
              </div>
              <div className="rounded-2xl border border-black/10 bg-white p-6">
                <div className="text-sm font-semibold tracking-tight">The <GridWord /> standard</div>
                <p className="mt-3 text-sm leading-7 text-black/75">
                  We stay responsive, document what matters, and manage every property with real accountability — because we know what it feels like when a manager doesn't. Management fees are straightforward. No hidden charges, no surprise markups on maintenance.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a href="/contact" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90">get a proposal</a>
                  <a href="/associations" className="rounded-full border border-black/15 px-5 py-3 text-sm font-medium hover:border-black/30">association management</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <div className="text-sm font-medium text-black/60">Getting started</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">How it works.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-black/70">
              Vacant, rented, or managed by someone else today, getting started is simple, and your tenants can stay right where they are.
            </p>
          </div>
          <ol className="grid gap-4 md:grid-cols-4">
            {steps.map((st) => (
              <li key={st.n} className="rounded-2xl border border-black/10 bg-white p-6">
                <div className="text-xs font-semibold uppercase tracking-widest text-black/60">{st.n}</div>
                <div className="mt-3 text-sm font-semibold tracking-tight">{st.title}</div>
                <p className="mt-2 text-sm leading-6 text-black/70">{st.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-6">
            <a href="#analysis" className="inline-block rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90">start with a free rental analysis</a>
          </div>
        </div>
      </section>

      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <div className="text-sm font-medium text-black/60">Where we manage</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">OKC Metro and Tulsa Metro.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-black/70">
              GRID manages rental properties across both major Oklahoma metros. Our office is in Moore, with full-service coverage across OKC and Tulsa.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">OKC Metro</div>
              <div className="grid grid-cols-2 gap-2">
                {([
                  ["/norman", "Norman"],
                  ["/oklahoma-city", "Oklahoma City"],
                  ["/edmond", "Edmond"],
                  ["/yukon", "Yukon"],
                  ["/moore", "Moore"],
                  ["/mustang", "Mustang"],
                  ["/noble", "Noble"],
                  ["/midwest-city", "Midwest City"],
                ] as [string, string][]).map(([href, label]) => (
                  <a key={href} href={href} className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm hover:border-black/25 transition-colors">
                    {label} <span className="text-black/30 text-xs ml-1">→</span>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-black/60 mb-3">Tulsa Metro</div>
              <div className="grid grid-cols-2 gap-2">
                {([
                  ["/tulsa", "Tulsa"],
                  ["/bixby", "Bixby"],
                  ["/broken-arrow", "Broken Arrow"],
                  ["/jenks", "Jenks"],
                  ["/owasso", "Owasso"],
                  ["/sand-springs", "Sand Springs"],
                ] as [string, string][]).map(([href, label]) => (
                  <a key={href} href={href} className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm hover:border-black/25 transition-colors">
                    {label} <span className="text-black/30 text-xs ml-1">→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="border-y border-black/10 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8">
            <div className="text-sm font-medium text-black/60">Common questions</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Property management FAQ</h2>
          </div>
          <div className="divide-y divide-black/10">
            {faqs.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold tracking-tight marker:content-none">
                  {item.q}
                  <span className="shrink-0 text-black/60 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-7 text-black/70">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="analysis" className="scroll-mt-24 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-black/10 bg-black p-4 text-white sm:p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <div className="text-sm font-medium text-white/75">Free rental analysis</div>
                <div className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">What could your rental earn?</div>
                <div className="mt-3 max-w-md text-sm leading-7 text-white/80">
                  Tell us about your rental and a GRID manager will send a rent estimate and a straightforward management proposal within one business day. No obligation.
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={`tel:${b.phoneDigits}`} className="rounded-full border border-white/35 px-5 py-3 text-sm font-medium text-white hover:border-white/60">call {b.phone}</a>
                </div>
              </div>
              <div className="rounded-2xl bg-white p-4 text-black sm:p-6">
                <RentalAnalysisAsk phone={b.phone} phoneDigits={b.phoneDigits} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
