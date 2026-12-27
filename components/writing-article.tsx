import Image from "next/image";
import Link from "next/link";
import {
  collapseTransition,
  expandTransition,
} from "@/lib/route-transition";
import {
  dayOfYear,
  formatWritingDateLong,
  type WritingEntry,
  type WritingNeighbor,
} from "@/lib/writing";

export function WritingArticle({
  entry,
  backHref,
  backLabel,
  newer,
  older,
}: {
  entry: WritingEntry;
  backHref: "/blog" | "/journal";
  backLabel: string;
  newer: WritingNeighbor | null;
  older: WritingNeighbor | null;
}) {
  const meta =
    entry.kind === "journal"
      ? `Day ${dayOfYear(entry.date)} · ${formatWritingDateLong(entry.date)}`
      : formatWritingDateLong(entry.date);
  const previousLabel = entry.kind === "blog" ? "Previous blog" : "Previous journal";
  const nextLabel = entry.kind === "blog" ? "Next blog" : "Next journal";

  return (
    <article className="pt-4">
      <Link
        href={backHref}
        transitionTypes={collapseTransition(backHref)}
        className="text-[13px] tracking-[-0.015em] text-muted transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
      >
        {backLabel}
      </Link>

      <p className="mt-10 text-[13px] tracking-[-0.01em] text-muted">{meta}</p>
      <h1 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-[32px]">
        {entry.title}
      </h1>

      {entry.image ? (
        <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-xl bg-secondary">
          <Image
            src={entry.image}
            alt=""
            fill
            sizes="(max-width: 672px) calc(100vw - 2rem), 640px"
            className="object-cover"
            priority
          />
        </div>
      ) : null}

      <div
        className="writing-body mt-8"
        dangerouslySetInnerHTML={{ __html: entry.html }}
      />

      {older || newer ? (
        <nav
          aria-label="More writing"
          className="mt-14 flex items-start justify-between gap-6 border-t border-writing-rule pt-5"
        >
          {older ? (
            <Link
              href={`${backHref}/${older.slug}`}
              transitionTypes={expandTransition(backHref)}
              className="group min-w-0 max-w-[48%] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
            >
              <span className="block text-xs font-semibold tracking-tight text-muted">
                {previousLabel}
              </span>
              <span className="mt-1.5 block text-[15px] leading-snug tracking-[-0.015em] text-foreground underline decoration-transparent decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-200 group-hover:decoration-foreground/40">
                {older.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {newer ? (
            <Link
              href={`${backHref}/${newer.slug}`}
              transitionTypes={expandTransition(backHref)}
              className="group min-w-0 max-w-[48%] text-right focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
            >
              <span className="block text-xs font-semibold tracking-tight text-muted">
                {nextLabel}
              </span>
              <span className="mt-1.5 block text-[15px] leading-snug tracking-[-0.015em] text-foreground underline decoration-transparent decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-200 group-hover:decoration-foreground/40">
                {newer.title}
              </span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
