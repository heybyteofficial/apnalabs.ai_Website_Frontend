import { pageMeta } from "@/config/site";
import TeamHero from "./TeamHero";
import LeadershipSection from "./LeadershipSection";
import CoreTeamSection from "./CoreTeamSection";
import SiteFooter from "@/components/SiteFooter";

export const metadata = pageMeta({
  title: "Team",
  description:
    "Leadership, engineering, and research builders behind Apna Labs.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <div className="bg-paper text-ink">
      <TeamHero />
      <LeadershipSection />
      <CoreTeamSection />
      <SiteFooter />
    </div>
  );
}
