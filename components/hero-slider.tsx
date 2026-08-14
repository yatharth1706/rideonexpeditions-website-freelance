"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@/components/ui";
import { heroSlides } from "@/lib/content";

const INTERVAL = 5200;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const [paused, setPaused] = useState(false);

  const start = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = setInterval(
      () => setIndex((i) => (i + 1) % heroSlides.length),
      INTERVAL,
    );
  }, []);

  useEffect(() => {
    // Honour reduced-motion by leaving the slider on the first frame.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || paused) return;
    start();
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [start, paused]);

  const goTo = (next: number) => {
    setIndex((next + heroSlides.length) % heroSlides.length);
    start();
  };

  return (
    <section
      className="relative flex min-h-[min(86svh,41.25rem)] items-end overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((slide, i) => (
        <div
          key={slide.id}
          aria-hidden={i !== index}
          className="absolute inset-0 transition-opacity duration-900 ease-out"
          style={{ opacity: i === index ? 1 : 0 }}
        >
          <Image
            src={slide.src}
            alt={i === index ? slide.label : ""}
            fill
            priority={i === 0}
            sizes="100vw"
            /* Full-bleed and the first thing anyone sees — worth the bytes */
            quality={90}
            /* Riders sit right of centre in most frames — bias the crop that
               way so the subject survives a narrow viewport. */
            className="object-cover object-[68%_center] sm:object-center"
          />
        </div>
      ))}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,.72)_0%,rgba(10,10,11,.32)_38%,rgba(10,10,11,.94)_100%)]"
      />

      <div className="relative w-full">
        <div className="container-page pt-28 pb-24 sm:pt-32 sm:pb-26">
          <p className="inline-flex items-center gap-2 rounded-full border border-acid/40 bg-acid/15 px-3 py-1.5 text-[11px] font-semibold tracking-[.14em] text-acid uppercase">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-acid" />
            Spiti 2026 · fixed departures open
          </p>

          <h1 className="display-heavy mt-5 max-w-225 text-hero">
            Rent the bike.
            <br />
            <span className="text-acid">Ride the Himalaya.</span>
          </h1>

          <p className="mt-5 max-w-135 text-[17px] text-paper-soft">
            Self-drive Royal Enfields out of Bhuntar, and guided expeditions
            across Spiti, Lahaul and Ladakh. Same workshop, same mechanics, same
            roads we grew up on.
          </p>
        </div>

        {/* Slider controls */}
        <div className="container-page absolute inset-x-0 bottom-0 flex items-center justify-between gap-6 pb-5">
          <div className="flex items-center gap-2.5">
            {heroSlides.map((slide, i) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show slide ${i + 1}: ${slide.label}`}
                aria-current={i === index}
                /* 43px tap target via padding, 3px visible bar inside */
                className="group -my-5 py-5"
              >
                <span
                  className={`block h-[3px] rounded-full transition-all duration-300 ${
                    i === index ? "w-8.5 bg-acid" : "w-3.5 bg-white/35 group-hover:bg-white/60"
                  }`}
                />
              </button>
            ))}
            <span className="num ml-2 text-[15px] tracking-[.1em] text-paper-soft">
              {index + 1} / {heroSlides.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous slide"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line-bright bg-ink/55 text-paper transition-colors hover:border-acid hover:bg-acid hover:text-ink"
            >
              <ArrowLeft className="size-[17px]" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next slide"
              className="inline-flex size-11 items-center justify-center rounded-full border border-line-bright bg-ink/55 text-paper transition-colors hover:border-acid hover:bg-acid hover:text-ink"
            >
              <ArrowRight className="size-[17px]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
