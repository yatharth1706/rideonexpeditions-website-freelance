"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { bikes, fleetFilters } from "@/lib/content";
import { inr } from "@/lib/format";

export function FleetGrid() {
  const [filter, setFilter] = useState<string>("all");
  const visible = bikes.filter((bike) => filter === "all" || bike.cat === filter);

  return (
    <>
      {/* Chips scroll rather than wrap so they stay on one line on a phone */}
      <div
        role="group"
        aria-label="Filter bikes"
        className="no-scrollbar bleed-x mt-9 flex gap-2 overflow-x-auto pb-1"
      >
        {fleetFilters.map((chip) => {
          const active = filter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => setFilter(chip.id)}
              aria-pressed={active}
              className={`min-h-10 shrink-0 rounded-full border px-4 text-[13px] font-medium transition-colors ${
                active
                  ? "border-acid bg-acid text-ink"
                  : "border-line-bright text-paper-soft hover:border-acid hover:text-acid"
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((bike) => (
          <li
            key={bike.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-line bg-ink-600"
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
              <span className="absolute top-3 right-3 rounded-md border border-line-bright bg-ink/80 px-2.5 py-1 text-[10px] font-semibold tracking-[.08em] text-paper-soft uppercase">
                {bike.avail}
              </span>
            </div>

            <div className="flex flex-1 flex-col px-5 pt-5 pb-5.5">
              <h2 className="text-[19px] font-semibold">{bike.name}</h2>

              <dl className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-[10px] border border-line bg-line">
                {[
                  { label: "Engine", value: bike.cc },
                  { label: "Weight", value: bike.weight },
                  { label: "Best for", value: bike.bestFor },
                ].map((spec) => (
                  <div key={spec.label} className="bg-ink-500 px-3 py-2.5">
                    <dt className="text-[10px] tracking-[.1em] text-mute-3 uppercase">
                      {spec.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 text-sm text-mute">{bike.blurb}</p>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
                <div>
                  <p>
                    <span className="num text-[2rem] text-acid">{inr(bike.rate)}</span>
                    <span className="text-[13px] text-mute-2"> / day</span>
                  </p>
                  <p className="text-xs text-mute-3">
                    {inr(Math.round(bike.rate * 6.3))} for 7 days
                  </p>
                </div>
                <Link
                  href={`/book?bike=${bike.id}&step=2`}
                  className="inline-flex min-h-11 items-center rounded-lg border border-acid/40 bg-acid/15 px-4.5 text-[13px] font-semibold text-acid transition-colors hover:bg-acid hover:text-ink"
                  aria-label={`Reserve the ${bike.name}`}
                >
                  Reserve
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
