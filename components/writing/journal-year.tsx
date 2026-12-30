import { io } from "next/cache";
import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip } from "@/components/ui/tooltip";
import { journalExpand } from "@/lib/route-transition";
import {
  formatWritingDateLong,
  journalToday,
  journalYear,
  type WritingEntry,
} from "@/lib/writing";

function streakLabel(count: number) {
  return count === 1 ? "1 day" : `${count} days`;
}

function Streak({ count }: { count: number | null }) {
  if (count === null) {
    return (
      <>
        <Skeleton className="h-2.5 w-9" rounded="rounded-sm" />
        <span className="sr-only">loading</span>
      </>
    );
  }
  return <span className="text-foreground">{streakLabel(count)}</span>;
}

export function JournalYear({
  entries,
  today,
}: {
  entries: WritingEntry[];
  today?: string;
}) {
  const year = journalYear(entries, today);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-[13px] tracking-[-0.01em] text-muted">
          {year.writtenCount} of {year.dayCount} days written
        </p>
        <p className="ml-auto text-right text-[13px] tracking-[-0.01em] text-muted tabular-nums">
          Current streak{" "}
          <Streak count={year.currentStreak} />
          <span aria-hidden="true" className="px-2 text-writing-written">
            ·
          </span>
          Max streak{" "}
          <Streak count={year.maxStreak} />
        </p>
      </div>

      <div
        className="flex flex-wrap gap-1"
        role="list"
        aria-label={`${year.year} journal days`}
      >
        {year.dates.map((date) => {
          const written = year.written.has(date);
          const inCurrent = year.currentDates.has(date);
          const isToday = date === today;
          const label = written
            ? formatWritingDateLong(date)
            : `${formatWritingDateLong(date)}, not written`;
          const tip = isToday ? `${label}, today` : label;

          if (!written) {
            return (
              <span key={date} role="listitem" className="inline-flex">
                <Tooltip label={tip}>
                  <span
                    aria-label={tip}
                    className={`h-2.5 w-2.5 rounded-[2px] ${isToday ? "bg-foreground/35" : "bg-writing-empty"}`}
                  />
                </Tooltip>
              </span>
            );
          }

          return (
            <span key={date} role="listitem" className="inline-flex">
              <Tooltip label={tip}>
                <Link
                  href={`/journal/${date}`}
                  transitionTypes={journalExpand}
                  aria-label={tip}
                  className={`h-2.5 w-2.5 rounded-[2px] transition-colors duration-200 hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40 ${
                    inCurrent ? "bg-foreground" : "bg-writing-written"
                  }`}
                />
              </Tooltip>
            </span>
          );
        })}
      </div>
    </div>
  );
}

export async function JournalYearLive({
  entries,
}: {
  entries: WritingEntry[];
}) {
  await io();
  return <JournalYear entries={entries} today={journalToday(new Date())} />;
}
