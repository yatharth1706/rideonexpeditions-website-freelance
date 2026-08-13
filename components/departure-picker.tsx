"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ExternalButton, WhatsAppIcon } from "@/components/ui";
import { departures, site } from "@/lib/content";
import { inr } from "@/lib/format";

/**
 * Price + fixed-departures panel from the expedition page.
 *
 * The design pins this as a 380px sticky sidebar. Under `lg` there is no room
 * for a sidebar, so it becomes a normal block above the itinerary — sticky
 * positioning is dropped rather than left to fight a one-column layout.
 */
export function DeparturePicker() {
  const router = useRouter();
  const [picked, setPicked] = useState(0);

  return (
    <div className="overflow-hidden rounded-[18px] border border-line-strong bg-ink-400">
      <div className="px-6 pt-6">
        <p className="flex flex-wrap items-baseline gap-2">
          <span className="text-[13px] text-mute-3">from</span>
          <span className="num text-[2.625rem]">{inr(39000)}</span>
          <span className="text-[13px] text-mute-3">/ person</span>
        </p>
        <p className="mt-1 text-[13px] text-mute-2">
          Solo rider on a Scram 411 · ₹5,000 booking amount confirms your seat
        </p>
      </div>

      <fieldset className="mt-5.5 px-6">
        <legend className="text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase">
          Fixed departures
        </legend>
        <div className="mt-3 flex flex-col gap-2">
          {departures.map((departure, index) => {
            const active = picked === index;
            return (
              <label
                key={departure.dates}
                className={`flex cursor-pointer items-center justify-between gap-3 rounded-[10px] border px-4 py-3 transition-colors ${
                  active ? "border-acid/50 bg-acid/10" : "border-line-strong hover:border-line-bright"
                }`}
              >
                <input
                  type="radio"
                  name="departure"
                  className="sr-only"
                  checked={active}
                  onChange={() => setPicked(index)}
                />
                <span>
                  <span className="block text-sm font-medium">{departure.dates}</span>
                  <span className="mt-0.5 block text-xs text-mute-2">{departure.seats}</span>
                </span>
                <span className={`shrink-0 text-xs font-semibold ${departure.tagColor}`}>
                  {departure.tag}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="px-6 pt-5.5 pb-6">
        <button
          type="button"
          onClick={() =>
            router.push(`/book?mode=tour&tour=spiti&departure=${picked}&step=2`)
          }
          className="flex min-h-12.5 w-full items-center justify-center rounded-[10px] bg-acid px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-acid-hi"
        >
          Reserve a seat
        </button>
        <ExternalButton href={site.whatsapp} className="mt-2.5 w-full">
          <WhatsAppIcon className="size-[15px]" />
          Ask on WhatsApp
        </ExternalButton>
        <p className="mt-4 text-center text-xs text-mute-3">
          Free cancellation up to 21 days before departure
        </p>
      </div>
    </div>
  );
}
