"use client";

import { useState } from "react";
import { itinerary } from "@/lib/content";

/** Day-by-day accordion. First day open, matching the design. */
export function ItineraryList() {
  const [open, setOpen] = useState(0);

  return (
    <div className="mt-5.5 overflow-hidden rounded-[14px] border border-line">
      {itinerary.map((day, index) => {
        const isOpen = open === index;
        return (
          <div
            key={day.num}
            className={`border-b border-line-soft last:border-b-0 ${isOpen ? "bg-ink-500" : ""}`}
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                aria-controls={`day-${day.num}`}
                className="flex w-full items-center gap-4 px-4 py-4 text-left transition-colors hover:bg-white/3 sm:gap-4.5 sm:px-5.5"
              >
                <span
                  aria-hidden="true"
                  className={`num w-8 shrink-0 text-[22px] sm:w-10 ${
                    isOpen ? "text-acid" : "text-mute-5"
                  }`}
                >
                  {day.num}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-base font-semibold">
                    <span className="sr-only">Day {day.num}: </span>
                    {day.title}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-mute-2">{day.meta}</span>
                </span>
                <span aria-hidden="true" className="shrink-0 text-lg leading-none text-mute-3">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            {isOpen ? (
              <div
                id={`day-${day.num}`}
                className="max-w-180 px-4 pb-5 text-sm text-mute sm:pr-5.5 sm:pb-5.5 sm:pl-20"
              >
                {day.body}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
