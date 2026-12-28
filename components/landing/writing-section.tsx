import { ViewAllLink } from "@/components/common/view-all-link";
import { WritingList } from "@/components/writing/writing-list";
import { expandTransition } from "@/lib/route-transition";
import { getBlogPosts } from "@/lib/writing";

const previewCount = 5;

export function WritingSection({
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
