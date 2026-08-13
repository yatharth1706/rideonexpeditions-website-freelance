import { Reveal } from "@/components/reveal";
import { Section, SectionHeading } from "@/components/ui";
import { features } from "@/lib/content";

export function WhyUs() {
  return (
    <Section id="why-us">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Why ride with us"
          title="The unglamorous parts, handled"
          body="Anyone can put a route on a map. What separates a good expedition from a long day of waiting by the roadside is the support behind it."
        />

        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-ink-line bg-ink-line sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <li key={feature.title} className="bg-ink">
              <Reveal delay={(index % 3) * 80} className="h-full">
                <div className="flex h-full flex-col p-6 sm:p-7 lg:p-8">
                  <span
                    aria-hidden="true"
                    className="font-display text-sm font-semibold tracking-[0.18em] text-ember"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold sm:text-2xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sand-dim">{feature.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
