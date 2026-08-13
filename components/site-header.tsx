"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui";
import { nav, site } from "@/lib/content";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  // Solid background once we're off the hero, transparent over it.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the drawer is open: lock the page, close on Escape.
  useEffect(() => {
    if (!open) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  // Rotating to landscape or resizing up to the desktop nav should not leave a
  // stale drawer covering the page.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [close]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-colors duration-300 ${
          scrolled || open
            ? "border-b border-ink-line bg-ink/90 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link
            href="#top"
            onClick={close}
            className="shrink-0 text-sand transition-opacity hover:opacity-80"
            aria-label={`${site.name} — home`}
          >
            <Logo />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-full px-4 font-display text-sm font-medium tracking-[0.12em] text-sand-dim uppercase transition-colors hover:text-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 font-display text-sm tracking-[0.08em] text-sand-dim transition-colors hover:text-sand md:inline-flex"
            >
              {site.phone}
            </a>
            {/* Wrapped rather than given `hidden` directly: the button's own
                `inline-flex` would win the display conflict. */}
            <span className="hidden sm:block">
              <ButtonLink href="#contact" className="px-5" onClick={close}>
                Enquire
              </ButtonLink>
            </span>

            {/* Mobile menu toggle — 44px minimum touch target */}
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-sand transition-colors hover:bg-sand/10 lg:hidden"
            >
              <span className="relative block h-3.5 w-6" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded bg-current transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-1.5 block h-0.5 w-full rounded bg-current transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded bg-current transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer. Kept mounted so it can animate; made inert when closed
          so links stay out of the tab order and off screen readers. */}
      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={`fixed inset-0 z-40 lg:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={close}
          className={`absolute inset-0 h-full w-full bg-ink/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <nav
          aria-label="Mobile"
          className={`absolute inset-x-0 top-0 max-h-dvh overflow-y-auto border-b border-ink-line bg-ink-soft pb-8 pt-20 shadow-2xl transition-transform duration-300 ease-[var(--ease-out-soft)] ${
            open ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <ul className="container-page divide-y divide-ink-line">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="flex min-h-14 items-center justify-between py-2 font-display text-2xl tracking-[0.02em] text-sand uppercase transition-colors hover:text-ember"
                >
                  {item.label}
                  <span aria-hidden="true" className="text-ember/60">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="container-page mt-7 flex flex-col gap-3">
            <ButtonLink href="#contact" onClick={close} className="w-full">
              Enquire now
            </ButtonLink>
            <a
              href={site.phoneHref}
              className="flex min-h-11 items-center justify-center font-display text-sm tracking-[0.12em] text-sand-dim uppercase"
            >
              Call {site.phone}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
