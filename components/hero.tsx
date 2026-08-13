import Image from "next/image";
import { ButtonLink } from "@/components/ui";
import { hero } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      /* svh keeps the hero from overflowing behind mobile browser chrome; the
         min() cap stops it from becoming a void on tall desktop monitors. */
      className="relative flex min-h-[min(calc(100svh-4rem),52rem)] items-end overflow-hidden lg:min-h-[min(calc(100svh-5rem),56rem)]"
    >
      <Image
        src={hero.image}
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[62%_center] sm:object-center"
      />

      {/* Legibility scrims: vertical for the copy, a touch of side gradient on
          wide screens so the text edge doesn't float. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-ink via-ink/60 to-ink/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-linear-to-r from-ink/80 via-transparent to-transparent lg:block"
      />

      <div className="container-page relative w-full pb-12 pt-28 sm:pb-16 lg:pb-20">
        <p className="eyebrow text-ember">{hero.eyebrow}</p>

        <h1 className="mt-4 max-w-4xl text-hero uppercase sm:mt-5">
          {hero.titleLines.map((line, index) => (
            <span key={line} className="block">
              {index === hero.titleLines.length - 1 ? (
                <span className="text-ember">{line}</span>
              ) : (
                line
              )}
            </span>
          ))}
        </h1>

        <p className="mt-5 max-w-xl text-lead text-sand-dim sm:mt-6">
          {hero.body}
        </p>

        {/* Full-width stacked buttons on phones, inline from 480px up */}
        <div className="mt-8 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center sm:mt-10">
          <ButtonLink href={hero.primaryCta.href} className="w-full min-[480px]:w-auto">
            {hero.primaryCta.label}
          </ButtonLink>
          <ButtonLink
            href={hero.secondaryCta.href}
            variant="outline"
            className="w-full min-[480px]:w-auto"
          >
            {hero.secondaryCta.label}
          </ButtonLink>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-7 border-t border-sand/15 pt-7 sm:mt-14 sm:grid-cols-4 sm:gap-8">
          {hero.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-2xl leading-none font-semibold sm:text-3xl lg:text-4xl">
                  {stat.value}
                </span>
                <span className="mt-1.5 block text-xs text-sand-faint sm:text-sm">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
