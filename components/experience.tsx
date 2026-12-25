import { io } from "next/cache";
import {
  ChevronIcon,
  CompanyIcon,
  ExperienceCard,
} from "@/components/experience-card";
import {
  currentMonthKey,
  experiences,
  formatExperienceDuration,
  formatExperiencePeriod,
} from "@/lib/experience";

export function ExperienceFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading experience"
      className="flex w-full flex-col pb-16"
    >
      <span className="pb-3 text-xs font-semibold tracking-[0.14em] text-muted">
        EXPERIENCE
      </span>
      <div className="flex flex-col gap-2.5">
        {experiences.map((experience) => (
          <div key={experience.id} className="flex items-center gap-3 py-3">
            <CompanyIcon company={experience.company} logo={experience.logo} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold tracking-[-0.02em] text-foreground">
                {experience.company}
              </p>
              <p className="mt-0.5 truncate text-sm text-muted">
                {experience.role}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <div className="text-right">
                <p className="text-xs font-medium tracking-[-0.01em] text-muted">
                  {formatExperiencePeriod(experience.start, experience.end)}
                </p>
                <span className="mt-1 ml-auto block h-2.5 w-8 rounded-full bg-secondary" />
              </div>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full text-muted">
                <ChevronIcon className="h-4 w-4" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const Experience = async () => {
  await io();
  const nowMonth = currentMonthKey(new Date());

  return (
    <section className="flex w-full flex-col pb-12 pt-2">
      <span className="pb-3 text-xs font-semibold tracking-[0.14em] text-muted">
        EXPERIENCE
      </span>
      <div className="flex flex-col gap-2.5">
        {experiences.map((experience) => (
          <ExperienceCard
            key={experience.id}
            company={experience.company}
            role={experience.role}
            period={formatExperiencePeriod(experience.start, experience.end)}
            duration={formatExperienceDuration(
              experience.start,
              experience.end,
              nowMonth,
            )}
            description={experience.description}
            logo={experience.logo}
            links={experience.links}
          />
        ))}
      </div>
    </section>
  );
};

export default Experience;
