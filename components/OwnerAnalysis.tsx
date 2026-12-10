import RentalAnalysisAsk from "@/components/RentalAnalysisAsk";
import { getBrokerage } from "@/lib/brokerage";

// The owner ask at the foot of each city management page: the same free rental
// analysis form as /manage, so a landlord reading about their city can ask
// without leaving the page. Buttons on the page point here (#analysis).
export default async function OwnerAnalysis({ city }: { city: string }) {
  const b = await getBrokerage();
  return (
    <section id="analysis" className="scroll-mt-24 py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="rounded-3xl border border-black/10 bg-black p-4 text-white sm:p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <div className="text-sm font-medium text-white/75">{city} property owners</div>
              <div className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">What could your {city} rental earn?</div>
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
  );
}
