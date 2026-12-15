"use client";

import { useState } from "react";

function LinkedinIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

function MinusIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
    </svg>
  );
}

export default function TeamMemberCard({ member }) {
  const [expanded, setExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const bioId = `bio-${member.id}`;

  return (
    <li className="h-full">
      <article className="flex h-full flex-col">
        <div className="relative aspect-[4/5] overflow-hidden bg-paper-deep">
          {imgError ? (
            <div className="flex h-full w-full items-center justify-center bg-ink text-2xl font-medium tracking-widest text-paper/85">
              {member.initials}
            </div>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              loading="lazy"
              onError={() => setImgError(true)}
              className="absolute inset-0 h-full w-full object-cover object-top grayscale contrast-105"
            />
          )}
        </div>

        <div className="flex flex-1 flex-col pt-3.5">
          <h3 className="team-card-name text-[15px] font-medium text-ink">
            {member.name}
          </h3>

          <div className="flex items-center gap-2.5">
            <p className="t-small">{member.role}</p>
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center text-muted transition-colors hover:text-ink"
              >
                <LinkedinIcon />
                <span className="sr-only">
                  LinkedIn profile of {member.name} (opens in a new tab)
                </span>
              </a>
            )}
          </div>

          <p
            id={bioId}
            className={`mt-2.5 text-[13.5px] leading-[1.55] text-muted ${
              expanded ? "" : "line-clamp-3"
            }`}
          >
            {member.bioSegments.map((segment, index) =>
              segment.bold ? (
                <strong key={index} className="font-medium text-ink">
                  {segment.text}
                </strong>
              ) : (
                <span key={index}>{segment.text}</span>
              ),
            )}
          </p>

          <div
            className={`flex items-center gap-5 pt-4 ${
              expanded ? "mt-auto" : "mt-6"
            }`}
          >
            <button
              type="button"
              className="inline-flex min-h-[40px] items-center gap-1.5 text-[13px] font-medium text-ink transition-colors hover:text-muted"
              aria-expanded={expanded}
              aria-controls={bioId}
              onClick={() => setExpanded((prev) => !prev)}
            >
              {expanded ? <MinusIcon /> : <PlusIcon />}
              {expanded ? "Less" : "Full background"}
              <span className="sr-only"> for {member.name}</span>
            </button>
          </div>
        </div>
      </article>
    </li>
  );
}
