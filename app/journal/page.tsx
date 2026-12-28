import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Container from "@/components/container";
import { JournalYear, JournalYearLive } from "@/components/journal-year";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { WritingArchive, WritingArchiveFallback } from "@/components/writing-archive";
import {
  getJournalEntries,
  journalToday,
  readWritingPage,
  readWritingQuery,
  recentJournalEntry,
  toWritingListItems,
  writingShareMetadata,
} from "@/lib/writing";

export function generateMetadata(): Metadata {
  const latest = getJournalEntries()[0];

  return writingShareMetadata({
    title: "Journal · Avinoor Singh",
    description: "A daily record of the year.",
    path: "/journal",
    image: latest?.image,
    alt: latest?.title ?? "Journal",
  });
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
          <Reveal when="mount" y={10}>
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-[32px]">
              Journal
            </h1>
            <div className="mt-6">
              <Suspense fallback={<JournalYear entries={entries} />}>
                <JournalYearLive entries={entries} />
              </Suspense>
            </div>
          </Reveal>
          <div className="mt-10">
            <Suspense fallback={<WritingArchiveFallback />}>
              <JournalArchive searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </Container>
    </PageTransition>
  );
}
