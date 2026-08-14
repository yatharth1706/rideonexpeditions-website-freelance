import type { Metadata } from "next";
import Image from "next/image";
import { DeparturePicker } from "@/components/departure-picker";
import { ItineraryList } from "@/components/itinerary-list";
import { Check, Cross, SectionTitle } from "@/components/ui";
import {
  exclusions,
  inclusions,
  packing,
  pics,
  ridePricing,
  spitiFacts,
} from "@/lib/content";
import { inr } from "@/lib/format";

export const metadata: Metadata = {
  title: "Spiti Valley full circuit",
  description:
    "Eight days, 880 kilometres, four mountain passes. A fully supported Royal Enfield expedition from Bhuntar through Kinnaur, Spiti and Lahaul, from ₹39,000.",
};

export default function ExpeditionsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[min(62svh,28.75rem)] items-end overflow-hidden">
        <Image
          src={pics.kunzumStupas}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          quality={90}
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,.5)_0%,rgba(10,10,11,.32)_40%,rgba(10,10,11,.95)_100%)]"
        />
        <div className="container-page relative pt-24 pb-10">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-md bg-acid px-2.5 py-1.5 text-[10px] font-bold tracking-[.1em] text-ink uppercase">
              Guided expedition
            </span>
            <span className="rounded-md border border-danger/50 bg-danger/15 px-2.5 py-1.5 text-[10px] font-semibold tracking-[.1em] text-danger uppercase">
              Challenging
            </span>
          </div>
          <h1 className="display-heavy mt-4 max-w-205 text-hero">
            Spiti Valley full circuit
          </h1>
          <p className="mt-4 max-w-155 text-[17px] text-paper-soft">
            Eight days, 880 kilometres, four mountain passes. Bhuntar to Bhuntar
            through Kinnaur, Spiti and Lahaul.
          </p>
        </div>
      </section>

      <div className="container-page grid items-start gap-10 pt-11 lg:grid-cols-[1fr_23.75rem]">
        {/* The booking panel is the first thing a phone user should see; on
            desktop it returns to the design's right-hand sticky column. */}
        <div className="lg:sticky lg:top-25 lg:order-2">
          <DeparturePicker />
        </div>

        <div className="lg:order-1">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-line bg-line lg:grid-cols-4">
            {spitiFacts.map((fact) => (
              <div key={fact.label} className="bg-ink-500 px-5 py-4.5">
                <dt className="text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-[17px] font-semibold">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <SectionTitle className="mt-13 text-sub">Day by day</SectionTitle>
          <ItineraryList />

          {/* Pricing */}
          <SectionTitle className="mt-13 text-sub">Choose your ride</SectionTitle>
          <p className="mt-3 max-w-150 text-mute">
            The motorcycle, fuel and riding gear are part of the package — the
            price changes with the bike you pick.
          </p>

          {/* A three-column table cannot fit a phone. Below sm the same data is
              rendered as stacked cards; the table returns from sm up. */}
          <div className="mt-5.5 flex flex-col gap-3 sm:hidden">
            {ridePricing.map((row) => (
              <div key={row.bike} className="rounded-[14px] border border-line bg-ink-800 p-5">
                <p className="text-base font-semibold">{row.bike}</p>
                <p className="mt-1 text-[13px] text-mute-2">{row.note}</p>
                <dl className="mt-4 flex gap-8">
                  <div>
                    <dt className="text-[10px] font-semibold tracking-[.12em] text-mute-3 uppercase">
                      Solo rider
                    </dt>
                    <dd className="num mt-1 text-2xl text-acid">{inr(row.solo)}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold tracking-[.12em] text-mute-3 uppercase">
                      Couple rider
                    </dt>
                    <dd className="num mt-1 text-2xl">{inr(row.couple)}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-5.5 hidden overflow-hidden rounded-[14px] border border-line sm:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-ink-500">
                  <th
                    scope="col"
                    className="px-5 py-3.5 text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase"
                  >
                    Motorcycle
                  </th>
                  <th
                    scope="col"
                    className="border-l border-line px-5 py-3.5 text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase"
                  >
                    Solo rider
                  </th>
                  <th
                    scope="col"
                    className="border-l border-line px-5 py-3.5 text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase"
                  >
                    Couple rider
                  </th>
                </tr>
              </thead>
              <tbody>
                {ridePricing.map((row) => (
                  <tr key={row.bike} className="border-t border-line-soft bg-ink-800">
                    <th scope="row" className="w-[46%] px-5 py-4.5 font-normal">
                      <span className="block text-base font-semibold">{row.bike}</span>
                      <span className="mt-1 block text-[13px] text-mute-2">{row.note}</span>
                    </th>
                    <td className="num border-l border-line-soft px-5 py-4.5 text-2xl text-acid">
                      {inr(row.solo)}
                    </td>
                    <td className="num border-l border-line-soft px-5 py-4.5 text-2xl">
                      {inr(row.couple)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3.5 text-[13px] text-mute-3">
            All prices per person. ₹5,000 booking amount per person is
            non-refundable; ₹10,000 security deposit per motorcycle is returned
            after inspection.
          </p>

          {/* Inclusions */}
          <div className="mt-13 grid gap-5 md:grid-cols-2">
            <section className="rounded-2xl border border-line bg-ink-700 px-6.5 py-7">
              <h2 className="text-[13px] font-semibold tracking-[.1em] text-acid uppercase">
                What&rsquo;s included
              </h2>
              <ul className="mt-4.5 flex flex-col gap-2.75">
                {inclusions.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-paper-dim">
                    <Check className="mt-0.75 size-4 shrink-0 text-acid" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-line bg-ink-700 px-6.5 py-7">
              <h2 className="text-[13px] font-semibold tracking-[.1em] text-mute-2 uppercase">
                Not included
              </h2>
              <ul className="mt-4.5 flex flex-col gap-2.75">
                {exclusions.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm text-mute">
                    <Cross className="mt-0.75 size-4 shrink-0 text-mute-4" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Packing */}
          <SectionTitle className="mt-13 text-sub">What to pack</SectionTitle>
          <ul className="mt-5.5 grid gap-x-7 gap-y-3 rounded-2xl border border-line bg-ink-700 px-6.5 py-7 sm:grid-cols-2">
            {packing.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm text-paper-dim">
                <span aria-hidden="true" className="mt-2 size-1.25 shrink-0 rounded-full bg-acid" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
