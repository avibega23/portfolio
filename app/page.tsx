import type { Metadata } from "next";
import { Suspense, ViewTransition } from "react";
import Container from "@/components/common/container";
import { Reveal } from "@/components/common/reveal";
import { Blogs } from "@/components/landing/blogs";
import Experience, { ExperienceFallback } from "@/components/landing/experience";
import {
  GitHubContributions,
  GitHubContributionsFallback,
} from "@/components/landing/github-contributions";
import Header from "@/components/landing/header";
import { HomeHeader } from "@/components/landing/home-header";
import { Journaling } from "@/components/landing/journaling";
import {
  LeetCodeContributions,
  LeetCodeContributionsFallback,
} from "@/components/landing/leetcode-contributions";
import { Projects } from "@/components/landing/projects";
import { generateMetadata as getMetadata } from "@/config/Meta";
import { routeRiseEnter, routeRiseExit } from "@/lib/route-transition";
import { getBlogPosts, getJournalEntries } from "@/lib/writing";

export const metadata: Metadata = getMetadata("/");

export default function Home() {
  return (
    <ViewTransition enter={routeRiseEnter} exit={routeRiseExit} default="none">
      <Container className="flex flex-col gap-16 pb-16">
        <Reveal when="mount" blur y={8} delay={0.05}>
          <Suspense fallback={<Header profiles={null} />}>
            <HomeHeader />
          </Suspense>
        </Reveal>
        <Reveal when="mount" y={10} delay={0.12}>
          <Suspense fallback={<ExperienceFallback />}>
            <Experience />
          </Suspense>
        </Reveal>
        <Reveal when="mount" y={10} delay={0.18}>
          <Projects />
        </Reveal>
        {getJournalEntries().length > 0 ? (
          <Reveal y={10}>
            <Journaling />
          </Reveal>
        ) : null}
        {getBlogPosts().length > 0 ? (
          <Reveal y={10}>
            <Blogs />
          </Reveal>
        ) : null}
        <Reveal y={10}>
          <Suspense fallback={<GitHubContributionsFallback />}>
            <GitHubContributions />
          </Suspense>
        </Reveal>
        <Reveal y={10}>
          <Suspense fallback={<LeetCodeContributionsFallback />}>
            <LeetCodeContributions />
          </Suspense>
        </Reveal>
      </Container>
    </ViewTransition>
  );
}
