"use client";

import { useSearchParams } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { fieldClass, labelClass } from "@/components/contact-form";
import { ArrowRight, Button, Check, Eyebrow } from "@/components/ui";
import {
  addons as addonList,
  bikes,
  departures,
  experienceLevels,
  tours,
} from "@/lib/content";
import { daysBetween, inr } from "@/lib/format";

type Mode = "rent" | "tour";

const STEP_LABELS = ["Ride", "Dates", "Details"];
const STEP_HEADINGS = ["Pick your ride", "Dates and extras", "Rider details"];

export function BookingFlow() {
  const params = useSearchParams();
  const id = useId();

  // Deep links from the fleet cards and the search bar prefill the flow:
  // /book?bike=h450&step=2, /book?mode=tour&tour=spiti, …
  const [mode, setMode] = useState<Mode>(params.get("mode") === "tour" ? "tour" : "rent");
  const [pickedBike, setPickedBike] = useState(
    bikes.find((b) => b.id === params.get("bike"))?.id ?? bikes[0].id,
  );
  const [pickedTour, setPickedTour] = useState(
    tours.find((t) => t.id === params.get("tour"))?.id ?? tours[0].id,
  );
  const [departure, setDeparture] = useState(Number(params.get("departure")) || 0);
  const [start, setStart] = useState(params.get("start") ?? "2026-07-11");
  const [end, setEnd] = useState(params.get("end") ?? "2026-07-18");
  const [riders, setRiders] = useState(Number(params.get("riders")) || 2);
  const [picked, setPicked] = useState<string[]>(["gear"]);
  const [step, setStep] = useState(() => {
    const requested = Number(params.get("step"));
    return requested >= 1 && requested <= 3 ? requested : 1;
  });
  const [done, setDone] = useState(false);

  const isTour = mode === "tour";
  const bike = bikes.find((b) => b.id === pickedBike) ?? bikes[0];
  const tour = tours.find((t) => t.id === pickedTour) ?? tours[0];
  const days = daysBetween(start, end);

  const total = useMemo(() => {
    if (isTour) return tour.price * riders;
    const perDayAddons = addonList
      .filter((addon) => picked.includes(addon.id))
      .reduce((sum, addon) => sum + addon.perDay, 0);
    return (bike.rate + perDayAddons) * days * riders;
  }, [isTour, tour.price, bike.rate, picked, days, riders]);

  const summaryLines = isTour
    ? [
        { label: "Departure", value: departures[departure].dates },
        { label: "Riders", value: `${riders} ${riders > 1 ? "riders" : "rider"}` },
        { label: "Per rider", value: inr(tour.price) },
      ]
    : [
        { label: "Dates", value: `${start} → ${end}` },
        { label: "Duration", value: `${days} ${days > 1 ? "days" : "day"}` },
        { label: "Riders", value: String(riders) },
        { label: "Day rate", value: inr(bike.rate) },
        { label: "Add-ons", value: picked.length ? `${picked.length} selected` : "None" },
      ];

  if (done) {
    return (
      <div className="rounded-[20px] border border-acid/30 bg-ink-700 px-6 py-16 text-center sm:px-14 sm:py-18">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-acid">
          <Check className="size-7 text-ink" />
        </span>
        <h1 className="display-heavy mt-6 text-section">Request sent</h1>
        <p className="mx-auto mt-3.5 max-w-120 text-mute">
          {isTour
            ? `We've got your seat request for ${tour.name}. Someone will call within a day to confirm and send the deposit link.`
            : `We've got your request for the ${bike.name}. Someone will confirm the bike and paperwork within a day.`}
        </p>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => {
            setDone(false);
            setStep(1);
          }}
        >
          Make another booking
        </Button>
      </div>
    );
  }

  return (
    <>
      <Eyebrow>Booking</Eyebrow>
      <h1 className="display-heavy mt-3 text-page">{STEP_HEADINGS[step - 1]}</h1>

      {/* Step indicator */}
      <ol className="mt-8 flex items-center gap-2 sm:gap-3">
        {STEP_LABELS.map((label, index) => {
          const n = index + 1;
          const reached = step >= n;
          return (
            <li key={label} className="flex flex-1 items-center gap-2 sm:gap-3">
              <span
                aria-hidden="true"
                className={`flex size-7.5 shrink-0 items-center justify-center rounded-full border text-[13px] font-semibold ${
                  reached ? "border-acid bg-acid text-ink" : "border-line-bright text-mute-3"
                }`}
              >
                {n}
              </span>
              <span
                className={`text-[13px] font-medium ${reached ? "text-paper" : "text-mute-3"}`}
              >
                <span className="sr-only">Step {n}: </span>
                {label}
              </span>
              <span aria-hidden="true" className="h-px min-w-2 flex-1 bg-line-strong" />
            </li>
          );
        })}
      </ol>

      <div className="mt-8 grid items-start gap-7 lg:grid-cols-[1fr_21.25rem]">
        <div className="rounded-[18px] border border-line bg-ink-700 px-5 py-7 sm:px-7.5 sm:py-8">
          {step === 1 ? (
            <div>
              <p className="text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase">
                What are you booking?
              </p>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                {(
                  [
                    { key: "rent", title: "Self-drive rental", note: "Take a bike, make your own route" },
                    { key: "tour", title: "Guided expedition", note: "Captain, backup vehicle, fixed dates" },
                  ] as const
                ).map((option) => {
                  const active = mode === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setMode(option.key)}
                      aria-pressed={active}
                      className={`rounded-xl border p-5 text-left transition-colors ${
                        active
                          ? "border-acid/50 bg-acid/10"
                          : "border-line-strong bg-ink-400 hover:border-line-bright"
                      }`}
                    >
                      <span className="block text-base font-semibold">{option.title}</span>
                      <span className="mt-1 block text-[13px] text-mute-2">{option.note}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-7.5 text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase">
                {isTour ? "Choose an expedition" : "Choose a bike"}
              </p>
              <div className="mt-3.5 flex flex-col gap-2.5">
                {(isTour ? tours : bikes).map((option) => {
                  const active = isTour ? pickedTour === option.id : pickedBike === option.id;
                  const isTourOption = "meta" in option;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() =>
                        isTour ? setPickedTour(option.id) : setPickedBike(option.id)
                      }
                      aria-pressed={active}
                      className={`flex flex-wrap items-center gap-x-4 gap-y-1 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                        active
                          ? "border-acid/50 bg-acid/10"
                          : "border-line-strong bg-ink-400 hover:border-line-bright"
                      }`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-semibold">{option.name}</span>
                        <span className="mt-0.5 block text-xs text-mute-2">
                          {isTourOption ? option.meta : option.spec}
                        </span>
                      </span>
                      <span className="text-[15px] font-semibold text-acid">
                        {isTourOption
                          ? inr(option.price)
                          : `${inr(option.rate)} / day`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${id}-start`} className={labelClass}>
                    {isTour ? "Preferred departure" : "Pick-up date"}
                  </label>
                  <input
                    id={`${id}-start`}
                    type="date"
                    value={start}
                    onChange={(event) => setStart(event.target.value)}
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-end`} className={labelClass}>
                    {isTour ? "Expected return" : "Drop-off date"}
                  </label>
                  <input
                    id={`${id}-end`}
                    type="date"
                    value={end}
                    onChange={(event) => setEnd(event.target.value)}
                    className={fieldClass}
                  />
                </div>
              </div>

              {isTour ? (
                <fieldset className="mt-5">
                  <legend className={labelClass}>Departure</legend>
                  <div className="mt-2 flex flex-col gap-2">
                    {departures.map((option, index) => (
                      <label
                        key={option.dates}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-[10px] border px-4 py-3 transition-colors ${
                          departure === index
                            ? "border-acid/50 bg-acid/10"
                            : "border-line-strong hover:border-line-bright"
                        }`}
                      >
                        <input
                          type="radio"
                          name="departure"
                          className="sr-only"
                          checked={departure === index}
                          onChange={() => setDeparture(index)}
                        />
                        <span>
                          <span className="block text-sm font-medium">{option.dates}</span>
                          <span className="mt-0.5 block text-xs text-mute-2">{option.seats}</span>
                        </span>
                        <span className={`shrink-0 text-xs font-semibold ${option.tagColor}`}>
                          {option.tag}
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : null}

              <div className="mt-5">
                <p className={labelClass}>Riders</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setRiders((n) => Math.max(1, n - 1))}
                    aria-label="One fewer rider"
                    className="inline-flex size-11 items-center justify-center rounded-[10px] border border-line-bright text-xl transition-colors hover:border-acid hover:text-acid"
                  >
                    −
                  </button>
                  <output className="min-w-11 text-center text-lg font-semibold">{riders}</output>
                  <button
                    type="button"
                    onClick={() => setRiders((n) => Math.min(10, n + 1))}
                    aria-label="One more rider"
                    className="inline-flex size-11 items-center justify-center rounded-[10px] border border-line-bright text-xl transition-colors hover:border-acid hover:text-acid"
                  >
                    +
                  </button>
                  <span className="text-[13px] text-mute-2">
                    {isTour
                      ? "Groups of 6+ get a dedicated captain"
                      : "One bike per rider unless you're riding pillion"}
                  </span>
                </div>
              </div>

              {!isTour ? (
                <fieldset className="mt-7.5">
                  <legend className="text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase">
                    Add-ons
                  </legend>
                  <div className="mt-3.5 flex flex-col gap-2.5">
                    {addonList.map((addon) => {
                      const on = picked.includes(addon.id);
                      return (
                        <label
                          key={addon.id}
                          className={`flex cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 transition-colors ${
                            on
                              ? "border-acid/45 bg-acid/8"
                              : "border-line-strong bg-ink-400 hover:border-line-bright"
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={on}
                            onChange={() =>
                              setPicked((current) =>
                                on
                                  ? current.filter((x) => x !== addon.id)
                                  : [...current, addon.id],
                              )
                            }
                          />
                          <span
                            aria-hidden="true"
                            className={`flex size-5 shrink-0 items-center justify-center rounded-[5px] border ${
                              on ? "border-acid bg-acid" : "border-line-bright"
                            }`}
                          >
                            {on ? <Check className="size-3.25 text-ink" /> : null}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium">{addon.name}</span>
                            <span className="mt-0.5 block text-xs text-mute-2">{addon.note}</span>
                          </span>
                          <span className="shrink-0 text-sm font-semibold text-acid">
                            {inr(addon.perDay)} / day
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              ) : null}
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${id}-name`} className={labelClass}>
                    Full name
                  </label>
                  <input
                    id={`${id}-name`}
                    name="name"
                    autoComplete="name"
                    placeholder="As on your licence"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-phone`} className={labelClass}>
                    Mobile / WhatsApp
                  </label>
                  <input
                    id={`${id}-phone`}
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-email`} className={labelClass}>
                    Email
                  </label>
                  <input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@email.com"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-exp`} className={labelClass}>
                    Riding experience
                  </label>
                  <select id={`${id}-exp`} name="experience" className={fieldClass}>
                    {experienceLevels.map((level) => (
                      <option key={level} className="bg-ink-300">
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor={`${id}-note`} className={labelClass}>
                  Anything we should know?
                </label>
                <textarea
                  id={`${id}-note`}
                  name="note"
                  rows={4}
                  placeholder="Pillion, gear sizes, arrival flight, dietary needs…"
                  className={`${fieldClass} min-h-26 resize-y py-3 leading-relaxed`}
                />
              </div>

              <p className="mt-4.5 rounded-xl border border-acid/25 bg-acid/8 px-4.5 py-4 text-[13px] text-acid-lo">
                Carry a valid licence and a government ID. For self-drive we hold
                a ₹5,000 refundable security deposit at pick-up.
              </p>
            </div>
          ) : null}

          <div className="mt-7.5 flex items-center justify-between gap-4 border-t border-line pt-6">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="min-h-11 text-sm font-medium text-mute-2 transition-colors hover:text-paper"
              >
                ← Back
              </button>
            ) : (
              <span />
            )}
            <Button
              onClick={() => {
                if (step === 3) {
                  setDone(true);
                  window.scrollTo(0, 0);
                } else {
                  setStep((s) => s + 1);
                }
              }}
            >
              {step === 3 ? "Send booking request" : "Continue"}
              <ArrowRight />
            </Button>
          </div>
        </div>

        {/* Live summary. Sticky beside the form on desktop, a plain card
            underneath it on phones. */}
        <aside
          aria-label="Booking summary"
          className="rounded-[18px] border border-line-strong bg-ink-400 px-6 py-6.5 lg:sticky lg:top-25"
        >
          <h2 className="text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase">
            Your booking
          </h2>
          <p className="mt-4 text-[17px] font-semibold">{isTour ? tour.name : bike.name}</p>
          <p className="mt-1 text-[13px] text-mute-2">{isTour ? tour.meta : bike.spec}</p>

          <dl className="mt-5 flex flex-col gap-2.75 text-sm">
            {summaryLines.map((line) => (
              <div key={line.label} className="flex items-baseline justify-between gap-4">
                <dt className="text-mute">{line.label}</dt>
                <dd className="text-right font-medium">{line.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 flex items-baseline justify-between gap-3 border-t border-line-strong pt-4.5">
            <span className="text-[13px] text-mute">Estimated total</span>
            <span className="num text-4xl text-acid">{inr(total)}</span>
          </div>
          <p className="mt-2.5 text-xs text-mute-3">
            {isTour
              ? "₹5,000 per person booking amount confirms your seat · ₹10,000 refundable security deposit per motorcycle"
              : "₹5,000 refundable deposit at pick-up"}
          </p>
        </aside>
      </div>
    </>
  );
}
