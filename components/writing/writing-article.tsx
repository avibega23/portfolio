import Image from "next/image";
import Link from "next/link";
import { BackLink } from "@/components/common/back-link";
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
  newer,
  older,
}: {
  entry: WritingEntry;
  backHref: "/blog" | "/journal";
  newer: WritingNeighbor | null;
  older: WritingNeighbor | null;
}) {
  const meta =
    entry.kind === "journal"
      ? `Day ${dayOfYear(entry.date)} · ${formatWritingDateLong(entry.date)}`
      : formatWritingDateLong(entry.date);
  const previousLabel = entry.kind === "blog" ? "Previous blog" : "Previous journal";
  const nextLabel = entry.kind === "blog" ? "Next blog" : "Next journal";
  const backText = entry.kind === "blog" ? "Back to blog" : "Back to journal";
  const generatedCover = entry.image.startsWith("/og/");

  return (
    <article className="pt-4">
      <BackLink
        href={backHref}
        label={backText}
        text={backText}
        transitionTypes={collapseTransition(backHref)}
      />

      <p className="mt-8 text-[13px] tracking-[-0.01em] text-muted">{meta}</p>
      <h1 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-reading-title sm:text-[32px]">
        {entry.title}
      </h1>

      <div
        className={`relative mt-7 overflow-hidden rounded-xl bg-secondary ring-1 ring-writing-rule ${
          generatedCover ? "aspect-[1200/630]" : "aspect-[16/10]"
        }`}
      >
        <Image
          src={entry.image}
          alt={entry.title}
          fill
          sizes="(max-width: 672px) calc(100vw - 2rem), 640px"
          className={generatedCover ? "object-contain" : "object-cover"}
          unoptimized={generatedCover}
          priority
        />
      </div>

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
              <span className="mt-1.5 block text-[15px] leading-snug tracking-[-0.015em] text-reading-title underline decoration-transparent decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-200 group-hover:decoration-foreground/40">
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
              <span className="mt-1.5 block text-[15px] leading-snug tracking-[-0.015em] text-reading-title underline decoration-transparent decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-200 group-hover:decoration-foreground/40">
                {newer.title}
              </span>
            </Link>
          ) : null}
        </nav>
      ) : null}
    </article>
  );
}
