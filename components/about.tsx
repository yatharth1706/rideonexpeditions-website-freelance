import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { ButtonLink, Section } from "@/components/ui";
import { about } from "@/lib/content";

export function About() {
  return (
    <Section id="about" className="border-t border-ink-line bg-ink-soft/40">
      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image sits first on mobile so the section opens on something
              visual, and moves right on desktop. */}
          <Reveal className="lg:order-2">
            <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-ink-line sm:aspect-3/2 lg:aspect-6/7">
              <Image
                src={about.image}
                alt={about.imageAlt}
                fill
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal className="lg:order-1">
            <p className="eyebrow text-ember">{about.eyebrow}</p>
            <h2 className="mt-3 text-display sm:mt-4">{about.title}</h2>

            <div className="mt-5 space-y-4 text-lead text-sand-dim sm:mt-6">
              {about.body.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid gap-6 border-t border-ink-line pt-7 min-[420px]:grid-cols-3 sm:mt-10">
              {about.credentials.map((item) => (
                <div key={item.label}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd>
                    <span className="block font-display text-3xl leading-none font-semibold text-ember sm:text-4xl">
                      {item.value}
                    </span>
                    <span className="mt-2 block text-sm text-sand-faint">
                      {item.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>

            <ButtonLink
              href="#contact"
              variant="outline"
              className="mt-8 w-full min-[480px]:w-auto"
            >
              Talk to a road captain
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
