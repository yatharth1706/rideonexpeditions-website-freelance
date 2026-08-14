import type { Metadata } from "next";
import Image from "next/image";
import { Eyebrow, PageTitle, SectionTitle, StatBand } from "@/components/ui";
import { pics, stats, team } from "@/lib/content";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Ride-On Expeditions runs out of a workshop in Bhuntar, twenty minutes from Kullu airport. The mechanics who service the bikes ride with the groups.",
};

export default function AboutPage() {
  return (
    <div className="container-page pt-14 sm:pt-18">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <Eyebrow>About us</Eyebrow>
          <PageTitle>We live at the start of the road</PageTitle>
          <p className="mt-5 text-[17px] text-paper-soft">
            Ride-On Expeditions runs out of a workshop in Bhuntar, twenty minutes
            from Kullu airport and the first checkpost on the way to Spiti. We
            started by lending bikes to friends. Eight years later we maintain a
            fleet of twelve and lead expeditions over the passes every season.
          </p>
          <p className="mt-4 text-mute">
            The same mechanics who service the bikes ride with our groups. If
            something breaks at 14,000 feet, the person fixing it built that bike
            up in the first place.
          </p>
        </div>

        <div className="relative aspect-4/3 overflow-hidden rounded-[18px] lg:aspect-auto lg:h-115">
          <Image
            src={pics.fleetLinedUp}
            alt="The Ride-On fleet lined up at Komic"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 92vw"
            quality={90}
            className="object-cover"
          />
        </div>
      </div>

      <div className="mt-16 sm:mt-18">
        <StatBand items={stats} />
      </div>

      <SectionTitle className="mt-20">The people you&rsquo;ll ride with</SectionTitle>
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {team.map((person) => (
          <li
            key={person.name}
            className="overflow-hidden rounded-2xl border border-line bg-ink-700"
          >
            <div className="relative aspect-4/3 bg-ink-500 sm:aspect-3/2">
              <Image
                src={person.src}
                alt={person.name}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                className="object-cover"
              />
            </div>
            <div className="px-6 pt-5.5 pb-6">
              <h3 className="text-lg font-semibold">{person.name}</h3>
              <p className="mt-0.5 text-[13px] text-acid">{person.role}</p>
              <p className="mt-3 text-sm text-mute">{person.bio}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
