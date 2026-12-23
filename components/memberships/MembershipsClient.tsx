import Link from "next/link";

const TRACKMAN_MEMBERSHIPS = "https://booking.trackmangolf.com/venues/the-scratch-club/memberships";

const MEMBERSHIPS = [
  {
    name: "Founders Player",
    tagline: "Play More. Stay Sharp.",
    options: [
      {
        name: "Founders Player Flex Monthly",
        price: 220,
        term: "Month to month"
      },
      {
        name: "Founders Player Annual",
        price: 200,
        term: "12-month commitment, billed monthly"
      }
    ],
    benefits: [
      "Up to 2 included bay hours daily during off-peak hours.",
      "Off-peak hours: Monday–Friday, midnight–4 p.m.; Saturday–Sunday, midnight–9 a.m. and 6 p.m.–midnight.",
      "One upcoming included reservation at a time, subject to availability.",
      "Up to 3 guests included at no extra charge.",
      "Additional bay time at $45 per hour during peak or off-peak hours.",
      "No joining fee."
    ]
  },
  {
    name: "Founders Signature",
    tagline: "Your Game. Your Schedule.",
    options: [
      {
        name: "Founders Signature Flex Monthly",
        price: 380,
        term: "Month to month"
      },
      {
        name: "Founders Signature Annual",
        price: 350,
        term: "12-month commitment, billed monthly"
      }
    ],
    benefits: [
      "24/7 private golf suite access with up to 2 included bay hours daily, during peak or off-peak hours.",
      "Book up to 30 days ahead and hold up to 4 upcoming included reservations.",
      "Up to 5 guests included at no extra charge.",
      "Additional bay time at $35 per hour.",
      "No joining fee."
    ]
  }
];

export default function MembershipsClient() {
  return (
    <div className="min-h-screen bg-[#F8F5EC] text-[#143029]">
      <section className="bg-[#143029] px-5 py-16 text-center text-[#F8F5EC] sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#DBB158]">The Pursuit of Better Golf</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl sm:text-6xl">Find Your Place at The Scratch Club</h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-[#F8F5EC]/85 sm:text-lg">Practice With Purpose. Play With Confidence.</p>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:py-16" aria-labelledby="plans-title">
        <div className="text-center">
          <h2 id="plans-title" className="font-serif text-3xl sm:text-4xl">Choose Your Founders Membership</h2>
          <div className="mx-auto mt-6 max-w-3xl border border-[#DBB158] bg-white px-5 py-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#846321]">Limited to our first 100 members</p>
            <p className="mt-2 font-serif text-2xl">Lock in your Founders rate for 12 months</p>
            <p className="mt-2 text-sm leading-6 text-[#143029]/85">Available across both Founders tiers. Your rate is guaranteed for 12 months from enrollment as long as your membership remains active. Rates may change after the first 12 months.</p>
          </div>
        </div>
        <div className="mx-auto mt-9 max-w-3xl space-y-10">
          {MEMBERSHIPS.map((membership) => (
            <section key={membership.name} className="border-t border-[#143029]/20 pt-6">
              <h3 className="font-serif text-3xl">{membership.name}</h3>
              <p className="mt-2 text-[#143029]/75">{membership.tagline}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-[#143029]/85">
                {membership.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
              </ul>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {membership.options.map((option) => (
                  <article key={option.name} className="flex flex-col border border-[#143029]/15 bg-white p-7 shadow-sm">
                    <h4 className="font-serif text-3xl">{option.name}</h4>
                    <p className="mt-4 font-serif text-4xl">
                      ${option.price}<span className="ml-1 font-sans text-sm text-[#143029]/70">/ month</span>
                    </p>
                    <p className="mt-2 text-sm text-[#143029]/75">{option.term}</p>
                    <Link href={TRACKMAN_MEMBERSHIPS} className="mt-7 block bg-[#143029] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#285247] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143029]">View {option.name} on TrackMan</Link>
                    <p className="mt-3 text-sm text-[#143029]/75">Select <strong>{option.name}</strong> on the TrackMan memberships page.</p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
        <p className="mx-auto mt-7 max-w-3xl text-center text-sm leading-6 text-[#143029]/75">Your first payment is prorated when you join mid-month. Future payments are billed on the 1st. Flex memberships renew monthly.</p>
        <div className="mt-16 border-t border-[#143029]/20 pt-10 text-center">
          <h2 className="font-serif text-3xl">A Club Built Around Better Golf</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#143029]/80">Purposeful practice, Trackman feedback, coaching pathways, and a community of golfers who share the pursuit of improvement.</p>
          <Link href="/contact?interest=membership" className="mt-6 inline-block text-sm font-semibold underline underline-offset-4">Questions about membership? Contact us</Link>
        </div>
      </section>
    </div>
  );
}
