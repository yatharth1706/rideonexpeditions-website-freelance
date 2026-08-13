import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow, ExternalButton, PageTitle, WhatsAppIcon } from "@/components/ui";
import { contactDetails, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Call ${site.phone}, message us on WhatsApp, or come by the workshop at ${site.address}.`,
};

const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  "Bhuntar, Kullu, Himachal Pradesh 175125",
)}`;

export default function ContactPage() {
  return (
    <div className="container-page pt-14 sm:pt-18">
      <Eyebrow>Contact</Eyebrow>
      <PageTitle>Come by the workshop</PageTitle>

      <div className="mt-11 grid items-start gap-7 lg:grid-cols-[1fr_25rem]">
        <ContactForm />

        <div className="flex flex-col gap-4.5">
          <dl className="rounded-[18px] border border-line-strong bg-ink-400 px-6 py-3.5">
            {contactDetails.map((detail, index) => (
              <div
                key={detail.label}
                className={`py-3.5 ${
                  index === contactDetails.length - 1 ? "" : "border-b border-line-soft"
                }`}
              >
                <dt className="text-[11px] font-semibold tracking-[.12em] text-mute-3 uppercase">
                  {detail.label}
                </dt>
                <dd className="mt-1 text-[15px] font-medium">
                  {detail.label === "Phone" ? (
                    <a
                      href={site.phoneHref}
                      className="inline-flex min-h-11 items-center hover:text-acid"
                    >
                      {detail.value}
                    </a>
                  ) : detail.label === "Email" ? (
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex min-h-11 items-center break-all hover:text-acid"
                    >
                      {detail.value}
                    </a>
                  ) : (
                    <span className="inline-block py-1.5">{detail.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <ExternalButton href={site.whatsapp} variant="primary" className="w-full">
            <WhatsAppIcon />
            Message us on WhatsApp
          </ExternalButton>

          {/* The design leaves an empty map frame here; rather than ship a dead
              placeholder this links out to the workshop's location. */}
          <a
            href={mapsUrl}
            rel="noopener noreferrer"
            target="_blank"
            className="flex min-h-42 flex-col items-center justify-center gap-2 rounded-[18px] border border-line-strong bg-ink-400 p-6 text-center transition-colors hover:border-acid"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-7 text-acid"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="text-sm font-medium">{site.address}</span>
            <span className="text-[13px] text-mute-3">Open in Google Maps →</span>
          </a>
        </div>
      </div>
    </div>
  );
}
