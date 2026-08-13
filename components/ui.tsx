import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/** Section wrapper: consistent vertical rhythm, optional id for anchor nav. */
export function Section({
  id,
  className = "",
  children,
  ...rest
}: ComponentProps<"section">) {
  return (
    <section
      id={id}
      className={`py-section ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div
      className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}
    >
      {eyebrow ? (
        <p className="eyebrow mb-3 text-ember sm:mb-4">{eyebrow}</p>
      ) : null}
      <h2 className="text-display">{title}</h2>
      {body ? (
        <p className="mt-4 text-lead text-sand-dim sm:mt-5">{body}</p>
      ) : null}
    </div>
  );
}

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-center font-display text-sm font-medium uppercase tracking-[0.14em] transition-colors duration-200 sm:text-[0.9375rem]";

const buttonVariants = {
  primary:
    "bg-ember text-ink hover:bg-ember-bright active:bg-ember-deep",
  outline:
    "border border-sand/25 text-sand hover:border-sand/60 hover:bg-sand/5",
  ghost: "text-sand-dim hover:text-sand",
} as const;

type ButtonVariant = keyof typeof buttonVariants;

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return (
    <Link
      href={href}
      className={`${buttonBase} ${buttonVariants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return (
    <button
      className={`${buttonBase} ${buttonVariants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
