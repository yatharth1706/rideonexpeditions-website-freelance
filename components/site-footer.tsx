import Link from "next/link";
import { Logo } from "@/components/logo";
import { expeditions, nav, site } from "@/lib/content";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-line bg-ink">
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div>
            <Logo className="text-sand" />
            <p className="mt-4 max-w-sm text-sand-dim">{site.description}</p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
              {site.social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="inline-flex min-h-11 items-center font-display text-sm tracking-[0.12em] text-sand-dim uppercase transition-colors hover:text-ember"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-sand-faint">Expeditions</h2>
            <ul className="mt-4 space-y-1">
              {expeditions.map((expedition) => (
                <li key={expedition.slug}>
                  <Link
                    href="#expeditions"
                    className="inline-flex min-h-9 items-center text-sand-dim transition-colors hover:text-sand"
                  >
                    {expedition.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-sand-faint">Company</h2>
            <ul className="mt-4 space-y-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-sand-dim transition-colors hover:text-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h2 className="eyebrow mt-8 text-sand-faint">Contact</h2>
            <ul className="mt-4 space-y-1">
              <li>
                <a
                  href={site.phoneHref}
                  className="inline-flex min-h-9 items-center text-sand-dim transition-colors hover:text-sand"
                >
                  {site.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-9 items-center break-all text-sand-dim transition-colors hover:text-sand"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-line pt-6 text-sm text-sand-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>{site.address}</p>
        </div>
      </div>
    </footer>
  );
}
