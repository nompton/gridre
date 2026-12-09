import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import GridWord from "@/components/GridWord";
import { getBrokerage } from "@/lib/brokerage";

export const metadata = {
  alternates: { canonical: "https://thegridre.com/contact" },
  title: "Contact",
  description: "Get in touch with GRID Real Estate. Property management, association management, investor services, buying and selling across the Oklahoma City and Tulsa metros.",
};

export default async function ContactPage() {
  // Phone, email and office address come from Atlas at build time.
  const b = await getBrokerage();
  return (
    <div>
      <Section as="h1" kicker="Contact" title="Let's talk">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm text-black/75 mb-6">
              Whether you're interested in property management, association management, investing, or buying and selling anywhere in the OKC and Tulsa metros, send a message and we'll follow up promptly.
            </p>
            <div className="mb-8 grid gap-2 sm:grid-cols-3">
              <a href="/manage#analysis" className="rounded-2xl border border-black/10 p-4 text-sm hover:border-black/30 transition">
                <div className="font-medium">Own a rental?</div>
                <div className="mt-1 text-black/60">Free rental analysis →</div>
              </a>
              <a href="/home-value" className="rounded-2xl border border-black/10 p-4 text-sm hover:border-black/30 transition">
                <div className="font-medium">Thinking of selling?</div>
                <div className="mt-1 text-black/60">See what it's worth →</div>
              </a>
              <a href="https://rentokc.com" className="rounded-2xl border border-black/10 p-4 text-sm hover:border-black/30 transition">
                <div className="font-medium">Looking to rent?</div>
                <div className="mt-1 text-black/60">Homes for rent ↗</div>
              </a>
            </div>
            <ContactForm />
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl border border-black/10 p-6">
              <div className="text-sm font-semibold tracking-tight">Contact details</div>
              <div className="mt-5 text-sm">
                <div className="text-black/60">phone</div>
                <a className="font-medium underline underline-offset-4 hover:text-black/70 transition" href={`tel:${b.phoneDigits}`}>{b.phone}</a>
              </div>
              <div className="mt-4 text-sm">
                <div className="text-black/60">email</div>
                <a className="font-medium underline underline-offset-4 hover:text-black/70 transition" href={`mailto:${b.email}`}>{b.email}</a>
              </div>
              <div className="mt-4 text-sm">
                <div className="text-black/60">address</div>
                <div className="mt-1">{b.street}</div>
                <div>{b.city}, {b.state} {b.zip}</div>
              </div>
            </div>
            <div className="rounded-2xl border border-black/10 p-6">
              <div className="text-sm font-semibold tracking-tight">What we help with</div>
              <ul className="mt-4 space-y-2 text-sm text-black/75">
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  Property management proposals
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  HOA and association management inquiries
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  Investment acquisition and portfolio strategy
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  Listing and selling homes across both metros
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  Buying, including investor acquisitions
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 text-black/30">+</span>
                  General questions about the Oklahoma market
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
