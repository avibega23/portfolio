import Header from "@/components/landing/header";
import { getSocialProfiles } from "@/lib/social-profiles";

export async function HomeHeader() {
  const profiles = await getSocialProfiles();
  return <Header profiles={profiles} />;
}
