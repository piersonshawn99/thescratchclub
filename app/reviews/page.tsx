import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guest Reviews & Feedback | The Scratch Club",
  description: "Share feedback about your visit to The Scratch Club.",
};

export default function ReviewsPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EC] text-[#143029]">
      <header className="bg-[#143029] px-5 py-16 text-center text-[#F8F5EC]">
        <h1 className="font-serif text-4xl sm:text-6xl">Guest Reviews &amp; Feedback</h1>
        <p className="mx-auto mt-5 max-w-xl">Tell us how your visit went and what would make your next one better.</p>
      </header>
      <section className="mx-auto max-w-2xl px-5 py-12">
        <div className="border border-[#143029]/15 bg-white p-7 sm:p-9">
          <h2 className="font-serif text-3xl">Share feedback</h2>
          <p className="mt-4 leading-7">Send a private note to the club through our contact form. If you’re comfortable with us quoting your feedback publicly, say so in your message and tell us how you’d like to be credited.</p>
          <Link className="mt-7 inline-block bg-[#143029] px-5 py-3 font-semibold text-white" href="/contact">Send Feedback</Link>
        </div>
      </section>
    </main>
  );
}
