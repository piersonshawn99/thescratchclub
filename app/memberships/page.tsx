// --- FILE: app/memberships/page.tsx ---
import MembershipsClient from "@/components/memberships/MembershipsClient";

export const metadata = {
  title: "Memberships | The Scratch Club",
  description:
    "Compare Player Flex Monthly and Player Annual golf memberships at The Scratch Club, with included weekday bay time and preferred rates.",
};

export default function Page() {
  return <MembershipsClient />;
}
