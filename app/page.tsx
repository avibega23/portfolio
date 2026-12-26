import { Suspense } from "react";
import Container from "@/components/container";
import Header from "@/components/header";
import { getSocialProfiles } from "@/lib/social-profiles";
import Experience, { ExperienceFallback } from "@/components/experience";
import { Projects } from "@/components/projects";
import {
  GitHubContributions,
  GitHubContributionsFallback,
} from "@/components/github-contributions";
import {
  LeetCodeContributions,
  LeetCodeContributionsFallback,
} from "@/components/leetcode-contributions";
import { Bookshelf } from "@/components/bookshelf";

async function HomeHeader() {
  const profiles = await getSocialProfiles();
  return <Header profiles={profiles} />;
}

export default function Home() {
  return (
    <Container className="flex flex-col gap-16 pb-16">
      <Suspense fallback={<Header profiles={null} />}>
        <HomeHeader />
      </Suspense>
      <Suspense fallback={<ExperienceFallback />}>
        <Experience />
      </Suspense>
      <Projects />
      <Suspense fallback={<GitHubContributionsFallback />}>
        <GitHubContributions />
      </Suspense>
      <Suspense fallback={<LeetCodeContributionsFallback />}>
        <LeetCodeContributions />
      </Suspense>
      <Bookshelf />
    </Container>
  );
}
