import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Container from "@/components/common/container";
import { JournalYear, JournalYearLive } from "@/components/writing/journal-year";
import { PageTransition } from "@/components/common/page-transition";
import { Reveal } from "@/components/common/reveal";
import { WritingArchive } from "@/components/writing/writing-archive";
import { WritingArchiveSkeleton } from "@/components/writing/writing-archive-skeleton";
import { writingPageMetadata } from "@/config/Meta";
import {
  getJournalEntries,
  journalToday,
  readWritingPage,
  readWritingQuery,
  recentJournalEntry,
  toWritingListItems,
} from "@/lib/writing";

export function generateMetadata(): Metadata {
  return writingPageMetadata("/journal", getJournalEntries()[0]);
}

async function JournalArchive({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}) {
  const params = await searchParams;
  await io();
  const entries = getJournalEntries();
  const today = journalToday(new Date());
  const recent = recentJournalEntry(entries, today);

  return (
    <WritingArchive
      items={toWritingListItems(entries)}
      basePath="/journal"
      initialQuery={readWritingQuery(params.q)}
      initialPage={readWritingPage(params.page)}
      groupMonths
      searchLabel="Search journal"
      recent={
        recent
          ? {
              slug: recent.entry.slug,
              title: recent.entry.title,
              date: recent.entry.date,
              when: recent.when,
            }
          : null
      }
    />
  );
}

export default function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}) {
  const entries = getJournalEntries();

  return (
    <PageTransition>
      <Container className="pb-16">
        <div className="pt-4">
          <Reveal when="mount" y={10} fadeOut={false}>
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-reading-title sm:text-[32px]">
              Journal
            </h1>
            <div className="mt-6">
              <Suspense fallback={<JournalYear entries={entries} />}>
                <JournalYearLive entries={entries} />
              </Suspense>
            </div>
          </Reveal>
          <div className="mt-10">
            <Suspense fallback={<WritingArchiveSkeleton entries={entries} groupMonths />}>
              <JournalArchive searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </Container>
    </PageTransition>
  );
}
