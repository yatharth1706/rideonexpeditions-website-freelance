import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { expeditions, type Expedition } from "@/lib/content";

const difficultyStyles: Record<Expedition["difficulty"], string> = {
  Moderate: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  Challenging: "border-gold/40 bg-gold/10 text-gold",
  Expert: "border-ember/40 bg-ember/10 text-ember-bright",
};

function ExpeditionCard({ expedition }: { expedition: Expedition }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-line bg-ink-soft transition-colors duration-300 hover:border-sand/25">
      <div className="relative aspect-4/3 overflow-hidden">
        <Image
          src={expedition.image}
          alt={`${expedition.name} — ${expedition.region}`}
          fill
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink-soft/95 via-ink-soft/15 to-transparent"
        />

        <div className="absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2 sm:inset-x-4 sm:top-4">
          <span className="rounded-full bg-ink/70 px-3 py-1 font-display text-[0.6875rem] tracking-[0.14em] text-sand uppercase backdrop-blur-sm">
            {expedition.season}
          </span>
          <span
            className={`rounded-full border px-3 py-1 font-display text-[0.6875rem] tracking-[0.14em] uppercase backdrop-blur-sm ${difficultyStyles[expedition.difficulty]}`}
          >
            {expedition.difficulty}
          </span>
        </div>

        {expedition.featured ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-ember px-3 py-1 font-display text-[0.6875rem] tracking-[0.14em] text-ink uppercase sm:bottom-4 sm:left-4">
            Most booked
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="eyebrow text-sand-faint">{expedition.region}</p>
        <h3 className="mt-2 text-title">{expedition.name}</h3>

        <dl className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-sand-dim">
          <div className="flex gap-1.5">
            <dt className="sr-only">Duration</dt>
            <dd>{expedition.days} days</dd>
          </div>
          <span aria-hidden="true" className="text-ink-line">
            |
          </span>
          <div className="flex gap-1.5">
            <dt className="sr-only">Distance</dt>
            <dd>{expedition.distanceKm.toLocaleString("en-IN")} km</dd>
          </div>
        </dl>

        <p className="mt-4 text-sand-dim">{expedition.blurb}</p>

        <ul className="mt-5 mb-6 flex flex-wrap gap-2">
          {expedition.highlights.map((highlight) => (
            <li
              key={highlight}
              className="rounded-full border border-ink-line px-3 py-1 text-xs text-sand-dim sm:text-[0.8125rem]"
            >
              {highlight}
            </li>
          ))}
        </ul>

        {/* mt-auto pins price and CTA to the bottom so cards in a row line up */}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-ink-line pt-5 min-[480px]:flex-nowrap">
          <p>
            <span className="block text-xs text-sand-faint uppercase">From</span>
            <span className="font-display text-xl font-semibold sm:text-2xl">
              {expedition.priceFrom}
            </span>
            <span className="ml-1 text-sm text-sand-faint">/ rider</span>
          </p>
          <ButtonLink
            href="#contact"
            variant="outline"
            className="px-5"
            aria-label={`Enquire about ${expedition.name}`}
          >
            Enquire
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}

export function Expeditions() {
  return (
    <Section id="expeditions" className="scroll-mt-20">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Departures 2026"
            title="Six routes, run properly"
            body="Every itinerary below is ridden by our own captains before a seat goes on sale. Pick one, or tell us what you have in mind and we will build it."
          />
          <ButtonLink
            href="#contact"
            variant="outline"
            className="w-full shrink-0 min-[480px]:w-auto"
          >
            Request full itineraries
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {expeditions.map((expedition, index) => (
            <Reveal key={expedition.slug} delay={(index % 3) * 90} className="h-full">
              <ExpeditionCard expedition={expedition} />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
