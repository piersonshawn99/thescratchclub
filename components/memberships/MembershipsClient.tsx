import Link from "next/link";

const TRACKMAN_MEMBERSHIPS = "https://booking.trackmangolf.com/venues/the-scratch-club/memberships";

const PLAYER_OPTIONS = [
  { name: "Player Flex Monthly", price: 220, term: "Month to month" },
  { name: "Player Annual", price: 200, term: "12-month commitment, billed monthly" },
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
          <h2 id="plans-title" className="font-serif text-3xl sm:text-4xl">Choose Your Membership</h2>
          <p className="mt-3 text-lg sm:text-xl text-[#143029]/75">Play More. Stay Sharp.</p>
        </div>
        <div className="mx-auto mt-9 grid max-w-3xl gap-5 sm:grid-cols-2">
          {PLAYER_OPTIONS.map((option) => (
            <article key={option.name} className="flex flex-col border border-[#143029]/15 bg-white p-7 shadow-sm">
              <h3 className="font-serif text-3xl">{option.name}</h3>
              <p className="mt-4 font-serif text-4xl">
                ${option.price}<span className="ml-1 font-sans text-sm text-[#143029]/70">/ month</span>
              </p>
              <p className="mt-2 text-sm text-[#143029]/75">{option.term}</p>
              <Link href={TRACKMAN_MEMBERSHIPS} className="mt-7 block bg-[#143029] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#285247] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143029]">View {option.name} on TrackMan</Link>
              <p className="mt-3 text-sm text-[#143029]/75">Select <strong>{option.name}</strong> on the TrackMan memberships page.</p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-3xl border-y border-[#143029]/20 py-6">
          <h3 className="font-serif text-2xl">Included with both Player plans</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#143029]/85">
            <li>Up to 2 included bay hours per weekday, Monday–Friday, midnight–4 p.m.</li>
            <li>One upcoming included reservation at a time, subject to availability.</li>
            <li>Up to 3 guests included at no extra charge.</li>
            <li>Additional bay time at $45 per hour during peak or off-peak hours.</li>
            <li>No joining fee.</li>
          </ul>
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
