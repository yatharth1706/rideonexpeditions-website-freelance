import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingFlow } from "@/components/booking-flow";

export const metadata: Metadata = {
  title: "Book a ride",
  description:
    "Reserve a self-drive Royal Enfield or a seat on a guided Himalayan expedition. Pick your ride, dates and add-ons — we confirm within a day.",
};

export default function BookPage() {
  return (
    <div className="mx-auto w-full max-w-[73.75rem] px-[clamp(1.125rem,4vw,2rem)] pt-14 sm:pt-18">
      {/* useSearchParams needs a boundary so the shell can still prerender. */}
      <Suspense fallback={<div className="min-h-150" />}>
        <BookingFlow />
      </Suspense>
    </div>
  );
}
