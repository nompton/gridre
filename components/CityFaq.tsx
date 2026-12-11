// Visible FAQ for a page (city pages, Atlas pages), rendered from the same FAQPage data the page
// gives search engines — so what Google reads and what owners see never drift
// apart (Google ignores FAQ markup that isn't shown on the page).
type FaqSchema = { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };

export default function CityFaq({ title, schema }: { title: string; schema: FaqSchema }) {
  return (
    <section className="border-y border-black/10 py-14">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8">
          <div className="text-sm font-medium text-black/60">Common questions</div>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        </div>
        <div className="divide-y divide-black/10">
          {schema.mainEntity.map((q) => (
            <details key={q.name} className="group py-5">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold tracking-tight marker:content-none">
                {q.name}
                <span className="shrink-0 text-black/40 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-black/70">{q.acceptedAnswer.text}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
