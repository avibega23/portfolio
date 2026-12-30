import { ContributionScroll } from "@/components/contributions/contribution-scroll";
import { Skeleton } from "@/components/ui/skeleton";
import { contributionDayLabels } from "@/lib/contribution-weeks";

const weeks = 53;
const cellPitch = 13;
const gridWidth = weeks * cellPitch - 3;
const gridHeight = 7 * cellPitch - 3;

export function ContributionSkeleton({
  label,
  loadingLabel,
  summary,
  handle,
}: {
  label: string;
  loadingLabel: string;
  summary: string;
  handle: string;
}) {
  return (
    <section
      aria-busy="true"
      aria-label={loadingLabel}
      className="flex w-full flex-col"
    >
      <span className="pb-4 text-xs font-semibold tracking-tight text-muted">
        {label}
      </span>

      <div
        aria-hidden="true"
        className="rounded-xl border border-foreground/15 bg-background p-3"
      >
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <p className="text-[13px] tracking-[-0.015em] text-muted">
            <Skeleton className="h-2.5 w-6" rounded="rounded-sm" /> {summary}
          </p>
          <span className="inline-flex items-center text-[13px] tracking-[-0.015em] text-muted">
            {handle}
            <span className="ml-1 inline-flex w-3.5 sm:hidden" />
          </span>
        </div>

        <ContributionScroll>
          <div className="flex min-w-fit gap-2">
            <div className="flex flex-col gap-[3px] pt-[18px]">
              {contributionDayLabels.map((day, index) => (
                <span
                  key={`${day}-${index}`}
                  className="flex h-[10px] items-center text-[9px] leading-none text-muted"
                >
                  {day}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-[3px]">
              <div className="flex h-3.5 justify-between pr-8">
                {Array.from({ length: 12 }, (_, index) => (
                  <Skeleton
                    key={index}
                    className="h-[7px] w-4"
                    rounded="rounded-[2px]"
                  />
                ))}
              </div>
              <div
                className="skeleton skeleton-cells"
                style={{ width: gridWidth, height: gridHeight }}
              />
            </div>
          </div>
        </ContributionScroll>

        <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-muted">
          <span>Less</span>
          {Array.from({ length: 5 }, (_, index) => (
            <Skeleton
              key={index}
              className="h-[10px] w-[10px]"
              rounded="rounded-[2px]"
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </section>
  );
}
