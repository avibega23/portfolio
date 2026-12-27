import Link from "next/link";
import { expandTransition } from "@/lib/route-transition";
import { formatWritingDate, type WritingListItem } from "@/lib/writing-search";

export function WritingList({
  entries,
  basePath,
  emptyLabel = "Nothing written yet.",
}: {
  entries: Pick<WritingListItem, "slug" | "title" | "date">[];
  basePath: "/blog" | "/journal";
  emptyLabel?: string;
}) {
  if (entries.length === 0) {
    return <p className="text-[15px] tracking-[-0.015em] text-muted">{emptyLabel}</p>;
  }

  return (
    <ul className="flex flex-col">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <Link
            href={`${basePath}/${entry.slug}`}
            transitionTypes={expandTransition(basePath)}
            className="group flex items-baseline justify-between gap-6 py-2 no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
          >
            <span className="min-w-0 text-[15px] leading-snug tracking-[-0.015em] text-foreground underline decoration-transparent decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-200 group-hover:decoration-foreground/40 group-focus-visible:decoration-foreground/40">
              {entry.title}
            </span>
            <time
              dateTime={entry.date}
              className="shrink-0 text-[13px] tracking-[-0.01em] text-muted tabular-nums"
            >
              {formatWritingDate(entry.date)}
            </time>
          </Link>
        </li>
      ))}
    </ul>
  );
}
