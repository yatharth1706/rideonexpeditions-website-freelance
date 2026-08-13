import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { gallery } from "@/lib/content";

export function Gallery() {
  return (
    <Section id="gallery" className="border-t border-ink-line">
      <div className="container-page">
        <SectionHeading
          eyebrow="From the road"
          title="Shot on our own departures"
          body="No stock photography. Every frame here is from a Ride-On convoy, taken by our captains or the riders with us."
        />

        {/* CSS columns give a masonry layout that reflows at any width without
            fragile row spans — tiles keep their true aspect ratio. */}
        <div className="mt-10 gap-4 [column-count:2] sm:mt-14 lg:gap-5 lg:[column-count:3]">
          {gallery.map((item) => (
            <figure
              key={item.src}
              className="group relative mb-4 break-inside-avoid overflow-hidden rounded-xl border border-ink-line lg:mb-5"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={1000}
                height={item.tall ? 1250 : 700}
                sizes="(min-width: 1024px) 32vw, 47vw"
                className="h-auto w-full transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              {/* Always readable on touch, hover-revealed on pointer devices */}
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-3 text-xs text-sand transition-opacity duration-300 sm:p-4 sm:text-sm lg:opacity-0 lg:group-hover:opacity-100">
                {item.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
