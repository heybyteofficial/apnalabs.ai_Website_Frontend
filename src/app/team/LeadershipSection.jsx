import { LEADERSHIP_MEMBERS } from "./teamData";
import TeamMemberCard from "./TeamMemberCard";

export default function LeadershipSection() {
  return (
    <section
      id="founders-title"
      aria-labelledby="leadership-title"
      className="team-section-surface site-container section scroll-mt-16"
    >
      <div className="team-section-heading">
        <p className="team-eyebrow mb-3 text-terracotta">01 — Founders</p>
        <h2 id="leadership-title" className="t-h2">
          Leadership
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted">
          Hands-on leadership, staying close to the craft, the clients, and
          every detail that shapes the work.
        </p>
      </div>

      <ul className="mt-10 grid gap-x-8 gap-y-12 max-[239px]:hidden sm:mt-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
        {LEADERSHIP_MEMBERS.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </ul>
    </section>
  );
}
