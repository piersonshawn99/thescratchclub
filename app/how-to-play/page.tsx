import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LINKS } from "@/components/links";

const TRACKMAN_PORTAL = "https://portal.trackmangolf.com/";
const APPLE_APP = "https://apps.apple.com/us/app/trackman-golf/id1245413916";
const ANDROID_APP = "https://play.google.com/store/apps/details?id=dk.TrackMan.Range";
const SUPPORT = {
  account: "https://support.trackmangolf.com/hc/en-us/articles/34596401723803-Portal-How-To-Create-A-Trackman-Account",
  booking: "https://support.trackmangolf.com/hc/en-us/articles/47318619084059-Portal-Player-Booking-Payments",
  login: "https://support.trackmangolf.com/hc/en-us/articles/7580585979547-Golf-App-How-To-Use-Quick-Login-QR-Code-To-Sign-Into-TPS",
  putting: "https://support.trackmangolf.com/hc/en-us/articles/36934481228059-Virtual-Golf-Auto-Putting-In-TPS",
  mulligans: "https://support.trackmangolf.com/hc/en-us/articles/30834967923612-Courses-Mulligans-in-VG2-and-VG3",
  extension: "https://support.trackmangolf.com/hc/en-us/articles/50208941184795-Portal-Facility-In-Bay-Extension",
};

export const metadata: Metadata = {
  title: "How to Play | TrackMan Booking & First Visit Guide | The Scratch Club",
  description: "New to indoor golf? Learn how to create a TrackMan account, download the app, book a private simulator bay, check in, customize your game, and manage your reservation at The Scratch Club in Pinckney, MI.",
  alternates: { canonical: "https://www.scratchclubgolf.com/how-to-play" },
};

const sections = [
  { id: "create-account", title: "Create an account" },
  { id: "book-a-bay", title: "Book a bay" },
  { id: "cancel-booking", title: "Cancel a reservation" },
  { id: "arrive-and-login", title: "Arrive & sign in" },
  { id: "game-settings", title: "Customize your game" },
  { id: "extend-booking", title: "Extend your booking" },
];

function ExternalLink({ href, children, variant = "outline" }: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "text";
}) {
  const styles = variant === "primary"
    ? "bg-[#143029] text-white hover:bg-[#244b40] rounded-xl px-5 py-3 shadow-sm"
    : variant === "outline"
      ? "border border-[#143029]/25 bg-white text-[#143029] hover:bg-[#F8F5EC] rounded-xl px-5 py-3"
      : "text-[#143029] underline underline-offset-4 hover:text-[#3f6558]";
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className={`inline-flex items-center justify-center text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#143029] ${styles}`}>
      {children}<span aria-hidden="true" className="ml-2">↗</span>
    </a>
  );
}

function GuideSection({ id, number, title, intro, children }: {
  id: string;
  number: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-44 rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="flex items-start gap-4">
        <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#143029] text-sm font-semibold text-white">{number}</span>
        <div>
          <h2 id={`${id}-title`} className="font-serif text-2xl text-[#143029] sm:text-3xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-neutral-600">{intro}</p>
        </div>
      </div>
      <div className="mt-6 space-y-5">{children}</div>
    </section>
  );
}

function Steps({ children }: { children: ReactNode }) {
  return <ol className="list-decimal space-y-3 pl-6 text-neutral-700 marker:font-bold marker:text-[#143029]">{children}</ol>;
}

function Tip({ title, children }: { title: string; children: ReactNode }) {
  return <div className="rounded-xl border border-[#143029]/10 bg-[#F8F5EC] p-4 text-sm leading-6 text-neutral-700"><p className="font-semibold text-[#143029]">{title}</p><div className="mt-1">{children}</div></div>;
}

export default function HowToPlayPage() {
  return (
    <div className="bg-[#F8F5EC] text-neutral-900">
      <header className="bg-[#143029] px-5 py-9 text-center text-[#F8F5EC] sm:py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Your first visit &amp; beyond</p>
        <h1 className="mt-3 font-serif text-4xl sm:text-5xl">How to Play at The Scratch Club</h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/85 sm:text-lg">
          From creating your TrackMan account to your first swing, we&apos;ll help you get comfortable, book your private suite and make the most of every visit.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={TRACKMAN_PORTAL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl bg-[#F8F5EC] px-5 py-3 text-sm font-semibold text-[#143029] hover:bg-white">
            Create a TrackMan Account <span aria-hidden="true" className="ml-2">↗</span>
          </a>
          <a href={LINKS.bookNow} target="_blank" rel="noopener noreferrer" className="booking-cta inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold shadow-sm">Book a Bay <span aria-hidden="true" className="ml-2">↗</span></a>
        </div>
        <p className="mt-3 text-sm text-white/75">No membership required to reserve a public bay.</p>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <section aria-label="First visit checklist" className="rounded-2xl border border-[#143029]/15 bg-white p-5 sm:p-6">
          <p className="font-semibold text-[#143029]">New golfer? Do these three things before you arrive.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <a href="#create-account" className="rounded-xl border border-neutral-200 p-4 hover:bg-[#F8F5EC]">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#143029]">Step 1</span>
              <span className="mt-1 block font-semibold">Register online</span>
              <span className="mt-1 block text-sm text-neutral-600">Create and verify your account.</span>
            </a>
            <a href="#download-app" className="rounded-xl border border-neutral-200 p-4 hover:bg-[#F8F5EC]">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#143029]">Step 2</span>
              <span className="mt-1 block font-semibold">Download the app</span>
              <span className="mt-1 block text-sm text-neutral-600">Sign in before your visit.</span>
            </a>
            <a href="#book-a-bay" className="rounded-xl border border-neutral-200 p-4 hover:bg-[#F8F5EC]">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#143029]">Step 3</span>
              <span className="mt-1 block font-semibold">Reserve your bay</span>
              <span className="mt-1 block text-sm text-neutral-600">Choose your time and complete checkout.</span>
            </a>
          </div>
        </section>

        <nav aria-label="Guide sections" className="mt-7 flex flex-wrap gap-2">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="rounded-full border border-[#143029]/20 bg-white px-3 py-2 text-sm font-medium text-[#143029] hover:border-[#143029]">{section.title}</a>
          ))}
        </nav>

        <div className="mt-6 grid gap-5">
          <GuideSection id="create-account" number="01" title="Create your TrackMan account" intro="Set up your free player account on the TrackMan website. We recommend doing this in your web browser, before downloading the mobile app.">
            <Steps>
              <li>Open the <strong>TrackMan Portal</strong> in your web browser.</li>
              <li>Select <strong>Create account</strong>, then choose <strong>Sign up with email</strong>.</li>
              <li>Enter your first name, last name and email. Complete any verification prompt and continue.</li>
              <li>Choose a password that meets the on-screen requirements.</li>
              <li>Review and accept TrackMan&apos;s terms, then complete the account creation.</li>
              <li>Check your email for the six-digit verification code. Enter it in the portal and confirm your email address.</li>
            </Steps>
            <div className="flex flex-wrap items-center gap-3">
              <ExternalLink href={TRACKMAN_PORTAL} variant="primary">Register with TrackMan</ExternalLink>
              <ExternalLink href={SUPPORT.account} variant="text">TrackMan account setup help</ExternalLink>
            </div>
            <div id="download-app" className="scroll-mt-44 rounded-xl border border-neutral-200 p-4 sm:p-5">
              <h3 className="text-lg font-semibold text-[#143029]">Download the TrackMan Golf app</h3>
              <p className="mt-2 text-neutral-700">Install the free TrackMan Golf app (not TrackMan Golf Pro). Open it and sign in with the same email and password. Complete your player profile if prompted.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <ExternalLink href={APPLE_APP}>iPhone · App Store</ExternalLink>
                <ExternalLink href={ANDROID_APP}>Android · Google Play</ExternalLink>
              </div>
            </div>
            <Tip title="Already have an account?">Skip registration and sign in. If you have a Scratch Club membership, use the email associated with that membership when you book.</Tip>
          </GuideSection>

          <GuideSection id="book-a-bay" number="02" title="Book a bay" intro="Reserve a private suite for your group in the TrackMan Golf app. You can also use the Book a Bay link on our website.">
            <Steps>
              <li>Open the TrackMan Golf app and sign in, then tap <strong>Book</strong>.</li>
              <li>Find <strong>The Scratch Club</strong> and tap <strong>Book</strong>. If it doesn&apos;t appear, use the magnifying glass at the top right to search for us.</li>
              <li>Tap <strong>Book a TrackMan Bay</strong> in the list.</li>
              <li>Choose <strong>Public</strong> or <strong>Member</strong> as applicable. Sign in to the booking system if prompted.</li>
              <li>Tap <strong>Add</strong> next to <strong>Visiting Golfers</strong> and set the total number of players, including yourself.</li>
              <li>Select the <strong>date</strong> at the top of the screen.</li>
              <li>Choose your desired available bay.</li>
              <li>Highlight your start time and the additional time slots you need in 30-minute increments. Choose up to four hours where offered; availability, booking minimums and your membership limits may vary.</li>
              <li>Tap <strong>Next</strong>.</li>
              <li>Check the day, time, bay, player count and price, then tap <strong>Go to Checkout</strong>.</li>
              <li>Review the terms, complete payment if required, and tap <strong>Complete reservation</strong>. To revise your selection before confirming, use <strong>Back to Basket</strong>.</li>
            </Steps>
            <Tip title="Make sure you are booked.">Look for the confirmation email with your bay and visit details. Keep it handy and check your reservation under My Bookings in the TrackMan Portal.</Tip>
            <div className="flex flex-wrap items-center gap-3">
              <ExternalLink href={LINKS.bookNow} variant="primary">Book a Bay Online</ExternalLink>
              <Link href="/memberships" className="text-sm font-semibold text-[#143029] underline underline-offset-4">Explore memberships</Link>
            </div>
          </GuideSection>

          <GuideSection id="cancel-booking" number="03" title="Cancel a reservation" intro="Plans change. Please release your reservation as soon as you know you cannot use it.">
            <Steps>
              <li>Open the TrackMan Portal and sign in using the email you used to make the reservation.</li>
              <li>Open <strong>Bookings</strong> and then <strong>My Bookings</strong>. You can also look for your upcoming bookings in the Golf app.</li>
              <li>Find the Scratch Club reservation and open it. If the cancellation option is available, select it.</li>
              <li>Read the cancellation/refund notice carefully before you confirm. Verify that the reservation shows as cancelled.</li>
              <li>If cancellation isn&apos;t offered, or you need help rescheduling, <Link href="/contact" className="font-semibold text-[#143029] underline">contact The Scratch Club</Link> with your booking information.</li>
            </Steps>
            <Tip title="Cancellation terms">Refunds, credits and eligibility depend on the terms of your reservation. Review the terms at checkout and in your confirmation email. Going back to the basket before checkout is not the same as cancelling a completed reservation.</Tip>
            <ExternalLink href={TRACKMAN_PORTAL} variant="primary">Manage My Bookings</ExternalLink>
          </GuideSection>

          <GuideSection id="arrive-and-login" number="04" title="Arrive and sign in to the simulator" intro="Your reservation gives you a bay and time. Your player login is what connects your own scores and swing data to your profile.">
            <Steps>
              <li>Bring your clubs and your phone. Follow the entry instructions in your confirmation email, then go to your assigned bay.</li>
              <li>When your reservation is ready, select <strong>Start Play</strong> on the simulator lock screen. Follow any prompts shown.</li>
              <li>Open the TrackMan Golf app on your phone, already signed in.</li>
              <li>Select <strong>Quick Login</strong> and scan the QR code displayed by the simulator. You can use its six-digit PIN as an alternative, or sign in with your TrackMan credentials on the simulator.</li>
              <li>Confirm that your own player profile is displayed. Add each golfer to the session; have them sign in with their own account if they want to keep their personal results.</li>
              <li>Choose a practice activity or a virtual course and enjoy your session.</li>
            </Steps>
            <Tip title="Need help finding us or getting in?"><Link href="/locations" className="font-semibold text-[#143029] underline">Get directions</Link> to Chilson Commons, or <Link href="/contact" className="font-semibold text-[#143029] underline">contact us</Link> before your visit if you have an access question.</Tip>
            <ExternalLink href={SUPPORT.login} variant="text">Official TrackMan Quick Login guide</ExternalLink>
          </GuideSection>

          <GuideSection id="game-settings" number="05" title="Play the way you like to play" intro="You do not need to be a scratch golfer. Choose a course or practice activity, add your players and tailor the round before you start.">
            <p className="text-neutral-700">For a virtual round, select a course in the simulator and work through the round setup. Choose your players and open the available game settings. These are the settings worth checking first:</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                ["Course & holes", "Pick a course and the number of holes that fits your reservation. Start with nine holes if you are learning the system."],
                ["Tee boxes", "Use the player edit (pencil) option and choose Tee. Select a distance appropriate for each golfer."],
                ["Putting & gimmes", "Choose manual putting if you want to putt, or an automatic option such as Auto - Two Putt for a quicker casual round. Set the gimme distance where available."],
                ["Game format", "Choose an individual round or, for a group, try a team format such as scramble if offered."],
                ["Mulligans", "For casual practice, turn mulligans on in Settings → Game to allow a replay. Turn them off for competitive play."],
                ["Course conditions", "Adjust available settings such as wind, pin position and green speed to your preference before you start."],
              ].map(([title, body]) => <div key={title} className="rounded-xl border border-neutral-200 p-4"><h3 className="font-semibold text-[#143029]">{title}</h3><p className="mt-2 text-sm leading-6 text-neutral-700">{body}</p></div>)}
            </div>
            <Tip title="Our first-round suggestion">Try nine holes from a comfortable tee, with automatic putting if you&apos;re short on time. Use the virtual range for a few warm-up shots first. For a competitive or handicap-eligible round, check the applicable TrackMan rules and required settings.</Tip>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <ExternalLink href={SUPPORT.putting} variant="text">Putting settings</ExternalLink>
              <ExternalLink href={SUPPORT.mulligans} variant="text">Mulligan settings</ExternalLink>
            </div>
          </GuideSection>

          <GuideSection id="extend-booking" number="06" title="Extend your current booking" intro="Want to play a little longer? Additional bay time is subject to availability and your booking or membership terms.">
            <Steps>
              <li>As your session nears its end, watch for the on-screen time warning.</li>
              <li>If the simulator offers <strong>Extend booking</strong>, select it before your session expires and scan the QR code it displays with your phone.</li>
              <li>Sign in if required, select the additional time and available booking option, review the cost and player count, then complete checkout.</li>
              <li>Wait for the new booking to be confirmed before continuing to play.</li>
              <li>If the extension option is unavailable, check the app or website for the next open time or contact us. Do not assume the bay is free after your reservation ends.</li>
            </Steps>
            <Tip title="Please leave time for the next golfer.">If no extension is available, finish promptly at the end of your reservation. Sign out of your player account, collect your belongings and leave the bay ready for the next group.</Tip>
            <div className="flex flex-wrap items-center gap-3">
              <ExternalLink href={LINKS.bookNow} variant="primary">Check Available Bay Times</ExternalLink>
              <ExternalLink href={SUPPORT.extension} variant="text">TrackMan extension guide</ExternalLink>
            </div>
          </GuideSection>
        </div>

        <section className="mt-7 rounded-2xl bg-[#143029] p-6 text-[#F8F5EC] sm:p-8">
          <h2 className="font-serif text-2xl sm:text-3xl">Every session is part of your golf journey.</h2>
          <p className="mt-3 max-w-2xl text-white/85">After your visit, open your TrackMan Golf app to review your activity, statistics and progress. We&apos;re here to help you feel at home with the technology and get more out of your golf.</p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="rounded-xl bg-[#F8F5EC] px-5 py-3 text-sm font-semibold text-[#143029] hover:bg-white">Ask Us a Question</Link>
            <Link href="/faq" className="text-sm font-semibold underline underline-offset-4">Frequently Asked Questions</Link>
          </div>
        </section>
        <p className="mt-4 text-center text-xs leading-5 text-neutral-600">TrackMan menus and available settings may change by app version and booking type. For more information, see the{" "}<a className="font-medium text-[#143029] underline" href={SUPPORT.booking} target="_blank" rel="noopener noreferrer">TrackMan booking help</a>.</p>
      </div>
    </div>
  );
}
