import Link from "next/link";
import { journalExpand } from "@/lib/route-transition";
import { formatWritingDateLong, journalYear, type WritingEntry } from "@/lib/writing";

function streakLabel(count: number) {
  return count === 1 ? "1 day" : `${count} days`;
}

export function JournalYear({ entries }: { entries: WritingEntry[] }) {
  const year = journalYear(entries);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="text-[13px] tracking-[-0.01em] text-muted">
          {year.writtenCount} of {year.dayCount} days written
        </p>
        <p className="ml-auto text-right text-[13px] tracking-[-0.01em] text-muted tabular-nums">
          Current streak {streakLabel(year.currentStreak)}
          <span aria-hidden="true" className="px-2 text-writing-written">
            ·
          </span>
          Max streak {streakLabel(year.maxStreak)}
        </p>
      </div>

      <div
        className="flex flex-wrap gap-[3px]"
        role="list"
        aria-label={`${year.year} journal days`}
      >
        {year.dates.map((date) => {
          const written = year.written.has(date);
          const label = written
            ? formatWritingDateLong(date)
            : `${formatWritingDateLong(date)}, not written`;

          if (!written) {
            return (
              <span
                key={date}
                role="listitem"
                title={label}
                className="h-2 w-2 rounded-[1.5px] bg-writing-empty"
              />
            );
          }

          return (
            <Link
              key={date}
              href={`/journal/${date}`}
              transitionTypes={journalExpand}
              role="listitem"
              aria-label={label}
              title={label}
              className="h-2 w-2 rounded-[1.5px] bg-writing-written transition-colors duration-200 hover:bg-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
            />
          );
        })}
      </div>
    </div>
  );
}
