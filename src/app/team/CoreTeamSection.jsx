import { CORE_TEAM_MEMBERS } from "./teamData";
import TeamMemberCard from "./TeamMemberCard";

export default function CoreTeamSection() {
  return (
    <section aria-labelledby="team-title" className="border-t border-line">
      <div className="site-container section">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="team-eyebrow mb-2">
              Engineering, research &amp; operations
            </p>
            <h2 id="team-title" className="t-h2">
              The team
            </h2>
          </div>
        </div>

        <ul className="mt-8 grid gap-x-8 gap-y-12 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {CORE_TEAM_MEMBERS.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </ul>
      </div>
    </section>
  );
}
