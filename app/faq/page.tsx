import type { Metadata } from "next";
import Link from "next/link";
import { LINKS } from "@/components/links";

export const metadata: Metadata = {
  title: "Indoor Golf FAQ | The Scratch Club",
  description: "What to know before your first TrackMan session at The Scratch Club.",
};

const groups = [
  {
    title: "Your first visit",
    questions: [
      ["Do I need a membership to book?", "Anyone can reserve a simulator bay. Choose a date and time in TrackMan."],
      ["Can beginners play?", "Yes. You can practice on the virtual range, play a course, or explore coaching."],
      ["What should I bring?", "Bring your golf clubs. If you’re unsure what equipment you’ll need, contact the club before your visit."],
      ["Can I bring friends or family?", "Our bays are designed for up to four players. Reserve one bay for your group and allow more time if everyone wants to play a round."],
    ],
  },
  {
    title: "Booking and memberships",
    questions: [
      ["Is the booking price per person?", "The price is per bay. TrackMan shows the price for the date and time you select."],
      ["How do I cancel or reschedule?", "Check your booking confirmation for the cancellation terms and instructions. Contact us if you need help with a reservation."],
      ["How do memberships work?", "Choose a Player or Signature membership with a flexible monthly or 12-month term and sign up through TrackMan. Monthly payments are billed on the 1st, with a prorated first payment when you join mid-month."],
      ["Can I buy a gift card online?", "Yes. Buy a digital gift card through TrackMan and share the emailed code with the recipient."],
    ],
  },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EC] text-[#143029]">
      <header className="bg-[#143029] px-5 py-16 text-center text-[#F8F5EC]">
        <h1 className="font-serif text-4xl sm:text-6xl">Frequently Asked Questions</h1>
        <p className="mx-auto mt-5 max-w-xl">What to know before you book your first TrackMan session.</p>
        <Link href={LINKS.howToPlay} className="mt-4 inline-flex rounded-xl bg-[#F8F5EC] px-5 py-3 text-sm font-semibold text-[#143029] hover:bg-white">How to Play: Step-by-Step Guide</Link>
      </header>
      <div className="mx-auto max-w-3xl space-y-10 px-5 py-12">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="mb-4 font-serif text-3xl">{group.title}</h2>
            <div className="divide-y divide-[#143029]/15 border border-[#143029]/15 bg-white">
              {group.questions.map(([question, answer]) => (
                <details key={question} className="px-5 py-4">
                  <summary className="cursor-pointer font-semibold">{question}</summary>
                  <p className="mt-3 leading-7">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link className="bg-[#143029] px-5 py-3 font-semibold text-white" href={LINKS.bookNow}>Book a Bay</Link>
          <Link className="underline underline-offset-4" href={LINKS.contact}>Contact us</Link>
          <Link className="underline underline-offset-4" href={LINKS.giftCards}>Gift Cards</Link>
        </div>
      </div>
    </main>
  );
}
