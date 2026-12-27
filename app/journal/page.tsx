import { Suspense } from "react";
import type { Metadata } from "next";
import Container from "@/components/container";
import { JournalYear } from "@/components/journal-year";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { WritingArchive, WritingArchiveFallback } from "@/components/writing-archive";
import {
  getJournalEntries,
  readWritingPage,
  readWritingQuery,
  toWritingListItems,
} from "@/lib/writing";

export const metadata: Metadata = {
  title: "Journal · Avinoor Singh",
};

async function JournalArchive({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}) {
  const params = await searchParams;

  return (
    <WritingArchive
      items={toWritingListItems(getJournalEntries())}
      basePath="/journal"
      initialQuery={readWritingQuery(params.q)}
      initialPage={readWritingPage(params.page)}
      groupMonths
      searchLabel="Search journal"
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
              <JournalYear entries={entries} />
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
