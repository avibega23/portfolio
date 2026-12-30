import { cacheLife } from "next/cache";
import { buildContributionWeeks } from "@/lib/contribution-weeks";
import { getGitHubContributions } from "@/lib/github-contributions";
import type { SocialActivity, SocialId, SocialPost, SocialProfile, SocialProfiles } from "@/types/social";

export type { SocialId, SocialProfile, SocialProfiles };

const TWITTER_BEARER =
  "AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA";

function formatCount(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

async function readJson<T>(input: string, init?: RequestInit): Promise<T | null> {
  try {
    const response = await fetch(input, {
      ...init,
      signal: AbortSignal.timeout(8000),
      headers: {
        Accept: "application/json",
        "User-Agent": "Mozilla/5.0",
        ...init?.headers,
      },
    });

    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch {
    return null;
  }
}

async function getTwitterProfile(): Promise<SocialProfile> {
  const fallback: SocialProfile = {
    id: "twitter",
    network: "Twitter",
    name: "AVI",
    handle: "@avibega23",
    href: "https://x.com/avibega23",
    avatar: "https://unavatar.io/x/avibega23",
    bio: null,
    stats: [],
  };

  const guest = await readJson<{ guest_token?: string }>(
    "https://api.twitter.com/1.1/guest/activate.json",
    {
      method: "POST",
      headers: { Authorization: `Bearer ${TWITTER_BEARER}` },
    },
  );

  if (!guest?.guest_token) return fallback;

  const variables = encodeURIComponent(
    JSON.stringify({
      screen_name: "avibega23",
      withSafetyModeUserFields: true,
    }),
  );
  const features = encodeURIComponent(
    JSON.stringify({
      hidden_profile_likes_enabled: true,
      responsive_web_graphql_exclude_directive_enabled: true,
      verified_phone_label_enabled: false,
      subscriptions_verification_info_is_identity_verified_enabled: true,
      subscriptions_verification_info_verified_since_enabled: true,
      highlights_tweets_tab_ui_enabled: true,
      responsive_web_twitter_article_notes_tab_enabled: false,
      creator_subscriptions_tweet_preview_api_enabled: true,
      responsive_web_graphql_skip_user_profile_image_extensions_enabled: false,
      responsive_web_graphql_timeline_navigation_enabled: true,
    }),
  );

  const payload = await readJson<{
    data?: {
      user?: {
        result?: {
          avatar?: { image_url?: string };
          core?: { name?: string; screen_name?: string };
          legacy?: {
            description?: string;
            followers_count?: number;
            friends_count?: number;
          };
          profile_bio?: { description?: string };
        };
      };
    };
  }>(
    `https://twitter.com/i/api/graphql/-oaLodhGbbnzJBACb1kk2Q/UserByScreenName?variables=${variables}&features=${features}`,
    {
      headers: {
        Authorization: `Bearer ${TWITTER_BEARER}`,
        "x-guest-token": guest.guest_token,
        "x-twitter-active-user": "yes",
        "x-twitter-client-language": "en",
      },
    },
  );

  const user = payload?.data?.user?.result;
  if (!user) return fallback;

  const avatar = user.avatar?.image_url?.replace("_normal.", "_400x400.") ?? fallback.avatar;
  const followers = user.legacy?.followers_count;
  const following = user.legacy?.friends_count;

  return {
    ...fallback,
    name: user.core?.name || fallback.name,
    handle: user.core?.screen_name ? `@${user.core.screen_name}` : fallback.handle,
    avatar,
    bio: user.profile_bio?.description || user.legacy?.description || null,
    stats: [
      followers != null ? { label: "Followers", value: formatCount(followers) } : null,
      following != null ? { label: "Following", value: formatCount(following) } : null,
    ].filter((stat) => stat !== null),
  };
}

function decodeHtml(value: string) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code: string) =>
      String.fromCharCode(Number(code)),
    )
    .replace(/&#x([0-9a-f]+);/gi, (_, code: string) =>
      String.fromCharCode(parseInt(code, 16)),
    );
}

function readMeta(html: string, property: string) {
  const match = html.match(
    new RegExp(`property="${property}" content="([^"]+)"`),
  );
  return match?.[1] ? decodeHtml(match[1]) : null;
}

function decodeJsonString(value: string) {
  try {
    return JSON.parse(`"${value}"`) as string;
  } catch {
    return value.replace(/\\u([0-9a-fA-F]{4})/g, (_, hex: string) =>
      String.fromCharCode(parseInt(hex, 16)),
    );
  }
}

function readInstagramPosts(html: string): SocialPost[] {
  const start = html.indexOf('"polaris_ordered_timeline_connection"');
  if (start === -1) return [];

  const posts: SocialPost[] = [];
  const nodes = html.slice(start).split('"node":{"__typename":"XIGPolaris').slice(1);
  for (const node of nodes) {
    const id = node.match(/"pk":"(\d+)"/)?.[1];
    const uri = node.match(/"display_uri":"((?:\\.|[^"\\])*)"/)?.[1];
    if (!id || !uri || posts.some((post) => post.id === id)) continue;

    const image = decodeJsonString(uri);
    // Only hosts allowed in next.config.ts can go through next/image.
    if (!/^https:\/\/[\w.-]+\.cdninstagram\.com\//.test(image)) continue;

    posts.push({ id, image, video: node.includes('"media_type":2') });
    if (posts.length === 3) break;
  }
  return posts;
}

function readInstagramWebsite(html: string) {
  const url = html.match(/"bio_links":\[\{[^\]]*?"url":"((?:\\.|[^"\\])*)"/)?.[1];
  if (!url) return null;

  try {
    const { hostname, pathname } = new URL(decodeJsonString(url));
    return `${hostname.replace(/^www\./, "")}${pathname}`.replace(/\/$/, "");
  } catch {
    return null;
  }
}

async function getInstagramProfile(): Promise<SocialProfile> {
  const fallback: SocialProfile = {
    id: "instagram",
    network: "Instagram",
    name: "Avi",
    handle: "@avibega23",
    href: "https://www.instagram.com/avibega23/",
    avatar: "/avatar.jpg",
    bio: null,
    stats: [
      { label: "Posts", value: "2" },
      { label: "Followers", value: "12" },
      { label: "Following", value: "1" },
    ],
  };

  try {
    const response = await fetch("https://www.instagram.com/avibega23/", {
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
      headers: {
        "User-Agent": "Googlebot/2.1",
        Accept: "text/html",
      },
    });

    if (!response.ok) return fallback;

    const html = await response.text();
    const title = readMeta(html, "og:title");
    const description = readMeta(html, "og:description");
    const image = readMeta(html, "og:image");
    const counts = description?.match(
      /([\d,.]+)\s+Followers,\s+([\d,.]+)\s+Following,\s+([\d,.]+)\s+Posts/i,
    );
    const biography = html.match(/"biography":"((?:\\.|[^"\\])*)"/)?.[1];

    return {
      ...fallback,
      name: title?.split(" (@")[0]?.trim() || fallback.name,
      avatar: image || fallback.avatar,
      bio: biography
        ? decodeJsonString(biography)
            .split("\n")
            .map((line) => line.replace(/\s+/g, " ").trim())
            .filter(Boolean)
            .join("\n") || null
        : null,
      website: readInstagramWebsite(html),
      posts: readInstagramPosts(html),
      stats: counts
        ? [
            { label: "Posts", value: counts[3] },
            { label: "Followers", value: counts[1] },
            { label: "Following", value: counts[2] },
          ]
        : fallback.stats,
    };
  } catch {
    return fallback;
  }
}

async function getLinkedInProfile(): Promise<SocialProfile> {
  const fallback: SocialProfile = {
    id: "linkedin",
    network: "LinkedIn",
    name: "Avinoor Singh",
    handle: "in/avibega",
    href: "https://linkedin.com/in/avibega",
    avatar: "/linkedin-avatar.jpg",
    bio: "Programmer",
    pronouns: "He/Him",
    location: "Bathinda, Punjab, India",
    stats: [{ label: "Connections", value: "500+" }],
  };

  try {
    const response = await fetch("https://www.linkedin.com/in/avibega", {
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
      headers: {
        "User-Agent": "Twitterbot/1.0",
        "Accept-Language": "en-US,en;q=0.9",
      },
    });

    if (!response.ok) return fallback;

    const html = await response.text();
    const title = html.match(/property="og:title" content="([^"]+)"/)?.[1];
    const connections = html.match(/([\d,.]+K?\+?)\s+connections/i)?.[1];

    if (!title && !connections) return fallback;

    return {
      ...fallback,
      name: title?.split("|")[0]?.split(" - ")[0]?.trim() || fallback.name,
      stats: [{ label: "Connections", value: connections || "500+" }],
    };
  } catch {
    return fallback;
  }
}

const githubPreviewWeeks = 22;

async function getGitHubActivity(): Promise<SocialActivity | null> {
  const data = await getGitHubContributions("avibega23");
  if (!data) return null;

  const cells = buildContributionWeeks(data.contributions)
    .slice(-githubPreviewWeeks)
    .flat()
    .map((day) => (day ? String(Math.min(Math.max(day.level, 0), 4)) : "-"))
    .join("");

  return { total: formatCount(data.total), cells };
}

async function getGitHubProfile(): Promise<SocialProfile> {
  const fallback: SocialProfile = {
    id: "github",
    network: "GitHub",
    name: "GitHub",
    handle: "@avibega23",
    href: "https://github.com/avibega23",
    avatar: "https://unavatar.io/github/avibega23",
    bio: null,
    stats: [],
  };

  const [user, activity] = await Promise.all([
    readJson<{
      name?: string | null;
      login?: string;
      avatar_url?: string;
      bio?: string | null;
      location?: string | null;
      followers?: number;
      following?: number;
      public_repos?: number;
    }>("https://api.github.com/users/avibega23", {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "portfolio-preview",
      },
    }),
    getGitHubActivity(),
  ]);

  if (!user) return { ...fallback, activity };

  return {
    ...fallback,
    name: user.name || user.login || fallback.name,
    handle: user.login ? `@${user.login}` : fallback.handle,
    avatar: user.avatar_url || fallback.avatar,
    bio: user.bio || null,
    location: user.location || null,
    activity,
    stats: [
      user.followers != null
        ? { label: "Followers", value: formatCount(user.followers) }
        : null,
      user.following != null
        ? { label: "Following", value: formatCount(user.following) }
        : null,
      user.public_repos != null
        ? { label: "Repos", value: formatCount(user.public_repos) }
        : null,
    ].filter((stat) => stat !== null),
  };
}

async function getLeetCodeProfile(): Promise<SocialProfile> {
  const fallback: SocialProfile = {
    id: "leetcode",
    network: "LeetCode",
    name: "LeetCode",
    handle: "avibega",
    href: "https://leetcode.com/u/avibega",
    avatar: null,
    bio: null,
    stats: [
      { label: "Solved", value: "583" },
      { label: "Easy", value: "167" },
      { label: "Medium", value: "342" },
      { label: "Hard", value: "74" },
      { label: "Rank", value: "160,775" },
      { label: "Rating", value: "1,692" },
      { label: "Top", value: "15%" },
    ],
  };

  const payload = await readJson<{
    data?: {
      matchedUser?: {
        username?: string;
        profile?: {
          realName?: string;
          userAvatar?: string;
          ranking?: number;
          aboutMe?: string;
        };
        submitStatsGlobal?: {
          acSubmissionNum?: { difficulty: string; count: number }[];
        };
      };
      userContestRanking?: {
        rating?: number;
        topPercentage?: number;
      } | null;
    };
  }>("https://leetcode.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Referer: "https://leetcode.com",
    },
    body: JSON.stringify({
      query: `query($u: String!) {
        matchedUser(username: $u) {
          username
          profile { realName userAvatar ranking aboutMe }
          submitStatsGlobal { acSubmissionNum { difficulty count } }
        }
        userContestRanking(username: $u) { rating topPercentage }
      }`,
      variables: { u: "avibega" },
    }),
  });

  const user = payload?.data?.matchedUser;
  if (!user) return fallback;

  const counts = user.submitStatsGlobal?.acSubmissionNum ?? [];
  const countFor = (difficulty: string) =>
    counts.find((item) => item.difficulty === difficulty)?.count;
  const solved = countFor("All");
  const easy = countFor("Easy");
  const medium = countFor("Medium");
  const hard = countFor("Hard");
  const rating = payload?.data?.userContestRanking?.rating;
  const top = payload?.data?.userContestRanking?.topPercentage;

  return {
    ...fallback,
    name: user.profile?.realName || user.username || fallback.name,
    handle: user.username || fallback.handle,
    avatar: user.profile?.userAvatar || null,
    bio: user.profile?.aboutMe || null,
    stats: [
      solved != null ? { label: "Solved", value: formatCount(solved) } : null,
      easy != null ? { label: "Easy", value: formatCount(easy) } : null,
      medium != null ? { label: "Medium", value: formatCount(medium) } : null,
      hard != null ? { label: "Hard", value: formatCount(hard) } : null,
      user.profile?.ranking != null
        ? { label: "Rank", value: formatCount(user.profile.ranking) }
        : null,
      rating != null
        ? { label: "Rating", value: formatCount(Math.round(rating)) }
        : null,
      top != null ? { label: "Top", value: `${Math.round(top)}%` } : null,
    ].filter((item) => item !== null),
  };
}

export async function getSocialProfiles(): Promise<SocialProfiles> {
  "use cache";
  cacheLife("hours");

  const [twitter, instagram, linkedin, github, leetcode] = await Promise.all([
    getTwitterProfile(),
    getInstagramProfile(),
    getLinkedInProfile(),
    getGitHubProfile(),
    getLeetCodeProfile(),
  ]);

  return { twitter, instagram, linkedin, github, leetcode };
}
