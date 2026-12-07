// --- FILE: app/memberships/page.tsx ---
import MembershipsClient from "@/components/memberships/MembershipsClient";

export const metadata = {
  title: "Memberships | The Scratch Club",
  description:
    "Compare Player and Signature golf memberships at The Scratch Club. Choose flexible monthly billing or a 12-month commitment and sign up through TrackMan.",
};

export default function Page() {
  return <MembershipsClient />;
}
