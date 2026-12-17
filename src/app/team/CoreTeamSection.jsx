import { CORE_TEAM_MEMBERS } from "./teamData";
import TeamMemberCard from "./TeamMemberCard";

export default function CoreTeamSection() {
  return (
    <section
      aria-labelledby="team-title"
      className="team-section-surface border-t border-line"
    >
      <div className="site-container section">
        <div className="team-section-heading">
          <p className="team-eyebrow mb-3 text-terracotta">
            02 — Engineering, research &amp; operations
          </p>
          <h2 id="team-title" className="t-h2">
            The team
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted">
            A collaborative team turning ideas into reliable, user-focused
            software.
          </p>
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-12 max-[239px]:hidden sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {CORE_TEAM_MEMBERS.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </ul>
      </div>
    </section>
  );
}
