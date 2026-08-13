import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Expeditions } from "@/components/expeditions";
import { Faq } from "@/components/faq";
import { Gallery } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { Testimonials } from "@/components/testimonials";
import { WhyUs } from "@/components/why-us";
import { expeditions, faqs, site } from "@/lib/content";

/** Structured data so the expeditions and FAQ can surface in search results. */
function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        name: site.name,
        description: site.description,
        url: site.url,
        telephone: site.phone,
        email: site.email,
        address: { "@type": "PostalAddress", streetAddress: site.address },
      },
      ...expeditions.map((expedition) => ({
        "@type": "TouristTrip",
        name: expedition.name,
        description: expedition.blurb,
        touristType: expedition.difficulty,
        itinerary: { "@type": "Place", name: expedition.region },
      })),
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <Hero />
      <Expeditions />
      <About />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
