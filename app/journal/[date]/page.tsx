import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/common/container";
import { PageTransition } from "@/components/common/page-transition";
import { Reveal } from "@/components/common/reveal";
import { WritingArticle } from "@/components/writing/writing-article";
import { writingEntryMetadata, writingPageMetadata } from "@/config/Meta";
import {
  getJournalEntries,
  getJournalEntry,
  getWritingNeighbors,
} from "@/lib/writing";

const emptyJournalDate = "__placeholder__";

export function generateStaticParams() {
  const entries = getJournalEntries();
  if (entries.length === 0) return [{ date: emptyJournalDate }];

  return entries.map((entry) => ({ date: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ date: string }>;
}): Promise<Metadata> {
  const { date } = await params;
  if (date === emptyJournalDate) return writingPageMetadata("/journal");

  const entry = getJournalEntry(date);
  if (!entry) return writingPageMetadata("/journal");

  return writingEntryMetadata("/journal", entry, `/journal/${entry.slug}`);
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
  if (date === emptyJournalDate) notFound();

  const entry = getJournalEntry(date);
  if (!entry) notFound();

  const { newer, older } = getWritingNeighbors(getJournalEntries(), entry.slug);

  return (
    <PageTransition>
      <Container className="pb-16">
        <Reveal when="mount" y={10} fadeOut={false}>
          <WritingArticle
            entry={entry}
            backHref="/journal"
            newer={newer}
            older={older}
          />
        </Reveal>
      </Container>
    </PageTransition>
  );
}
