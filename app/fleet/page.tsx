import type { Metadata } from "next";
import { FleetGrid } from "@/components/fleet-grid";
import { Eyebrow, PageTitle } from "@/components/ui";
import { rentalTerms } from "@/lib/content";

export const metadata: Metadata = {
  title: "Rental fleet",
  description:
    "Royal Enfield and Hero rentals from ₹1,200 a day — unlimited kilometres, helmets and saddlebags included, picked up from our Bhuntar workshop.",
};

export default function FleetPage() {
  return (
    <div className="container-page pt-14 sm:pt-18">
      <Eyebrow>Rental fleet</Eyebrow>
      <PageTitle>Pick your machine</PageTitle>
      <p className="mt-4 max-w-150 text-mute">
        Rates are per day, unlimited kilometres, pick-up from our Bhuntar
        workshop. Helmets, saddlebags and a puncture kit come with every bike.
      </p>

      <FleetGrid />

      <section
        aria-label="Rental terms"
        className="mt-10 grid gap-7 rounded-2xl border border-line bg-ink-700 px-6 py-7.5 sm:grid-cols-2 lg:grid-cols-4 lg:px-8"
      >
        {rentalTerms.map((term) => (
          <div key={term.title}>
            <h2 className="text-[13px] font-semibold text-acid">{term.title}</h2>
            <p className="mt-1.5 text-[13px] text-mute">{term.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
