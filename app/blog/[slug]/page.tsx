import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/common/container";
import { PageTransition } from "@/components/common/page-transition";
import { Reveal } from "@/components/common/reveal";
import { WritingArticle } from "@/components/writing/writing-article";
import { writingEntryMetadata, writingPageMetadata } from "@/config/Meta";
import {
  getBlogPost,
  getBlogPosts,
  getWritingNeighbors,
} from "@/lib/writing";

const emptyBlogSlug = "__placeholder__";

export function generateStaticParams() {
  const posts = getBlogPosts();
  if (posts.length === 0) return [{ slug: emptyBlogSlug }];

  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === emptyBlogSlug) return writingPageMetadata("/blog");

  const post = getBlogPost(slug);
  if (!post) return writingPageMetadata("/blog");

  return writingEntryMetadata("/blog", post, `/blog/${post.slug}`);
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === emptyBlogSlug) notFound();

  const post = getBlogPost(slug);
  if (!post) notFound();

  const { newer, older } = getWritingNeighbors(getBlogPosts(), post.slug);

  return (
    <PageTransition>
      <Container className="pb-16">
        <Reveal when="mount" y={10} fadeOut={false}>
          <WritingArticle
            entry={post}
            backHref="/blog"
            newer={newer}
            older={older}
          />
        </Reveal>
      </Container>
    </PageTransition>
  );
}
