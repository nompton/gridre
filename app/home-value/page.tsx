import Section from "@/components/Section";
import HomeValueAsk from "@/components/HomeValueAsk";
import BuyerAsk from "@/components/BuyerAsk";
import { getBrokerage } from "@/lib/brokerage";

export const metadata = {
  alternates: { canonical: "https://thegridre.com/home-value" },
  title: "What's Your Home Worth?",
  description:
    "Find out what your Oklahoma home is worth, across the OKC and Tulsa metros. Request a free, no-obligation home valuation from GRID Real Estate and we'll follow up with what it's worth in today's market.",
};

export default async function HomeValuePage() {
  const b = await getBrokerage();
  return (
    <div>
      <Section as="h1" kicker="Home value" title="What's your home worth?">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm text-black/75 mb-6">
              Enter your address for an instant estimate from recent recorded
              sales. Then a GRID agent can prepare a full, no-obligation
              valuation that accounts for your home&apos;s updates and condition.
            </p>
            <HomeValueAsk heading="Get your instant estimate" phone={b.phone} phoneDigits={b.phoneDigits} autoFromQuery />
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/10 p-6">
              <div className="text-sm font-semibold tracking-tight">
                Why ask GRID
              </div>
              <ul className="mt-4 space-y-2 text-sm text-black/75">
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  A real agent&apos;s read on your home, not just an algorithm
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  Recent comparable sales in your specific neighborhood
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  No obligation — helpful whether you sell now or later
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  Local expertise across the OKC and Tulsa metros
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-black/10 p-6">
              <div className="text-sm font-semibold tracking-tight">
                Prefer to talk?
              </div>
              <div className="mt-5 text-sm">
                <div className="text-black/60">phone</div>
                <a
                  className="font-medium underline underline-offset-4 hover:text-black/70 transition"
                  href={`tel:${b.phoneDigits}`}
                >
                  {b.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <section id="buy" className="scroll-mt-24 border-t border-black/10 bg-black/[0.02] py-14">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 md:grid-cols-2 md:items-start">
          <div>
            <div className="text-sm font-medium text-black/60">Buying next?</div>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">Selling one home and buying the next?</h2>
            <p className="mt-3 text-sm leading-7 text-black/70">
              Tell us where you&apos;d like to be and we&apos;ll send new listings as they hit the market, and plan the
              timing of your sale and purchase together.
            </p>
          </div>
          <BuyerAsk heading="Get new listings" phone={b.phone} phoneDigits={b.phoneDigits} />
        </div>
      </section>
    </div>
  );
}
