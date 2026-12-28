import { WritingSection } from "@/components/landing/writing-section";
import { getJournalEntries } from "@/lib/writing";

export function Journaling() {
  const entries = getJournalEntries();
  if (entries.length === 0) return null;

  return (
    <WritingSection
      label="JOURNALING"
      href="/journal"
      entries={entries}
      basePath="/journal"
    />
  );
}
