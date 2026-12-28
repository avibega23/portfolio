import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/container";
import { PageTransition } from "@/components/page-transition";
import { Reveal } from "@/components/reveal";
import { WritingArticle } from "@/components/writing-article";
import {
  getJournalEntries,
  getJournalEntry,
  getWritingNeighbors,
  writingShareMetadata,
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
  if (date === emptyJournalDate) {
    return writingShareMetadata({
      title: "Journal · Avinoor Singh",
      description: "A daily record of the year.",
      path: "/journal",
      alt: "Journal",
    });
  }

  const entry = getJournalEntry(date);
  if (!entry) {
    return writingShareMetadata({
      title: "Journal · Avinoor Singh",
      description: "A daily record of the year.",
      path: "/journal",
      alt: "Journal",
    });
  }

  return writingShareMetadata({
    title: `${entry.title} · Avinoor Singh`,
    description: entry.description ?? entry.title,
    path: `/journal/${entry.slug}`,
    image: entry.image,
    alt: entry.title,
  });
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
        <Reveal when="mount" y={10}>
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
