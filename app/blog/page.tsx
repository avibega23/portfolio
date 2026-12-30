import { Suspense } from "react";
import type { Metadata } from "next";
import Container from "@/components/common/container";
import { PageTransition } from "@/components/common/page-transition";
import { Reveal } from "@/components/common/reveal";
import { WritingArchive } from "@/components/writing/writing-archive";
import { WritingArchiveSkeleton } from "@/components/writing/writing-archive-skeleton";
import { writingPageMetadata } from "@/config/Meta";
import {
  getBlogPosts,
  readWritingPage,
  readWritingQuery,
  toWritingListItems,
} from "@/lib/writing";

export function generateMetadata(): Metadata {
  return writingPageMetadata("/blog", getBlogPosts()[0]);
}

async function BlogArchive({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}) {
  const params = await searchParams;

  return (
    <WritingArchive
      items={toWritingListItems(getBlogPosts())}
      basePath="/blog"
      initialQuery={readWritingQuery(params.q)}
      initialPage={readWritingPage(params.page)}
      searchLabel="Search blog"
    />
  );
}

export default function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[]; page?: string | string[] }>;
}) {
  const posts = getBlogPosts();
  const postCount = posts.length;

  return (
    <PageTransition>
      <Container className="pb-16">
        <Reveal when="mount" y={10} fadeOut={false}>
          <div className="pt-4">
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-reading-title sm:text-[32px]">
              Blog
            </h1>
            <p className="mt-2 text-[13px] tracking-[-0.01em] text-muted">
              {postCount === 1 ? "1 post" : `${postCount} posts`}
            </p>
            <div className="mt-6">
              <Suspense fallback={<WritingArchiveSkeleton entries={posts} />}>
                <BlogArchive searchParams={searchParams} />
              </Suspense>
            </div>
          </div>
        </Reveal>
      </Container>
    </PageTransition>
  );
}
