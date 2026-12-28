import { WritingSection } from "@/components/landing/writing-section";
import { getBlogPosts } from "@/lib/writing";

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
