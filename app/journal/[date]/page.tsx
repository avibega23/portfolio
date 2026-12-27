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
} from "@/lib/writing";

export function generateStaticParams() {
  return getJournalEntries().map((entry) => ({ date: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ date: string }>;
}): Promise<Metadata> {
  const { date } = await params;
  const entry = getJournalEntry(date);
  if (!entry) return { title: "Journal · Avinoor Singh" };

  return {
    title: `${entry.title} · Avinoor Singh`,
    description: entry.description ?? entry.title,
  };
}

export default async function JournalEntryPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;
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
            backLabel="Journal"
            newer={newer}
            older={older}
          />
        </Reveal>
      </Container>
    </PageTransition>
  );
}
