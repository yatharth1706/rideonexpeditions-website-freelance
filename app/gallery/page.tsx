import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow, PageTitle } from "@/components/ui";
import { gallery } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs from eight years of Ride-On Expeditions departures across Spiti, Lahaul, Kinnaur and Ladakh — shot by our captains and riders.",
};

/* Tailwind needs literal class names, so the design's spans are mapped here.
   Spans apply from lg up; below that the mosaic would produce slivers, so
   every tile is an even 4:3 (portrait tiles keep 3:4). */
const colSpan: Record<number, string> = { 1: "lg:col-span-1", 2: "lg:col-span-2" };
const rowSpan: Record<number, string> = { 1: "lg:row-span-1", 2: "lg:row-span-2" };

export default function GalleryPage() {
  return (
    <div className="container-page pt-14 sm:pt-18">
      <Eyebrow>Gallery</Eyebrow>
      <PageTitle>Eight years of dust</PageTitle>
      <p className="mt-4 max-w-140 text-mute">
        Shot by our captains and riders across every route we run.
      </p>

      <ul className="mt-10 grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-4 lg:auto-rows-[13.125rem]">
        {gallery.map((item, index) => (
          <li
            key={item.id}
            className={`relative overflow-hidden rounded-[14px] bg-ink-500 lg:aspect-auto ${
              item.row === 2 ? "aspect-3/4" : "aspect-4/3"
            } ${colSpan[item.col]} ${rowSpan[item.row]}`}
          >
            <Image
              src={item.src}
              alt={item.label}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 33vw, 47vw"
              priority={index < 2}
              /* The 2x2 tiles render large; the rest ride the default 75 */
              quality={item.col === 2 && item.row === 2 ? 90 : 75}
              className="object-cover"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
