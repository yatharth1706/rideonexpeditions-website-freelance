import { Section, SectionHeading } from "@/components/ui";
import { testimonials } from "@/lib/content";

export function Testimonials() {
  return (
    <Section className="border-t border-ink-line bg-ink-soft/40">
      <div className="container-page">
        <SectionHeading
          eyebrow="Riders"
          title="What they said after"
          className="mb-10 sm:mb-14"
        />

        {/* A swipeable, snapping row on phones; a plain grid from lg up. The
            negative margin lets cards bleed to the screen edge while scrolling,
            and the scroller is focusable so it also moves by keyboard. */}
        <div
          role="region"
          aria-label="Rider testimonials"
          tabIndex={0}
          className="no-scrollbar -mx-[clamp(1.125rem,5vw,3.5rem)] flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.125rem,5vw,3.5rem)] pb-2 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="flex w-[min(85vw,26rem)] shrink-0 snap-center flex-col rounded-2xl border border-ink-line bg-ink p-6 sm:p-8 lg:w-auto"
            >
              <span
                aria-hidden="true"
                className="font-display text-4xl leading-none text-ember/50"
              >
                &ldquo;
              </span>
              <blockquote className="mt-2 text-lead text-sand">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-ink-line pt-5 lg:mt-auto">
                <span className="block font-display text-base font-semibold tracking-[0.04em] uppercase">
                  {item.name}
                </span>
                <span className="mt-1 block text-sm text-sand-faint">
                  {item.detail}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-5 text-sm text-sand-faint lg:hidden">
          Swipe for more →
        </p>
      </div>
    </Section>
  );
}
