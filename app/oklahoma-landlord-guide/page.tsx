import Section from "@/components/Section";
import CityFaq from "@/components/CityFaq";
import OwnerAnalysis from "@/components/OwnerAnalysis";
import { getBrokerage } from "@/lib/brokerage";

// A plain-English guide to the Oklahoma Residential Landlord and Tenant Act
// (Title 41) for owners renting out a home. Every rule here is checked against
// the statute text at oklegislature.gov; cite the section so a reader can check
// it too. Copy is about the rules and the property, never about who rents
// ([[fair-housing-site-copy]]). Not legal advice — say so on the page.
const URL = "https://thegridre.com/oklahoma-landlord-guide";

export const metadata = {
  title: "Oklahoma Landlord Guide — Deposits, Notices & Entry Rules (2026)",
  description:
    "Oklahoma landlord rules in plain English: the 45-day security deposit return, 5-day notice for unpaid rent, 30-day notice to end a month-to-month lease, 1-day notice to enter, and more, with the statute for each.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Oklahoma landlord guide | GRID Real Estate",
    description: "Security deposits, rent notices, entry and lease endings under Oklahoma law, in plain English.",
    url: URL,
  },
};

const RULES: { t: string; d: string; cite: string }[] = [
  {
    t: "Security deposit: 45 days",
    d: "Keep the deposit in an escrow account at a federally insured bank in Oklahoma. After the tenancy ends, the tenant moves out and asks for it in writing, return the balance within 45 days, with any deductions for unpaid rent or damage itemized in writing, delivered in person or by certified mail. No interest is owed. If no written request comes within six months, the deposit reverts to the landlord.",
    cite: "41 O.S. § 115",
  },
  {
    t: "Unpaid rent: 5-day notice",
    d: "If rent isn't paid when due, the landlord may give a written demand for payment. If it's still unpaid five days after that notice, the landlord may end the lease. The demand also counts as a demand for possession, so no separate notice to quit is needed.",
    cite: "41 O.S. § 131",
  },
  {
    t: "Other lease breaches: 10 and 15 days",
    d: "For a material breach other than rent, the written notice names the problem and gives 10 days to fix it, with the lease ending on a date at least 15 days after the notice if it isn't fixed. For a breach that can be fixed by repair, replacement or cleaning, the landlord may do the work after 10 days' notice and bill it as rent.",
    cite: "41 O.S. § 132",
  },
  {
    t: "Ending a month-to-month: 30 days",
    d: "Either side may end a month-to-month tenancy with written notice at least 30 days before the end date, counted from the day the notice is served. A lease for a set term simply ends on its end date unless the lease says otherwise.",
    cite: "41 O.S. § 111",
  },
  {
    t: "Entering the home: 1 day's notice",
    d: "Except in an emergency, give at least one day's notice and enter only at reasonable times, to inspect, repair, or show the home. The tenant may not unreasonably refuse, and the landlord may not use access to harass.",
    cite: "41 O.S. § 128",
  },
  {
    t: "Say who manages and who owns",
    d: "At or before move-in, tell the tenant in writing the name and address of the person managing the home and the owner (or an agent authorized to receive notices), and who may accept legal notices. Keep it current.",
    cite: "41 O.S. § 116",
  },
  {
    t: "Flooding in the last five years",
    d: "If the home has flooded in the past five years and the landlord knows it, say so prominently in the written lease.",
    cite: "41 O.S. § 113a",
  },
  {
    t: "Homes built before 1978",
    d: "Federal law requires a lead-based paint disclosure and the EPA pamphlet before the lease is signed, and keeping the signed disclosure for three years.",
    cite: "42 U.S.C. § 4852d",
  },
];

const faqs = [
  {
    q: "How long does an Oklahoma landlord have to return a security deposit?",
    a: "45 days after the tenancy ends, the tenant has moved out, and the tenant has asked for the deposit in writing. Any deductions must be itemized in writing. If the tenant doesn't ask in writing within six months, the deposit reverts to the landlord (41 O.S. § 115).",
  },
  {
    q: "How much notice does a landlord give for unpaid rent in Oklahoma?",
    a: "Five days. After a written demand for the past-due rent, the landlord may end the lease if it's still unpaid five days later. The demand also counts as a demand for possession (41 O.S. § 131).",
  },
  {
    q: "How much notice does a landlord need to enter a rental in Oklahoma?",
    a: "At least one day, except in an emergency or where notice is impracticable, and only at reasonable times (41 O.S. § 128).",
  },
  {
    q: "How do I end a month-to-month lease in Oklahoma?",
    a: "Give written notice at least 30 days before the date the tenancy ends, served personally or as the statute allows (41 O.S. § 111).",
  },
  {
    q: "Does Oklahoma cap security deposits or require interest?",
    a: "The Landlord and Tenant Act sets no maximum deposit and requires no interest. It does require the deposit to be held in an escrow account at a federally insured bank in Oklahoma (41 O.S. § 115).",
  },
  {
    q: "What does a property manager do about all of this?",
    a: "GRID holds deposits in a trust account, sends notices on the statute's timelines, schedules entry with notice, walks the home with dated photos at move-in and move-out, and itemizes any deposit deductions. You see it all in your owner portal.",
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
    { "@type": "ListItem", position: 3, name: "Oklahoma Landlord Guide", item: URL },
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Oklahoma landlord guide: deposits, notices and entry rules",
  dateModified: "2026-12-13",
  author: { "@type": "Organization", name: "GRID Real Estate", url: "https://thegridre.com" },
  publisher: { "@type": "Organization", "@id": "https://thegridre.com/#business", name: "GRID Real Estate" },
  mainEntityOfPage: URL,
};

export default async function OklahomaLandlordGuidePage() {
  const b = await getBrokerage();
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="border-b border-black/10 py-14">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            <div className="text-sm font-medium text-black/60">
              <a href="/manage" className="underline underline-offset-4">Property management</a> · landlord guide
            </div>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">Oklahoma landlord rules, in plain English.</h1>
            <p className="mt-5 text-sm leading-7 text-black/70">
              The deadlines that matter most when you rent out a home in Oklahoma: security deposits, notices for unpaid
              rent and other breaches, ending a lease, and entering the home. Each comes from the Oklahoma Residential
              Landlord and Tenant Act (Title 41), with the section so you can read it yourself.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#analysis" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90">free rental analysis</a>
              <a href="/rent-estimate" className="rounded-full border border-black/20 px-5 py-3 text-sm font-medium hover:border-black/40">what will it rent for?</a>
              <a href={`tel:${b.phoneDigits}`} className="rounded-full border border-black/20 px-5 py-3 text-sm font-medium hover:border-black/40">call {b.phone}</a>
            </div>
          </div>
        </div>
      </section>

      <Section title="The rules and the deadlines" kicker="Title 41">
        <div className="grid gap-4 md:grid-cols-2">
          {RULES.map((r) => (
            <div key={r.t} className="rounded-2xl border border-black/10 bg-white p-5">
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-sm font-semibold tracking-tight">{r.t}</div>
                <div className="shrink-0 text-xs text-black/60">{r.cite}</div>
              </div>
              <p className="mt-2 text-sm leading-6 text-black/70">{r.d}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-xs leading-5 text-black/55">
          A summary for owners, not legal advice. Read the full act at{" "}
          <a href="https://www.oklegislature.gov/OK_Statutes/CompleteTitles/os41.pdf" className="underline underline-offset-4" rel="noopener">
            oklegislature.gov
          </a>{" "}
          and talk to an Oklahoma attorney before filing anything in court. Federal fair housing law applies to every
          rental, and city codes (Norman, Oklahoma City and others) add their own rules.
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-black/70">
          GRID handles these deadlines for the homes it manages. See{" "}
          <a href="/norman" className="font-medium text-black underline underline-offset-4">Norman property management</a>,{" "}
          <a href="/oklahoma-city" className="font-medium text-black underline underline-offset-4">Oklahoma City</a>,{" "}
          <a href="/moore" className="font-medium text-black underline underline-offset-4">Moore</a> or{" "}
          <a href="/edmond" className="font-medium text-black underline underline-offset-4">Edmond</a>. Own a duplex,
          triplex or fourplex? See{" "}
          <a href="/duplex-fourplex-management" className="font-medium text-black underline underline-offset-4">duplex and fourplex management</a>.
        </p>
      </Section>

      <CityFaq title="Oklahoma landlord questions" schema={faqSchema} />

      <OwnerAnalysis city="Oklahoma" />
    </div>
  );
}
