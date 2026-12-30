import { io } from "next/cache";
import {
  ChevronIcon,
  CompanyIcon,
  ExperienceCard,
} from "@/components/experience/experience-card";
import { Skeleton, SkeletonLine } from "@/components/ui/skeleton";
import { experiences } from "@/config/Experience";
import {
  currentMonthKey,
  formatExperienceDuration,
  formatExperiencePeriod,
} from "@/lib/experience";

export function ExperienceFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading experience"
      className="flex w-full flex-col"
    >
      <span className="pb-4 text-xs font-semibold tracking-tight text-muted">
        EXPERIENCE
      </span>
      <div className="flex flex-col gap-3">
        {experiences.map((experience) => (
          <div key={experience.id} className="flex items-center gap-3">
            <CompanyIcon company={experience.company} logo={experience.logo} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[16px] font-semibold tracking-[-0.02em] text-foreground">
                {experience.company}
              </p>
              <p className="mt-0.5 truncate text-[13px] text-muted">
                {experience.role}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2.5">
              <div className="text-right">
                <p className="text-[13px] font-medium tracking-[-0.01em] text-muted">
                  {formatExperiencePeriod(experience.start, experience.end)}
                </p>
                <SkeletonLine className="mt-0.5 justify-end text-[13px]">
                  <Skeleton className="h-2.5 w-12" rounded="rounded-sm" />
                </SkeletonLine>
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
    <section className="flex w-full flex-col">
      <span className="pb-4 text-xs font-semibold tracking-tight text-muted">
        EXPERIENCE
      </span>
      <div className="flex flex-col gap-3">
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
