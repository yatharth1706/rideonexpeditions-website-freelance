"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { ButtonLink, ExternalButton, WhatsAppIcon } from "@/components/ui";
import { nav, site } from "@/lib/content";

/**
 * The design's nav is desktop-only — six links, WhatsApp and Book now all sit
 * on one row, which overflows below ~1100px. Below `lg` those links move into
 * a drawer; everything else is the design as drawn.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  // Any route change closes the drawer — including a browser Back. Adjusted
  // during render rather than in an effect, so there is no extra paint with
  // the menu still covering the new page.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock the page and wire Escape while the drawer is open.
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  // Resizing or rotating up to the desktop nav must not strand an open drawer.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [close]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="sticky top-0 z-60 border-b border-line bg-ink/[.86] backdrop-blur-[14px]">
        <div className="container-page flex h-16 items-center gap-4 lg:h-19 lg:gap-8">
          <Link href="/" className="flex shrink-0 items-center" aria-label={`${site.name} — home`}>
            <Image
              src="/logo.png"
              alt={site.name}
              width={1190}
              height={970}
              priority
              className="h-10 w-auto sm:h-12 lg:h-13"
            />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`inline-flex min-h-9 items-center rounded-lg px-3 text-[13px] font-medium tracking-[.06em] uppercase transition-colors ${
                      isActive(item.href)
                        ? "bg-white/7 text-paper"
                        : "text-mute hover:bg-white/6 hover:text-paper"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex-1" />

          <div className="flex items-center gap-2.5">
            {/* Wrapped rather than given `hidden`: the button's own inline-flex
                would win that display conflict. */}
            <span className="hidden md:block">
              <ExternalButton href={site.whatsapp} aria-label="Chat with us on WhatsApp">
                <WhatsAppIcon className="size-[15px]" />
                WhatsApp
              </ExternalButton>
            </span>

            <ButtonLink href="/book" className="px-4 text-[13px] sm:px-[18px]">
              Book now
            </ButtonLink>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg text-paper transition-colors hover:bg-white/8 lg:hidden"
            >
              <span className="relative block h-3.5 w-6" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute top-1.5 left-0 block h-0.5 w-full rounded-full bg-current transition-opacity duration-200 ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-0.5 w-full rounded-full bg-current transition-transform duration-300 ${
                    open ? "top-1.5 -rotate-45" : "top-3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer. Stays mounted so it can animate; `inert` keeps its links
          out of the tab order and the accessibility tree while closed. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`}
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
          className={`absolute inset-x-0 top-0 max-h-dvh overflow-y-auto border-b border-line bg-ink-400 pt-20 pb-[max(2rem,env(safe-area-inset-bottom))] shadow-2xl transition-transform duration-300 ${
            open ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <ul className="container-page divide-y divide-line">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex min-h-14 items-center justify-between gap-4 py-2 font-display text-2xl font-semibold tracking-[.02em] uppercase italic transition-colors ${
                    isActive(item.href) ? "text-acid" : "text-paper hover:text-acid"
                  }`}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-acid/50">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="container-page mt-7 flex flex-col gap-3">
            <ButtonLink href="/book" className="w-full">
              Book now
            </ButtonLink>
            <ExternalButton href={site.whatsapp} className="w-full">
              <WhatsAppIcon className="size-4" />
              WhatsApp {site.phone}
            </ExternalButton>
          </div>
        </nav>
      </div>
    </>
  );
}
