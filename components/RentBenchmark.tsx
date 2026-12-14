import { BEDROOM_LABELS, CITY_ZIPS, SAFMR, SAFMR_SOURCE, SAFMR_YEAR, usd } from "@/lib/safmr";

// A city's public rent benchmarks: HUD's FY 2026 Small Area Fair Market Rents
// for the ZIPs in that city, 2 to 4 bedrooms (where most single-family rentals
// sit). Real, local, citable numbers on each city page, and a link to the rent
// tool for an estimate on one home. Server-rendered, so crawlers read the table.
export default function RentBenchmark({ city }: { city: string }) {
  const zips = (CITY_ZIPS[city] || []).filter((z) => SAFMR[z]);
  if (!zips.length) return null;
  const cols = [2, 3, 4];
  return (
    <section className="py-14" id="rents">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-sm font-medium text-black/60">Rent benchmarks</div>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">What rentals in {city} are benchmarked at</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-black/70">
          HUD&apos;s {SAFMR_YEAR} Small Area Fair Market Rents for {city} ZIP codes. Each is HUD&apos;s figure for a typical
          modest home&apos;s rent plus utilities in that ZIP, used across the Oklahoma City metro. A well-kept, well-marketed
          home can rent above it; the real number for your home depends on its size, condition and street.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 bg-white">
          <table className="w-full min-w-[420px] text-left text-sm">
            <caption className="sr-only">HUD {SAFMR_YEAR} Small Area Fair Market Rents, {city}, Oklahoma</caption>
            <thead className="bg-black/[0.03] text-black/70">
              <tr>
                <th scope="col" className="px-4 py-3 font-medium">ZIP code</th>
                {cols.map((b) => (
                  <th key={b} scope="col" className="px-4 py-3 font-medium">{BEDROOM_LABELS[b]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {zips.map((z) => (
                <tr key={z} className="border-t border-black/5">
                  <th scope="row" className="px-4 py-3 font-medium">{z}</th>
                  {cols.map((b) => (
                    <td key={b} className="px-4 py-3">{usd(SAFMR[z][b])}/mo</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-black/60">
          <span>
            Source:{" "}
            <a href={SAFMR_SOURCE} className="underline underline-offset-4" rel="noopener" target="_blank">
              HUD User, FY {SAFMR_YEAR} Small Area FMRs
            </a>
          </span>
          <a href="/rent-estimate" className="font-medium text-black underline underline-offset-4">
            Get a rent estimate for your {city} home →
          </a>
        </div>
      </div>
    </section>
  );
}
