import Image from "next/image";
import Link from "next/link";
import { footerCols, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-ink-900 sm:mt-28">
      <div className="container-page grid gap-10 pt-14 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
        <div>
          <Image
            src="/logo.png"
            alt={site.name}
            width={1190}
            height={970}
            className="h-14 w-auto sm:h-16"
          />
          <p className="mt-4 max-w-70 text-sm text-mute-2">
            Motorcycle rentals and Himalayan expeditions from Bhuntar, Himachal
            Pradesh.
          </p>
        </div>

        {footerCols.map((col) => (
          <div key={col.title}>
            <h2 className="eyebrow tracking-[.12em] text-acid">{col.title}</h2>
            <ul className="mt-4 flex flex-col gap-0.5">
              {col.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-mute-2 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-line-soft py-5 pb-10 text-[13px] text-mute-4 sm:flex-row sm:justify-between">
        <span>
          © 2026 {site.name} · {site.addressShort}
        </span>
        <span>{site.domain}</span>
      </div>
    </footer>
  );
}
