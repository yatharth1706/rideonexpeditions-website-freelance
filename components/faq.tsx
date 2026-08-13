import { Section, SectionHeading } from "@/components/ui";
import { faqs, site } from "@/lib/content";

export function Faq() {
  return (
    <Section id="faq">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Before you book"
              title="Questions we get asked"
              body="If yours is not here, call us. Someone who has ridden the route will pick up."
            />
            <a
              href={site.phoneHref}
              className="mt-6 inline-flex min-h-11 items-center font-display text-lg tracking-[0.06em] text-ember transition-colors hover:text-ember-bright"
            >
              {site.phone}
            </a>
          </div>

          {/* Native disclosure widgets: keyboard and screen-reader behaviour for
              free, and they work with JavaScript disabled. */}
          <div className="divide-y divide-ink-line border-t border-b border-ink-line">
            {faqs.map((faq) => (
              <details key={faq.q} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 font-display text-lg font-medium transition-colors hover:text-ember sm:text-xl [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0">{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="relative mt-1.5 size-4 shrink-0 text-ember"
                  >
                    <span className="absolute top-1/2 left-0 block h-0.5 w-4 -translate-y-1/2 rounded bg-current" />
                    <span className="absolute top-1/2 left-0 block h-0.5 w-4 -translate-y-1/2 rotate-90 rounded bg-current transition-transform duration-300 group-open:rotate-0" />
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-sand-dim">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
