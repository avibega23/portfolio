export type SocialId =
  | "twitter"
  | "instagram"
  | "linkedin"
  | "github"
  | "leetcode";

export type SocialPost = {
  id: string;
  image: string;
  video: boolean;
};

export type SocialActivity = {
  total: string;
  // One character per day, week by week: a level from 0 to 4, or "-" for no day.
  cells: string;
};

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
  website?: string | null;
  posts?: SocialPost[];
  activity?: SocialActivity | null;
  stats: { label: string; value: string }[];
};

export type SocialProfiles = Record<SocialId, SocialProfile>;
