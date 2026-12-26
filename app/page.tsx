import { Suspense, ViewTransition } from "react";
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
import { Reveal } from "@/components/reveal";

async function HomeHeader() {
  const profiles = await getSocialProfiles();
  return <Header profiles={profiles} />;
}

export default function Home() {
  return (
    <ViewTransition
      enter={{ "projects-collapse": "projects-enter", default: "none" }}
      exit={{ "projects-expand": "projects-exit", default: "none" }}
      default="none"
    >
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
