import HomeValueAsk from "@/components/HomeValueAsk";
import BuyerAsk from "@/components/BuyerAsk";
import { getBrokerage } from "@/lib/brokerage";

// The two asks every city page ends with: what's my home worth (seller) and
// new listings (buyer), with the city prefilled. Phone comes from Atlas.
export default async function BuySellAsks({
  city,
  kicker,
  title,
  blurb,
}: {
  city?: string;
  kicker?: string;
  title?: string;
  blurb?: string;
}) {
  const b = await getBrokerage();
  const where = city || "Oklahoma";
  return (
    <section id="buy-sell" className="scroll-mt-20 border-y border-black/10 bg-black/[0.02] py-14">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 max-w-2xl">
          <div className="text-sm font-medium text-black/60">{kicker || `Buying or selling in ${where}`}</div>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
            {title || `Selling or buying a home in ${where}?`}
          </h2>
          <p className="mt-3 text-sm leading-7 text-black/70">
            {blurb ||
              `See what your home could sell for today, or get new ${city ? `${city} ` : ""}listings as they hit the market. A GRID agent follows up within one business day.`}
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <div id="home-value" className="scroll-mt-24">
            <HomeValueAsk city={city} phone={b.phone} phoneDigits={b.phoneDigits} />
          </div>
          <div id="buy" className="scroll-mt-24">
            <BuyerAsk city={city} phone={b.phone} phoneDigits={b.phoneDigits} />
          </div>
        </div>
      </div>
    </section>
  );
}
