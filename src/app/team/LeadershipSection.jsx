import { LEADERSHIP_MEMBERS } from "./teamData";
import TeamMemberCard from "./TeamMemberCard";

export default function LeadershipSection() {
  return (
    <section aria-labelledby="founders-title" className="site-container section">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="team-eyebrow mb-2">Founders</p>
          <h2 id="founders-title" className="t-h2">
            Leadership
          </h2>
        </div>
      </div>

      <ul className="mt-8 grid gap-x-8 gap-y-12 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
        {LEADERSHIP_MEMBERS.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </ul>
    </section>
  );
}
