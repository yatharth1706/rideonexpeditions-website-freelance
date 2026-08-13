import { site } from "@/lib/content";

/** Wordmark + mark. Scales with font-size, so it works in header and footer. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="size-8 shrink-0 sm:size-9"
      >
        <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeOpacity="0.35" />
        <path d="M6 22 L13 11 L17 17 L20.5 12 L26 22 Z" fill="var(--color-ember)" />
        <path
          d="M4 24.5 C10 23 14 26 20 24 C24 22.6 26 23.4 28 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-display text-base leading-none font-semibold tracking-[0.06em] uppercase sm:text-lg">
        {site.shortName}
        <span className="text-ember">.</span>
        <span className="hidden sm:inline"> Expeditions</span>
      </span>
    </span>
  );
}
