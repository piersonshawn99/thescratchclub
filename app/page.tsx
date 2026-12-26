import type { Metadata } from "next";
import ScratchClubLandingPage from "@/components/ScratchClubLandingPage";

export const metadata: Metadata = {
  title: "Indoor Golf & TrackMan Simulators Near Pinckney, MI | The Scratch Club",
  description:
    "Discover The Scratch Club in Hamburg Township, near Pinckney, Michigan. Play and practice year-round in private TrackMan golf simulator suites. Book a bay or explore memberships.",
  alternates: { canonical: "https://www.scratchclubgolf.com/" },
};

export default function Page() {
  return <ScratchClubLandingPage />;
}
