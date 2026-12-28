import { io } from "next/cache";
import { ContributionDay } from "@/components/contributions/contribution-day";
import { ContributionScroll } from "@/components/contributions/contribution-scroll";
import { leetcodeConfig } from "@/config/LeetCode";
import {
  buildContributionWeeks,
  contributionDayLabels,
  contributionMonthLabel,
  dateFromUnixSeconds,
  formatUtcDate,
  shiftDate,
  type ContributionDay as ContributionDayData,
} from "@/lib/contribution-weeks";
import {
  LEETCODE_USERNAME,
  getLeetCodeSubmissionCalendar,
} from "@/lib/leetcode-contributions";

const levelClass = [
  "bg-leetcode-0",
  "bg-leetcode-1",
  "bg-leetcode-2",
  "bg-leetcode-3",
  "bg-leetcode-4",
];

function levelFor(count: number) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

export function LeetCodeContributionsFallback() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading LeetCode submissions"
      className="flex w-full flex-col"
    >
      <span className="pb-4 text-xs font-semibold tracking-tight text-muted">
        {leetcodeConfig.label}
      </span>
      <div className="h-[148px] animate-pulse rounded-xl bg-secondary" />
    </section>
  );
}

export async function LeetCodeContributions() {
  await io();
  const today = formatUtcDate(new Date());
  const year = Number(today.slice(0, 4));
  const start = shiftDate(today, -364);

  const [previousYear, currentYear] = await Promise.all([
    getLeetCodeSubmissionCalendar(LEETCODE_USERNAME, year - 1),
    getLeetCodeSubmissionCalendar(LEETCODE_USERNAME, year),
  ]);

  if (!previousYear && !currentYear) return null;

  const counts = new Map<string, number>();
  for (const calendar of [previousYear, currentYear]) {
    if (!calendar) continue;
    for (const [timestamp, count] of Object.entries(calendar)) {
      counts.set(dateFromUnixSeconds(Number(timestamp)), count);
    }
  }

  const contributions: ContributionDayData[] = [];
  let cursor = start;
  let total = 0;

  while (cursor <= today) {
    const count = counts.get(cursor) ?? 0;
    total += count;
    contributions.push({ date: cursor, count, level: levelFor(count) });
    cursor = shiftDate(cursor, 1);
  }

  const weeks = buildContributionWeeks(contributions);
  let previousMonth = "";

  return (
    <section className="flex w-full flex-col">
      <span className="pb-4 text-xs font-semibold tracking-tight text-muted">
        {leetcodeConfig.label}
      </span>

      <div className="rounded-xl border border-foreground/15 bg-background p-3">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="text-[13px] tracking-[-0.015em] text-muted">
            <span className="font-semibold text-foreground">
              {total.toLocaleString("en-US")}
            </span>{" "}
            {leetcodeConfig.summary}
          </p>
          <a
            href={`https://leetcode.com/u/${LEETCODE_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center text-[13px] tracking-[-0.015em] text-muted transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
          >
            {LEETCODE_USERNAME}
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
                          noun="submission"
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
