import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* Buttons ---------------------------------------------------------------- */

/* whitespace-nowrap: these labels are short and must never wrap to two lines
   in a tight header. Note the base sets `inline-flex`, so callers cannot hide
   one of these with a bare `hidden` — wrap it in a hidden element instead. */
const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] text-center font-medium whitespace-nowrap transition-colors duration-200 select-none";

/* min-h-11 everywhere: the design's 40–46px controls are below the 44px touch
   target minimum, which matters far more once this is on a phone. */
const variants = {
  /* Acid on black — the primary action */
  primary: "min-h-11 bg-acid px-5 text-[15px] font-semibold text-ink hover:bg-acid-hi",
  /* Outlined, used for secondary actions in the nav and section headers */
  outline:
    "min-h-11 border border-line-bright px-4 text-[13px] text-paper-dim hover:border-acid hover:text-acid",
  /* Tinted acid — "Reserve" on fleet cards */
  tint:
    "min-h-11 border border-acid/40 bg-acid/15 px-4 text-[13px] font-semibold text-acid hover:bg-acid hover:text-ink",
  /* Inverted, for use on the acid CTA panel */
  onAcid: "min-h-12 bg-ink px-6 text-[15px] font-semibold text-acid hover:bg-ink-200",
  onAcidGhost:
    "min-h-12 border border-ink/30 px-6 text-[15px] font-semibold text-ink hover:border-ink",
} as const;

type Variant = keyof typeof variants;

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function ExternalButton({
  variant = "outline",
  className = "",
  children,
  ...rest
}: ComponentProps<"a"> & { variant?: Variant }) {
  return (
    <a
      rel="noopener noreferrer"
      target="_blank"
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}

/* Icons ------------------------------------------------------------------ */

export function ArrowRight({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 12H5M11 18l-6-6 6-6" />
    </svg>
  );
}

export function WhatsAppIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z" />
    </svg>
  );
}

export function Check({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Cross({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

/* Text ------------------------------------------------------------------- */

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <p className={`eyebrow text-acid ${className}`}>{children}</p>;
}

/** Page-level H1 (the design's 72px italic condensed). */
export function PageTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <h1 className={`display-heavy mt-3 text-page ${className}`}>{children}</h1>;
}

/** Section-level H2 (the design's 52px italic condensed). */
export function SectionTitle({
  children,
  className = "",
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  as?: "h2" | "h3";
}) {
  return <Tag className={`display text-section ${className}`}>{children}</Tag>;
}

/* Stat band -------------------------------------------------------------- */

/**
 * The four-up stat strip. The design keeps four columns at every width, which
 * squeezes "1,400+" onto three lines on a phone — so it goes 2x2 first.
 */
export function StatBand({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
      {items.map((stat) => (
        <div key={stat.label} className="bg-ink-700 px-5 py-6 sm:px-6">
          <dt className="sr-only">{stat.label}</dt>
          <dd>
            <span className="num block text-4xl text-acid sm:text-[2.75rem]">{stat.value}</span>
            <span className="mt-1.5 block text-[13px] text-mute-2">{stat.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
