import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gift Cards | The Scratch Club",
  description: "Give the gift of better golf with The Scratch Club. Buy digital gift cards online for simulator bay time.",
};
export default function GiftCardsPage() {
  return (
    <div className="min-h-screen bg-[#F8F5EC] text-[#143029]">
      <section className="bg-[#143029] px-5 py-16 text-center text-[#F8F5EC]">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DBB158]">The Scratch Club</p>
        <h1 className="mt-5 font-serif text-4xl sm:text-6xl">Give the Gift of Better Golf.</h1>
        <p className="mx-auto mt-5 max-w-2xl leading-7">For golfers who love the game, give an opportunity to practice, play, and improve.</p>
      </section>
      <section className="mx-auto max-w-2xl px-5 pt-14 pb-16" aria-label="Gift cards">
        <article className="border border-[#143029]/20 bg-white p-8">
          <h2 className="font-serif text-3xl">Gift Cards</h2>
          <p className="mt-4 leading-7 text-[#143029]/80">Buy a digital gift card for simulator bay time. TrackMan emails you a code you can share with the recipient.</p>
          <Link href="https://booking.trackmangolf.com/venues/the-scratch-club/topups" className="mt-8 inline-block bg-[#143029] px-6 py-3 font-semibold text-white hover:bg-[#285247]">Buy a Gift Card</Link>
        </article>
      </section>
    </div>
  );
}
