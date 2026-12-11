import Section from "@/components/Section";
import GridWord from "@/components/GridWord";
import CityFaq from "@/components/CityFaq";

// The HOA side of Atlas — what an association's board and homeowners get when
// GRID manages it on the platform. Every feature named here exists in the app
// (dues billing + autopay, per-unit ledgers, budget, reserve study, meetings,
// elections, violations, announcements, documents, common-area maintenance).
// Keep it that way: no claims the product can't back up.

export const metadata = {
  alternates: { canonical: "https://thegridre.com/platform/associations" },
  title: { absolute: "HOA Management Software — Dues, Accounting, Meetings & Violations | GRID on Atlas" },
  description:
    "How GRID runs HOAs on Atlas: dues billing with autopay, per-home ledgers, reserve studies, meetings, elections, violations, and a homeowner portal.",
  openGraph: {
    title: "Atlas for Associations | GRID Real Estate",
    description:
      "Dues collection, association accounting, reserve studies, meetings, elections, and violations — one connected platform for your board and every homeowner.",
    url: "https://thegridre.com/platform/associations",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "serviceType": "HOA Management Software & Association Accounting",
  "name": "Association management on Atlas",
  "description":
    "GRID Real Estate manages homeowners and condo associations on Atlas: automatic dues billing with online payment and autopay, per-home ledgers, budgets and reserve studies, meetings, secret-ballot elections, violation notices, announcements, and a portal for every homeowner.",
  "provider": { "@type": "LocalBusiness", "@id": "https://thegridre.com/#business", "name": "GRID Real Estate", "url": "https://thegridre.com", "telephone": "+14053101221" },
  "areaServed": [
    { "@type": "City", "name": "Norman", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Oklahoma City", "containedIn": "Oklahoma" },
    { "@type": "City", "name": "Tulsa", "containedIn": "Oklahoma" },
  ],
  "url": "https://thegridre.com/platform/associations",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    { "@type": "Question", name: "How do homeowners pay HOA dues?", acceptedAnswer: { "@type": "Answer", text: "Dues are billed automatically on your association's schedule, monthly or annual. Each homeowner gets a statement and can pay online from their bank account or by card, or turn on autopay. Checks and other payments are recorded to the same per-home ledger." } },
    { "@type": "Question", name: "Can the board see the association's finances?", acceptedAnswer: { "@type": "Answer", text: "Yes. The board sees what has been billed and collected, who is past due, the annual budget by account, financial reports, and the reserve study, without waiting for a monthly packet." } },
    { "@type": "Question", name: "How are HOA elections handled?", acceptedAnswer: { "@type": "Answer", text: "Nominations, voting, and the tally all run in the homeowner portal. Ballots are secret, each home gets one vote per office, and results are counted automatically." } },
    { "@type": "Question", name: "How are covenant violations handled?", acceptedAnswer: { "@type": "Answer", text: "Violations are logged with photos and a notice is emailed to the homeowner. Homeowners can see their own notices in their portal, so there is one clear record of what was sent and when." } },
    { "@type": "Question", name: "Is there a reserve study?", acceptedAnswer: { "@type": "Answer", text: "The board can keep a component schedule (roofs, paving, fences, and so on) with costs and useful lives. Atlas calculates the fully funded balance, the percent funded, and the contribution needed to stay on track." } },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://thegridre.com" },
    { "@type": "ListItem", position: 2, name: "The Atlas Platform", item: "https://thegridre.com/platform" },
    { "@type": "ListItem", position: 3, name: "For associations", item: "https://thegridre.com/platform/associations" },
  ],
};

// Grouped by who the board hands the job to — money, governance, the community.
const groups = [
  {
    label: "Dues & accounting",
    items: [
      { title: "Dues billed automatically", body: "Monthly or annual dues are billed to every home on your schedule, with a statement emailed to each owner. Late fees follow the policy your board sets." },
      { title: "Pay online or on autopay", body: "Homeowners pay from their bank account or by card in their portal, or turn on autopay and stop thinking about it. Checks are recorded to the same account." },
      { title: "A ledger for every home", body: "Every charge, payment, and late fee, line by line for each home. Balances carried over from your old system start the ledger where you left off." },
      { title: "Budget & board reports", body: "Set the annual budget by account and see actuals against it. Billed, collected, and past-due totals are always current, and vendor 1099s come out at year end." },
      { title: "Reserve study, kept current", body: "List your components with cost and useful life. Atlas works out the fully funded balance, how funded you are, and the contribution that keeps you on track." },
    ],
  },
  {
    label: "Governance",
    items: [
      { title: "Meetings", body: "Schedule annual and board meetings, add a video link for owners who join remotely, notify every homeowner, and keep the notes with the meeting." },
      { title: "Elections & votes", body: "Nominations, voting, and the tally, all in the portal. Secret ballot, one vote per home per office, counted automatically. Attach a ballot to the meeting it belongs to." },
      { title: "Violations, documented", body: "Log a violation with photos and email the notice. The homeowner sees their own notices in the portal, so there's one clear record of what was sent and when." },
    ],
  },
  {
    label: "Your community",
    items: [
      { title: "A portal for every homeowner", body: "Balance, statements, payments, votes, notices, and documents — one login, on any device." },
      { title: "Announcements", body: "Pool closing, a paving schedule, a reminder about trash day: send it to every homeowner at once." },
      { title: "Documents & e-sign", body: "Covenants, bylaws, and rules in one place, plus forms sent for signature and stored with the home." },
      { title: "Common-area maintenance", body: "Requests from homeowners and recurring work like landscaping and gate service, tracked with the vendor through to done." },
    ],
  },
];

export default function AssociationsPlatformPage() {
  return (
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-black/10 bg-black text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "44px 44px" }} />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/80">
                <span className="h-1.5 w-1.5 rounded-full bg-white" /> Atlas · For associations
              </div>
              <h1 className="mt-6 text-4xl font-semibold tracking-tight md:text-5xl">
                Your association, run in the open.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80">
                <GridWord /> manages homeowners and condo associations on <span className="font-semibold text-white">Atlas</span>, the platform we built in-house. Dues collection, association accounting, meetings, elections, and violations live in one place, and every homeowner gets their own portal.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="/associations#proposal" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black hover:opacity-90">talk to us about your association</a>
                <a href="/associations" className="rounded-full border border-white/40 bg-white/5 px-5 py-3 text-sm font-medium text-white hover:bg-white/15">our HOA management</a>
              </div>
            </div>

            {/* HOMEOWNER PORTAL PREVIEW — illustrative UI, not a literal screenshot */}
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-white text-black shadow-2xl">
                <div className="flex items-center gap-2 border-b border-black/10 bg-black/[0.03] px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
                  <span className="ml-3 text-xs text-black/60">portal.thegridre.com</span>
                </div>
                <div className="space-y-4 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-medium text-black/60">Maple Ridge HOA</div>
                      <div className="text-sm font-semibold tracking-tight">1420 Maple Ridge Dr</div>
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Autopay on
                    </div>
                  </div>
                  <div className="divide-y divide-black/5 rounded-xl border border-black/10">
                    {[
                      ["2027 annual dues", "$480.00", false],
                      ["Paid Jan 2 · bank", "−$480.00", false],
                      ["Balance", "$0.00", true],
                    ].map(([label, val, strong]) => (
                      <div key={label as string} className={`flex items-center justify-between px-4 py-2.5 text-sm ${strong ? "font-semibold" : "text-black/70"}`}>
                        <span>{label}</span>
                        <span>{val}</span>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-black/10 bg-black/[0.02] px-4 py-3">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold tracking-tight">Vote open: Board treasurer</div>
                      <span className="text-[11px] text-black/60">closes Feb 12</span>
                    </div>
                    <div className="mt-1 text-xs text-black/55">Secret ballot · one vote per home</div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-black/10 px-4 py-3 text-sm">
                    <span className="text-black/70">Annual meeting · Feb 19, 6:30 pm</span>
                    <span className="text-xs font-medium underline underline-offset-4">join link</span>
                  </div>
                </div>
              </div>
              <div className="mt-3 text-center text-[11px] text-white/60">Illustrative preview of the homeowner portal.</div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <Section kicker="Why it matters" title="One system instead of a binder, a spreadsheet, and a group text.">
        <div className="max-w-3xl">
          <p className="text-sm leading-7 text-black/75">
            Most associations are run out of a mix of spreadsheets, paper checks, email threads, and a folder someone keeps at home. When the treasurer or the manager changes, the history goes with them. On Atlas, the dues, the books, the votes, and the notices are kept together, attached to the homes they belong to.
          </p>
          <p className="mt-4 text-sm leading-7 text-black/75">
            For the board, that means current numbers instead of a monthly surprise. For homeowners, it means paying, voting, and finding the rules without calling anyone.
          </p>
        </div>
      </Section>

      {/* FEATURES */}
      <section className="border-y border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto max-w-6xl space-y-12 px-4">
          <div>
            <div className="text-sm font-medium text-black/60">What your association gets</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Everything the board used to chase.</h2>
          </div>
          {groups.map((g) => (
            <div key={g.label}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-black/60">{g.label}</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {g.items.map((b) => (
                  <div key={b.title} className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
                    <div className="text-sm font-semibold tracking-tight">{b.title}</div>
                    <p className="mt-3 text-sm leading-6 text-black/70">{b.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* A LOOK INSIDE — the board's view, illustrative */}
      <Section kicker="The board's view" title="Collections and reserves, always current.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold tracking-tight">2027 dues</div>
              <span className="text-[11px] font-medium text-black/60">120 homes</span>
            </div>
            <div className="mt-4 divide-y divide-black/5 rounded-xl border border-black/10">
              {[
                ["Billed", "$57,600.00"],
                ["Collected", "$55,920.00"],
                ["On autopay", "71 homes"],
                ["Past due", "3 homes · $1,440.00"],
              ].map(([k, v], i) => (
                <div key={k} className={`flex items-center justify-between px-4 py-2.5 text-sm ${i === 3 ? "font-semibold" : "text-black/70"}`}>
                  <span>{k}</span><span>{v}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-black/[0.06]" aria-hidden>
              <div className="h-full rounded-full bg-black" style={{ width: "97%" }} />
            </div>
            <p className="mt-2 text-xs leading-5 text-black/60">97% collected. Past-due homes get statements and late fees on your board&apos;s schedule.</p>
          </div>

          <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
            <div className="text-sm font-semibold tracking-tight">Reserve study</div>
            <div className="mt-4 overflow-hidden rounded-xl border border-black/10">
              <div className="grid grid-cols-4 gap-2 border-b border-black/10 bg-black/[0.03] px-4 py-2 text-[11px] font-medium uppercase tracking-wide text-black/60">
                <span className="col-span-2">Component</span><span>Life left</span><span className="text-right">Cost</span>
              </div>
              {[
                ["Pool resurfacing", "3 yrs", "$38,000"],
                ["Entry gate", "6 yrs", "$22,000"],
                ["Street paving", "11 yrs", "$140,000"],
              ].map(([c, l, cost]) => (
                <div key={c} className="grid grid-cols-4 gap-2 border-b border-black/5 px-4 py-2.5 text-sm last:border-0">
                  <span className="col-span-2 text-black/70">{c}</span>
                  <span className="text-black/60">{l}</span>
                  <span className="text-right font-medium">{cost}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[["Percent funded", "68%"], ["Recommended / yr", "$24,500"]].map(([k, v]) => (
                <div key={k} className="rounded-lg border border-black/10 bg-black/[0.02] px-3 py-2">
                  <div className="text-[10px] uppercase tracking-wide text-black/60">{k}</div>
                  <div className="mt-0.5 text-sm font-semibold">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-4 text-center text-xs text-black/60">Panels are illustrative. Your association&apos;s live numbers are in the portal.</p>
      </Section>

      {/* WHO IT'S FOR */}
      <section className="border-y border-black/10 bg-black py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="text-sm font-medium text-white/60">Built in-house</div>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Small HOAs, condo associations, and everything between.</h2>
              <p className="mt-5 text-sm leading-7 text-white/80">
                A 30-home neighborhood with annual dues and a condo building with monthly assessments run on the same system. <GridWord /> sets it up around your covenants, your dues schedule, and your late-fee policy, and moves your balances over so nothing starts from zero.
              </p>
              <p className="mt-4 text-xs leading-6 text-white/60">
                Want Atlas for your own firm? It&apos;s available to select Oklahoma brokerages at{" "}
                <a href="https://goatlasbroker.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white/80">goatlasbroker.com</a>.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ["1", "login for every homeowner"],
                ["Auto", "dues billing, statements & late fees"],
                ["Secret", "ballot elections, one vote per home"],
                ["On file", "every notice, vote, and payment"],
              ].map(([stat, note]) => (
                <div key={note} className="rounded-2xl border border-white/15 bg-white/[0.03] p-5">
                  <div className="text-2xl font-semibold tracking-tight">{stat}</div>
                  <div className="mt-1 text-xs leading-5 text-white/60">{note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CityFaq title="Questions boards ask about Atlas" schema={faqSchema} />

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-black/10 bg-black/[0.02] p-8 md:p-12">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="text-sm font-medium text-black/60">See it for your association</div>
                <div className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Bring your board a better way to run things.</div>
                <p className="mt-3 text-sm leading-7 text-black/70">
                  Tell us about your association and we&apos;ll walk your board through the dues setup, the reports, and what homeowners will see in their portal.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href="/associations#proposal" className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white hover:opacity-90">get a proposal</a>
                <a href="/associations" className="rounded-full border border-black/15 px-5 py-3 text-sm font-medium hover:border-black/30">HOA management</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
