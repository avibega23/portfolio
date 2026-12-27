import { ViewAllLink } from "@/components/view-all-link";
import { WritingList } from "@/components/writing-list";
import { expandTransition } from "@/lib/route-transition";
import { getBlogPosts, getJournalEntries } from "@/lib/writing";

const previewCount = 5;

function WritingSection({
  label,
  href,
  entries,
  basePath,
}: {
  label: string;
  href: "/blog" | "/journal";
  entries: ReturnType<typeof getBlogPosts>;
  basePath: "/blog" | "/journal";
}) {
  return (
    <section className="flex w-full flex-col">
      <span className="block pb-4 text-xs font-semibold tracking-tight text-muted">
        {label}
      </span>
      <WritingList entries={entries.slice(0, previewCount)} basePath={basePath} />
      <ViewAllLink href={href} transitionTypes={expandTransition(href)} />
    </section>
  );
}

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

export function Blogs() {
  const entries = getBlogPosts();
  if (entries.length === 0) return null;

  return (
    <WritingSection
      label="BLOGS"
      href="/blog"
      entries={entries}
      basePath="/blog"
    />
  );
}
