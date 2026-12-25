import { Suspense } from "react";
import Container from "@/components/container";
import Header from "@/components/header";
import { getSocialProfiles } from "@/lib/social-profiles";
import Experience, { ExperienceFallback } from "@/components/experience";

async function HomeHeader() {
  const profiles = await getSocialProfiles();
  return <Header profiles={profiles} />;
}

export default function Home() {
  return (
    <Container>
      <Suspense fallback={<Header profiles={null} />}>
        <HomeHeader />
      </Suspense>
      <Suspense fallback={<ExperienceFallback />}>
        <Experience />
      </Suspense>
    </Container>
  );
}
