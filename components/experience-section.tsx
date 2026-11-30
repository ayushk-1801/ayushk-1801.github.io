"use client";

import { useState } from "react";
import type portfolio from "@/data/portfolio.json";

type Experience = (typeof portfolio.experience)[number];

export function ExperienceSection({ experience }: { experience: Experience[] }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleExperience = isExpanded ? experience : experience.slice(0, 3);

  return (
    <section aria-labelledby="work-title" className="mt-12 sm:mt-20" id="work">
      <h2 className="mb-6 text-lg font-normal" id="work-title">
        Experience
      </h2>
      <ul className="flex flex-col gap-8" id="experience-list">
        {visibleExperience.map(({ company, role, dates, location }) => (
          <li
            className="grid grid-cols-[minmax(0,1fr)_minmax(7rem,40%)] items-start gap-x-4 gap-y-2 sm:flex sm:flex-row sm:justify-between sm:gap-6"
            key={company}
          >
            <div className="min-w-0">
              <h3 className="text-base font-semibold">{company}</h3>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">{role}</p>
            </div>
            <div className="min-w-0 text-right text-sm leading-5 text-muted-foreground sm:shrink-0">
              <p className="tabular-nums">{dates}</p>
              {location && <p className="mt-1">{location}</p>}
            </div>
          </li>
        ))}
        {experience.length > 3 && (
          <li>
            <button
              aria-controls="experience-list"
              aria-expanded={isExpanded}
              className="group flex w-full cursor-pointer items-center gap-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              onClick={() => setIsExpanded((expanded) => !expanded)}
              type="button"
            >
              <span
                aria-hidden="true"
                className="min-w-3 flex-1 border-b border-dotted border-border sm:min-w-4"
              />
              <span className="shrink-0 text-muted-foreground group-hover:text-foreground">
                {isExpanded ? "Less" : "More"}
              </span>
              <span
                aria-hidden="true"
                className="min-w-3 flex-1 border-b border-dotted border-border sm:min-w-4"
              />
            </button>
          </li>
        )}
      </ul>
    </section>
  );
}
