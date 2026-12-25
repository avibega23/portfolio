import { Suspense } from "react";
import Container from "@/components/container";
import Header from "@/components/header";
import { getSocialProfiles } from "@/lib/social-profiles";

async function HomeHeader() {
  const profiles = await getSocialProfiles();
  return <Header profiles={profiles} />;
}

export default function Home() {
  return (
    <Container className="pt-8">
      <Suspense fallback={<Header profiles={null} />}>
        <HomeHeader />
      </Suspense>
    </Container>
  );
}
