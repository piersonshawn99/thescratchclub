import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { LINKS } from "@/components/links";

const siteUrl = "https://www.scratchclubgolf.com";
const address = "9588 Chilson Commons Circle, Pinckney, MI 48169";
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;

export const metadata: Metadata = {
  title: "Visit The Scratch Club | Pinckney & Hamburg Indoor Golf",
  description:
    "Find The Scratch Club in Chilson Commons, Hamburg Township, near Pinckney, Michigan. Get directions, reserve a private TrackMan golf simulator, and plan your indoor golf visit.",
  alternates: { canonical: `${siteUrl}/locations` },
  openGraph: {
    title: "Visit The Scratch Club | Pinckney & Hamburg Indoor Golf",
    description:
      "Play and practice in private TrackMan simulator suites in Livingston County, Michigan. Get directions and book your visit.",
    url: `${siteUrl}/locations`,
    type: "website",
  },
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "@id": `${siteUrl}/#scratch-club`,
  name: "The Scratch Club",
  url: siteUrl,
  description:
    "Indoor golf and private TrackMan simulator suites in Hamburg Township near Pinckney, Michigan.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "9588 Chilson Commons Circle",
    addressLocality: "Pinckney",
    addressRegion: "MI",
    postalCode: "48169",
    addressCountry: "US",
  },
};

export default function LocationsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 pt-8 pb-14 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
      />
      <header className="text-center">
        <p className="text-sm font-medium uppercase tracking-wide text-[#143029]">
          Livingston County, Michigan
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Indoor Golf Near Pinckney &amp; Hamburg
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-neutral-600">
          Play year-round or work on your game in a private TrackMan simulator suite at
          The Scratch Club, right here in Chilson Commons in Hamburg Township.
        </p>
      </header>

      <section aria-labelledby="visit-heading" className="mt-8 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
        <div className="grid md:grid-cols-2">
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#143029]">
              Find us at Chilson Commons
            </p>
            <h2 id="visit-heading" className="mt-2 text-2xl font-semibold text-neutral-900">
              The Scratch Club
            </h2>
            <address className="mt-4 space-y-1 not-italic text-neutral-700">
              <p>9588 Chilson Commons Circle</p>
              <p>Pinckney, MI 48169</p>
              <p className="text-sm text-neutral-500">Hamburg Township · Livingston County</p>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-[#143029] px-5 py-3 text-sm font-medium text-white shadow-sm hover:bg-[#244b40] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143029]"
              >
                Get Directions
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-xl border border-neutral-300 bg-white px-5 py-3 text-sm font-medium text-neutral-900 hover:bg-neutral-50"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="bg-[#F8F5EC] p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-neutral-900">Plan Your Visit</h2>
            <p className="mt-3 text-neutral-700">
              Play a round with friends, practice with purpose, or discover what real
              swing data can do for your golf game. Public bay bookings are available
              without a membership.
            </p>
            <p className="mt-3 text-sm text-neutral-600">
              Choose an available time online before you arrive. If you have questions
              about entry or access, please contact us.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={LINKS.bookNow}
                target="_blank"
                rel="noopener noreferrer"
                className="booking-cta inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold shadow-sm"
              >
                Book a Bay
              </a>
              <Link href="/trackman-bays#suite-photos" className="inline-flex items-center justify-center rounded-xl border border-[#143029]/30 bg-white px-5 py-3 text-sm font-semibold text-[#143029] hover:bg-neutral-50">View Our Bays</Link>
              <Link href={LINKS.howToPlay} className="text-sm font-medium text-[#143029] underline underline-offset-4">First visit? How to Play</Link>
              <Link href="/memberships" className="text-sm font-medium text-[#143029] underline underline-offset-4">
                Explore Memberships
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-8" aria-labelledby="visit-photos-title">
        <h2 id="visit-photos-title" className="text-2xl font-semibold tracking-tight text-[#143029]">A Look Inside The Scratch Club</h2>
        <p className="mt-2 text-neutral-600">See our real space before your first visit.</p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {[
            { src: "/images/facility/club-overview.jpg", alt: "Wide view of The Scratch Club indoor putting green, lounge and simulator suite entrances", title: "Inside the Club", description: "Enjoy a comfortable space to practice, play and relax.", position: "object-[50%_40%]" },
            { src: "/images/facility/trackman-suite.jpg", alt: "Actual Scratch Club private simulator suite with TrackMan screen and hitting area", title: "Your Private Golf Suite", description: "A dedicated space to enjoy your golf with friends or focus on your game.", position: "object-center" },
            { src: "/images/facility/suite-seating.jpg", alt: "Private suite sofa, counter-height table and chairs", title: "Relax Between Shots", description: "Each suite is set up so your group can enjoy the visit together.", position: "object-center" },
            { src: "/images/facility/connecting-suites.jpg", alt: "Open connecting doors between Scratch Club simulator suites", title: "Connecting Suites", description: "Our connecting bays make the most of group play while each suite remains its own space.", position: "object-center" },
          ].map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
              <div className="relative aspect-[4/3] w-full">
                <Image src={photo.src} alt={photo.alt} fill className={`object-cover ${photo.position}`} sizes="(min-width: 1024px) 480px, (min-width: 640px) 46vw, 92vw" />
              </div>
              <figcaption className="p-4 sm:p-5">
                <h3 className="font-semibold text-[#143029]">{photo.title}</h3>
                <p className="mt-1 text-sm text-neutral-600">{photo.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <Link href="/about#facility-tour" className="mt-4 inline-flex text-sm font-semibold text-[#143029] underline underline-offset-4">See the full facility tour</Link>
      </section>
      <p className="mt-6 text-center text-sm text-neutral-600">
        Serving golfers from Pinckney, Hamburg, Lakeland and the surrounding Livingston County communities.
      </p>
    </main>
  );
}
