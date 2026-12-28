export type SocialId =
  | "twitter"
  | "instagram"
  | "linkedin"
  | "github"
  | "leetcode";

export type SocialProfile = {
  id: SocialId;
  network: string;
  name: string;
  handle: string;
  href: string;
  avatar: string | null;
  bio: string | null;
  pronouns?: string | null;
  location?: string | null;
  stats: { label: string; value: string }[];
};

export type SocialProfiles = Record<SocialId, SocialProfile>;
