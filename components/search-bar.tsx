"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { ArrowRight } from "@/components/ui";
import { bikes, tours } from "@/lib/content";

type Mode = "rent" | "tour";

const fieldLabel =
  "block text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase";
/* min-h-11 keeps each control at a 44px touch target; the design's 32px rows
   are fine with a mouse but not a thumb. */
const fieldInput =
  "mt-1 min-h-11 w-full cursor-pointer appearance-none border-0 bg-transparent p-0 text-base font-medium text-paper outline-none";

/**
 * The availability bar under the hero.
 *
 * The design lays this out as one five-column row, which is unusable under
 * about 900px — the fields collapse and "Drop-off" clips off screen. Here it
 * stacks to one column on phones, two from `sm`, and becomes the design's
 * single row from `xl`.
 */
export function SearchBar() {
  const router = useRouter();
  const id = useId();
  const [mode, setMode] = useState<Mode>("rent");
  const [item, setItem] = useState(bikes[0].name);
  const [start, setStart] = useState("2026-07-11");
  const [end, setEnd] = useState("2026-07-18");
  const [riders, setRiders] = useState("2");

  const options = mode === "tour" ? tours.map((t) => t.name) : bikes.map((b) => b.name);

  const switchMode = (next: Mode) => {
    setMode(next);
    setItem(next === "tour" ? tours[0].name : bikes[0].name);
  };

  const search = () => {
    const params = new URLSearchParams({ mode, start, end, riders });
    if (mode === "tour") {
      const tour = tours.find((t) => t.name === item);
      if (tour) params.set("tour", tour.id);
    } else {
      const bike = bikes.find((b) => b.name === item);
      if (bike) params.set("bike", bike.id);
    }
    router.push(`/book?${params.toString()}`);
  };

  return (
    <div className="container-page relative z-5 pt-11">
      <div className="overflow-hidden rounded-[18px] border border-line-strong bg-ink-400 shadow-[0_24px_60px_rgba(0,0,0,.5)]">
        {/* Tabs */}
        <div role="tablist" aria-label="What are you booking?" className="flex border-b border-line-soft">
          {(
            [
              { key: "rent", label: "Rent a bike" },
              { key: "tour", label: "Join an expedition" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              role="tab"
              type="button"
              aria-selected={mode === tab.key}
              onClick={() => switchMode(tab.key)}
              className={`min-h-13 flex-1 border-b-2 px-4 text-[13px] font-semibold tracking-[.08em] uppercase transition-colors sm:flex-none sm:px-6.5 ${
                mode === tab.key
                  ? "border-acid text-paper"
                  : "border-transparent text-mute-2 hover:text-paper"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-[1.3fr_1fr_1fr_.7fr_auto] xl:items-stretch">
          <div className="border-b border-line-soft px-5 py-4 sm:border-r xl:border-b-0">
            <label htmlFor={`${id}-item`} className={fieldLabel}>
              {mode === "tour" ? "Expedition" : "Bike"}
            </label>
            <div className="relative">
              <select
                id={`${id}-item`}
                value={item}
                onChange={(event) => setItem(event.target.value)}
                className={`${fieldInput} pr-6`}
              >
                {options.map((option) => (
                  <option key={option} value={option} className="bg-ink-400">
                    {option}
                  </option>
                ))}
              </select>
              <Caret />
            </div>
          </div>

          <div className="border-b border-line-soft px-5 py-4 xl:border-r xl:border-b-0">
            <label htmlFor={`${id}-start`} className={fieldLabel}>
              {mode === "tour" ? "Preferred departure" : "Pick-up"}
            </label>
            <input
              id={`${id}-start`}
              type="date"
              value={start}
              onChange={(event) => setStart(event.target.value)}
              className={fieldInput}
            />
          </div>

          <div className="border-b border-line-soft px-5 py-4 sm:border-r xl:border-b-0">
            <label htmlFor={`${id}-end`} className={fieldLabel}>
              {mode === "tour" ? "Expected return" : "Drop-off"}
            </label>
            <input
              id={`${id}-end`}
              type="date"
              value={end}
              onChange={(event) => setEnd(event.target.value)}
              className={fieldInput}
            />
          </div>

          <div className="border-b border-line-soft px-5 py-4 xl:border-r xl:border-b-0">
            <label htmlFor={`${id}-riders`} className={fieldLabel}>
              Riders
            </label>
            <div className="relative">
              <select
                id={`${id}-riders`}
                value={riders}
                onChange={(event) => setRiders(event.target.value)}
                className={`${fieldInput} pr-6`}
              >
                {["1", "2", "3", "4", "6"].map((n) => (
                  <option key={n} value={n} className="bg-ink-400">
                    {n === "6" ? "6+" : n}
                  </option>
                ))}
              </select>
              <Caret />
            </div>
          </div>

          <div className="p-3.5 sm:col-span-2 xl:col-span-1">
            <button
              type="button"
              onClick={search}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-acid px-6 text-sm font-semibold text-ink transition-colors hover:bg-acid-hi xl:h-full xl:min-w-50"
            >
              Check availability
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>

      <p className="mt-3.5 text-[13px] text-mute-3">
        {mode === "tour"
          ? "Fixed departures July–September 2026 · ₹8,000 deposit holds your seat"
          : "Unlimited kilometres · helmets and luggage included · pick-up from Bhuntar workshop"}
      </p>
    </div>
  );
}

function Caret() {
  return (
    <svg
      viewBox="0 0 12 8"
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 right-0 w-3 -translate-y-1/2 text-mute-3"
    >
      <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}
