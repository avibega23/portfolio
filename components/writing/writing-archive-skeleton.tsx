import { SearchIcon } from "@/components/icons/search-icon";
import { Skeleton, SkeletonLine } from "@/components/ui/skeleton";
import { groupJournalByMonth, writingPageSize } from "@/lib/writing-search";

type Entry = { slug: string; title: string; date: string };

function Rows({ entries }: { entries: Entry[] }) {
  return (
    <div className="flex flex-col">
      {entries.map((entry) => (
        <div
          key={entry.slug}
          className="flex items-center justify-between gap-6 py-2"
        >
          {/* Invisible title keeps the row the same size as the real one. */}
          <span className="min-w-0 text-[15px] leading-snug tracking-[-0.015em] text-transparent select-none">
            <span className="skeleton inline box-decoration-clone rounded-sm">
              {entry.title}
            </span>
          </span>
          <SkeletonLine className="shrink-0 text-[13px]">
            <Skeleton className="h-2.5 w-10" rounded="rounded-sm" />
          </SkeletonLine>
        </div>
      ))}
    </div>
  );
}

export function WritingArchiveSkeleton({
  entries,
  groupMonths = false,
}: {
  entries: Entry[];
  groupMonths?: boolean;
}) {
  const visible = entries.slice(0, writingPageSize);

  return (
    <div role="status" aria-busy="true" aria-label="Loading entries">
      <div aria-hidden="true">
        <div className="relative">
          <SearchIcon className="absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-muted" />
          <div className="py-2.5 pr-8 pl-7 text-[15px] tracking-[-0.015em] text-muted">
            Search
          </div>
          <span className="absolute inset-x-0 bottom-0 h-px bg-writing-rule" />
        </div>

        <div className="mt-6">
          {visible.length === 0 ? (
            <p className="text-[15px] tracking-[-0.015em] text-muted">
              Nothing written yet.
            </p>
          ) : groupMonths ? (
            <div className="flex flex-col gap-9">
              {groupJournalByMonth(visible).map((month) => (
                <div key={month.key}>
                  <p className="pb-1 text-xs font-semibold tracking-tight text-muted">
                    {month.label}
                  </p>
                  <Rows entries={month.entries} />
                </div>
              ))}
            </div>
          ) : (
            <Rows entries={visible} />
          )}
        </div>
      </div>
    </div>
  );
}
