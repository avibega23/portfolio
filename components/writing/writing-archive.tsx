"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SearchIcon } from "@/components/icons/search-icon";
import { WritingList } from "@/components/writing/writing-list";
import {
  filterWritingItems,
  groupJournalByMonth,
  paginateWritingItems,
  writingPageSize,
  type WritingListItem,
} from "@/lib/writing-search";

function writeArchiveUrl(pathname: string, query: string, page: number) {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim());
  if (page > 1) params.set("page", String(page));
  const search = params.toString();
  window.history.replaceState(null, "", search ? `${pathname}?${search}` : pathname);
}

export function WritingArchive({
  items,
  basePath,
  initialQuery,
  initialPage,
  groupMonths = false,
  searchLabel,
  recent = null,
}: {
  items: WritingListItem[];
  basePath: "/blog" | "/journal";
  initialQuery: string;
  initialPage: number;
  groupMonths?: boolean;
  searchLabel: string;
  recent?: {
    slug: string;
    title: string;
    date: string;
    when: "Today" | "Yesterday";
  } | null;
}) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(initialPage);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    function syncFromUrl() {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q")?.trim() ?? "");
      const nextPage = Number(params.get("page"));
      setPage(Number.isInteger(nextPage) && nextPage > 0 ? nextPage : 1);
    }

    window.addEventListener("popstate", syncFromUrl);
    return () => window.removeEventListener("popstate", syncFromUrl);
  }, []);

  const filtered = useMemo(() => filterWritingItems(items, query), [items, query]);
  const paged = paginateWritingItems(filtered, page, writingPageSize);
  const months = groupMonths ? groupJournalByMonth(paged.items) : null;

  function updateQuery(nextQuery: string) {
    setQuery(nextQuery);
    setPage(1);
    writeArchiveUrl(pathname, nextQuery, 1);
  }

  function updatePage(nextPage: number) {
    setPage(nextPage);
    writeArchiveUrl(pathname, query, nextPage);
  }

  function clearQuery() {
    updateQuery("");
    inputRef.current?.focus();
  }

  const searching = query.trim().length > 0;
  const resultMotion = reduceMotion
    ? { duration: 0 }
    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <div>
      <label className="sr-only" htmlFor={`${basePath}-search`}>
        {searchLabel}
      </label>
      <div className="relative">
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-0 text-muted"
          animate={
            reduceMotion
              ? { y: "-50%", color: focused || searching ? "var(--foreground)" : "var(--muted)" }
              : {
                  y: "-50%",
                  scale: focused ? 1.06 : 1,
                  color: focused || searching ? "var(--foreground)" : "var(--muted)",
                }
          }
          transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: "easeOut" }}
        >
          <SearchIcon className="h-4 w-4" />
        </motion.span>
        <input
          ref={inputRef}
          id={`${basePath}-search`}
          type="search"
          value={query}
          onChange={(event) => updateQuery(event.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && query) {
              event.preventDefault();
              clearQuery();
            }
          }}
          placeholder="Search"
          autoComplete="off"
          className="writing-search w-full border-0 bg-transparent py-2.5 pr-8 pl-7 text-[15px] tracking-[-0.015em] text-foreground outline-none placeholder:text-muted"
        />
        <AnimatePresence initial={false}>
          {searching ? (
            <motion.button
              type="button"
              aria-label="Clear search"
              onClick={clearQuery}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.86, y: "-50%" }}
              animate={{ opacity: 1, scale: 1, y: "-50%" }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.86, y: "-50%" }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.16, ease: "easeOut" }}
              className="absolute top-1/2 right-0 inline-flex h-6 w-6 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-secondary hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.6}
                stroke="currentColor"
                aria-hidden="true"
                className="h-3.5 w-3.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </motion.button>
          ) : null}
        </AnimatePresence>
        <span className="absolute inset-x-0 bottom-0 h-px bg-writing-rule" />
        <motion.span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-px w-full origin-left bg-foreground"
          initial={false}
          animate={{ scaleX: focused || searching ? 1 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {recent ? (
        <section className="mt-6">
          <h2 className="pb-1 text-xs font-semibold tracking-tight text-muted">
            {recent.when}
          </h2>
          <WritingList entries={[recent]} basePath={basePath} />
        </section>
      ) : null}

      <AnimatePresence initial={false}>
        {searching ? (
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: 3 }}
            transition={resultMotion}
            className="mt-3 text-[13px] tracking-[-0.01em] text-muted"
          >
            {filtered.length === 1 ? "1 match" : `${filtered.length} matches`}
          </motion.p>
        ) : null}
      </AnimatePresence>

      <div className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${query.trim()}::${paged.page}`}
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
            transition={resultMotion}
          >
            {months ? (
              months.length === 0 ? (
                <WritingList
                  entries={[]}
                  basePath={basePath}
                  emptyLabel={searching ? "No matches." : "Nothing written yet."}
                />
              ) : (
                <div className="flex flex-col gap-9">
                  {months.map((month) => (
                    <section key={month.key}>
                      <h2 className="pb-1 text-xs font-semibold tracking-tight text-muted">
                        {month.label}
                      </h2>
                      <WritingList entries={month.entries} basePath={basePath} />
                    </section>
                  ))}
                </div>
              )
            ) : (
              <WritingList
                entries={paged.items}
                basePath={basePath}
                emptyLabel={searching ? "No matches." : "Nothing written yet."}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {paged.totalPages > 1 ? (
        <nav
          aria-label="Pagination"
          className="mt-10 flex items-center justify-between border-t border-writing-rule pt-4 text-[13px] tracking-[-0.015em]"
        >
          <button
            type="button"
            onClick={() => updatePage(paged.page - 1)}
            disabled={paged.page <= 1}
            className="text-foreground underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-foreground/40 disabled:pointer-events-none disabled:text-muted disabled:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
          >
            Previous
          </button>
          <span className="text-muted tabular-nums">
            {paged.page} / {paged.totalPages}
          </span>
          <button
            type="button"
            onClick={() => updatePage(paged.page + 1)}
            disabled={paged.page >= paged.totalPages}
            className="text-foreground underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-200 hover:decoration-foreground/40 disabled:pointer-events-none disabled:text-muted disabled:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
          >
            Next
          </button>
        </nav>
      ) : null}
    </div>
  );
}

export function WritingArchiveFallback() {
  return (
    <div aria-hidden="true">
      <div className="h-10 border-b border-writing-rule" />
      <div className="mt-6 h-24" />
    </div>
  );
}
