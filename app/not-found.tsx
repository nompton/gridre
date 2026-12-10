import { getBrokerage } from "@/lib/brokerage";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

// Old links, typos and stale ads land here: give them the site's main asks
// instead of a dead end.
const routes = [
  { href: "/home-value", title: "What's my home worth?", body: "Instant estimate from recent recorded sales." },
  { href: "/manage#analysis", title: "Own a rental?", body: "Free rental analysis and a management proposal." },
  { href: "https://rentokc.com", title: "Looking to rent?", body: "Homes for rent across the OKC metro." },
  { href: "/buy-sell#buy", title: "Buying a home?", body: "New listings sent as they hit the market." },
  { href: "/associations#proposal", title: "HOA board?", body: "Association management proposals." },
  { href: "/invest#talk", title: "Investing?", body: "Talk through the numbers with GRID." },
];

export default async function NotFound() {
  const b = await getBrokerage();
  return (
    <section className="py-20">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-sm font-medium text-black/50">Page not found</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight md:text-4xl">That page has moved or no longer exists.</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-black/70">
          Here&apos;s where most people are headed. Or call or text{" "}
          <a className="font-medium underline underline-offset-4" href={`tel:${b.phoneDigits}`}>{b.phone}</a> and we&apos;ll point you the right way.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {routes.map((r) => (
            <a key={r.href} href={r.href} className="rounded-2xl border border-black/10 p-5 text-sm hover:border-black/30 transition">
              <div className="font-semibold">{r.title}</div>
              <div className="mt-1 text-black/60">{r.body}</div>
            </a>
          ))}
        </div>
        <div className="mt-8">
          <a href="/" className="text-sm font-medium underline underline-offset-4">Go to the home page</a>
        </div>
      </div>
    </section>
  );
}
