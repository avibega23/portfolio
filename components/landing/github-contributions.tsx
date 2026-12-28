import { ContributionDay } from "@/components/contributions/contribution-day";
import { ContributionScroll } from "@/components/contributions/contribution-scroll";
import { githubConfig } from "@/config/Github";
import {
  GITHUB_USERNAME,
  getGitHubContributions,
} from "@/lib/github-contributions";
import {
  buildContributionWeeks,
  contributionDayLabels,
  contributionMonthLabel,
} from "@/lib/contribution-weeks";

const levelClass = [
  "bg-contrib-0",
  "bg-contrib-1",
  "bg-contrib-2",
  "bg-contrib-3",
  "bg-contrib-4",
];

export function GitHubContributionsFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading GitHub contributions"
      className="flex w-full flex-col"
    >
      <span className="pb-4 text-xs font-semibold tracking-tight text-muted">
        {githubConfig.label}
      </span>
      <div className="h-[148px] animate-pulse rounded-xl bg-secondary" />
    </section>
  );
}

export async function GitHubContributions() {
  const data = await getGitHubContributions();
  if (!data) return null;

  const weeks = buildContributionWeeks(data.contributions);
  let previousMonth = "";

  return (
    <section className="flex w-full flex-col">
      <span className="pb-4 text-xs font-semibold tracking-tight text-muted">
        {githubConfig.label}
      </span>

      <div className="rounded-xl border border-foreground/15 bg-background p-3">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="text-[13px] tracking-[-0.015em] text-muted">
            <span className="font-semibold text-foreground">
              {data.total.toLocaleString("en-US")}
            </span>{" "}
            {githubConfig.summary}
          </p>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center text-[13px] tracking-[-0.015em] text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
          >
            @{GITHUB_USERNAME}
            <span className="ml-1 inline-flex w-3.5 translate-x-0 translate-y-0 overflow-hidden opacity-100 sm:ml-0 sm:w-0 sm:translate-x-[-2px] sm:translate-y-[2px] sm:opacity-0 sm:transition-[width,margin,opacity,transform] sm:duration-200 sm:ease-out sm:group-hover:ml-1 sm:group-hover:w-3.5 sm:group-hover:translate-x-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:ml-1 sm:group-focus-visible:w-3.5 sm:group-focus-visible:translate-x-0 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100 motion-reduce:transition-none">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.7}
                stroke="currentColor"
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 19.5 19.5 4.5M19.5 4.5H8.25M19.5 4.5v11.25"
                />
              </svg>
            </span>
          </a>
        </div>

        <ContributionScroll>
          <div className="flex min-w-fit gap-2">
            <div className="flex flex-col gap-[3px] pt-[18px]">
              {contributionDayLabels.map((label, index) => (
                <span
                  key={`${label}-${index}`}
                  className="flex h-[10px] items-center text-[9px] leading-none text-muted"
                >
                  {label}
                </span>
              ))}
            </div>

            <div className="flex gap-[3px]">
              {weeks.map((week, weekIndex) => {
                const label = contributionMonthLabel(week);
                const showMonth = Boolean(label && label !== previousMonth);
                if (label) previousMonth = label;

                return (
                  <div key={weekIndex} className="flex flex-col gap-[3px]">
                    <span className="h-3.5 text-[9px] leading-none text-muted">
                      {showMonth ? label : ""}
                    </span>
                    {week.map((day, dayIndex) =>
                      day ? (
                        <ContributionDay
                          key={day.date}
                          date={day.date}
                          count={day.count}
                          noun="contribution"
                          className={`h-[10px] w-[10px] rounded-[2px] ${
                            levelClass[Math.min(day.level, 4)] ?? levelClass[0]
                          }`}
                        />
                      ) : (
                        <span
                          key={`empty-${weekIndex}-${dayIndex}`}
                          className="h-[10px] w-[10px]"
                        />
                      ),
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </ContributionScroll>

        <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-muted">
          <span>Less</span>
          {levelClass.map((className) => (
            <span
              key={className}
              className={`h-[10px] w-[10px] rounded-[2px] ${className}`}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </section>
  );
}
