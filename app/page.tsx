import Image from "next/image";
import Link from "next/link";
import { HeroSlider } from "@/components/hero-slider";
import { SearchBar } from "@/components/search-bar";
import {
  ArrowRight,
  ButtonLink,
  Eyebrow,
  SectionTitle,
  StatBand,
} from "@/components/ui";
import {
  bikes,
  homeStrip,
  pics,
  reviews,
  site,
  spitiFacts,
  stats,
  tours,
  whyItems,
} from "@/lib/content";
import { inr } from "@/lib/format";

export default function HomePage() {
  const homeBikes = bikes.slice(0, 3);
  const otherTours = tours.slice(1);

  return (
    <>
      <HeroSlider />
      <SearchBar />

      {/* Stats */}
      <section className="container-page pt-18">
        <StatBand items={stats} />
      </section>

      {/* Fleet preview */}
      <section className="container-page pt-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <div>
            <Eyebrow>The fleet</Eyebrow>
            <SectionTitle className="mt-3">Bikes serviced for these roads</SectionTitle>
            <p className="mt-3.5 max-w-130 text-mute">
              Every machine goes through a 22-point check before it leaves
              Bhuntar. Luggage, spares and a mechanic on call are included.
            </p>
          </div>
          <ButtonLink href="/fleet" variant="outline" className="shrink-0 max-sm:w-full">
            Full fleet &amp; rates
            <ArrowRight className="size-[15px]" />
          </ButtonLink>
        </div>

        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {homeBikes.map((bike) => (
            <li key={bike.id}>
              <Link
                href={`/book?bike=${bike.id}&step=2`}
                className="group block overflow-hidden rounded-2xl border border-line bg-ink-600 transition-colors hover:border-acid/45"
              >
                <div className="relative aspect-16/10 bg-ink-300 sm:aspect-3/2">
                  <Image
                    src={bike.pic}
                    alt={bike.name}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 rounded-md border border-line-bright bg-ink/80 px-2.5 py-1 text-[10px] font-semibold tracking-[.1em] uppercase">
                    {bike.tag}
                  </span>
                </div>
                <div className="px-5 pt-4.5 pb-5">
                  <p className="text-[17px] font-semibold">{bike.name}</p>
                  <p className="mt-1 text-[13px] text-mute-2">{bike.spec}</p>
                  <div className="mt-4 flex items-end justify-between gap-3">
                    <p>
                      <span className="num text-3xl text-acid">{inr(bike.rate)}</span>
                      <span className="text-[13px] text-mute-2"> / day</span>
                    </p>
                    <span className="text-xs font-medium text-acid">Reserve →</span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Flagship expedition */}
      <section className="container-page pt-27">
        <div className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-ink-600 lg:flex-row lg:items-stretch">
          <div className="relative aspect-4/3 lg:aspect-auto lg:min-h-130 lg:flex-[1.05]">
            <Image
              src={pics.kunzumPassRider}
              alt="Spiti — Kunzum Pass"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              quality={90}
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5 flex gap-2">
              <span className="rounded-md bg-acid px-2.5 py-1.5 text-[10px] font-bold tracking-[.1em] text-ink uppercase">
                Flagship
              </span>
              <span className="rounded-md border border-line-bright bg-ink/80 px-2.5 py-1.5 text-[10px] font-semibold tracking-[.1em] uppercase">
                8 seats left
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-10 lg:flex-1 lg:p-11">
            <Eyebrow>Flagship expedition</Eyebrow>
            <SectionTitle className="mt-3 text-sub">Spiti Valley full circuit</SectionTitle>
            <p className="mt-3.5 text-mute">
              Bhuntar → Narkanda → Chitkul → Kalpa → Tabo → Kaza → Chandratal →
              Manali. Eight days across Kinnaur, Spiti and Lahaul with a lead
              captain, backup vehicle and oxygen on board.
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
              {spitiFacts.map((fact) => (
                <div key={fact.label} className="bg-ink-500 px-4.5 py-4">
                  <dt className="text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-base font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
              <ButtonLink href="/expeditions" className="max-sm:w-full">
                View itinerary
                <ArrowRight />
              </ButtonLink>
              <p className="flex items-baseline gap-2">
                <span className="text-[13px] text-mute-3">from</span>
                <span className="num text-4xl">{inr(39000)}</span>
                <span className="text-[13px] text-mute-3">/ rider</span>
              </p>
            </div>
          </div>
        </div>

        <ul className="mt-5 grid gap-5 md:grid-cols-2">
          {otherTours.map((tour) => (
            <li key={tour.id}>
              <Link
                href="/expeditions"
                className="grid grid-cols-[7.5rem_1fr] overflow-hidden rounded-2xl border border-line bg-ink-600 transition-colors hover:border-acid/45 sm:grid-cols-[11.25rem_1fr]"
              >
                <div className="relative min-h-37.5">
                  {tour.src ? (
                    <Image
                      src={tour.src}
                      alt={tour.name}
                      fill
                      sizes="(min-width: 640px) 180px, 120px"
                      className="object-cover"
                    />
                  ) : null}
                </div>
                <div className="px-5 py-5">
                  <p className="text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase">
                    {tour.meta}
                  </p>
                  <p className="mt-1.5 text-lg font-semibold">{tour.name}</p>
                  <p className="mt-3 flex items-baseline gap-1.5">
                    <span className="num text-2xl text-acid">{inr(tour.price)}</span>
                    <span className="text-xs text-mute-2">/ rider</span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Why us */}
      <section className="container-page pt-27">
        <Eyebrow>Why ride with us</Eyebrow>
        <SectionTitle className="mt-3">Local outfit, not a booking site</SectionTitle>
        <ul className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyItems.map((item) => (
            <li
              key={item.num}
              className="rounded-2xl border border-line bg-ink-700 px-6 pt-7 pb-7.5"
            >
              <span className="num block text-[15px] tracking-[.1em] text-acid">
                {item.num}
              </span>
              <h3 className="mt-4.5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2.5 text-sm text-mute">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Reviews */}
      <section className="container-page pt-27">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <SectionTitle>Riders, in their words</SectionTitle>
          <p className="shrink-0 text-sm text-mute">
            <span className="font-semibold text-acid">4.9 / 5</span> · 214 Google
            reviews
          </p>
        </div>

        {/* Swipeable on phones, three-up from lg — matching the design */}
        <ul className="no-scrollbar bleed-x mt-9 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0">
          {reviews.map((review) => (
            <li
              key={review.name}
              className="flex w-[min(84vw,24rem)] shrink-0 snap-center flex-col gap-4.5 rounded-2xl border border-line bg-ink-700 px-6.5 py-7 lg:w-auto"
            >
              <p aria-label="Rated 5 out of 5" className="text-[13px] tracking-[.18em] text-acid">
                ★★★★★
              </p>
              <p className="text-[15px] text-paper-dim">{review.quote}</p>
              <div className="mt-auto flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-full bg-acid text-sm font-semibold text-ink"
                >
                  {review.initial}
                </span>
                <span>
                  <span className="block text-sm font-medium">{review.name}</span>
                  <span className="block text-xs text-mute-3">{review.trip}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Gallery strip */}
      <section className="container-page pt-27">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <SectionTitle>From the road</SectionTitle>
          <ButtonLink href="/gallery" variant="outline" className="shrink-0 max-sm:w-full">
            Open gallery
            <ArrowRight className="size-[15px]" />
          </ButtonLink>
        </div>

        {/* Design runs a 2fr/1fr/1fr mosaic with two 170px rows. Below lg that
            becomes an even two-up grid so no tile ends up letterbox-thin. */}
        <ul className="mt-8 grid grid-cols-2 gap-3.5 lg:grid-cols-[2fr_1fr_1fr] lg:grid-rows-[10.625rem_10.625rem]">
          {homeStrip.map((item, index) => (
            <li
              key={item.src}
              className={`relative overflow-hidden rounded-[14px] ${
                item.tall ? "col-span-2 aspect-3/2 lg:col-span-1 lg:row-span-2" : "aspect-4/3"
              } lg:aspect-auto`}
            >
              <Image
                src={item.src}
                alt={item.label}
                fill
                sizes="(min-width: 1024px) 25vw, 47vw"
                loading={index === 0 ? undefined : "lazy"}
                className="object-cover"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Closing CTA */}
      <section className="container-page pt-27">
        <div className="flex flex-col gap-8 rounded-[20px] bg-acid px-6 py-10 text-ink sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:justify-between lg:px-13">
          <div>
            <h2 className="display-heavy text-section leading-[.95]">
              Bhuntar to the high passes.
              <br />
              Keys are ready.
            </h2>
            <p className="mt-3.5 max-w-140 text-base text-ink/72">
              Tell us your dates. We&rsquo;ll confirm the bike, the paperwork and
              the permits within a day.
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3">
            <ButtonLink href="/book" variant="onAcid">
              Start a booking
            </ButtonLink>
            <a
              href={site.phoneHref}
              className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-ink/30 px-6 text-[15px] font-semibold text-ink transition-colors hover:border-ink"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
