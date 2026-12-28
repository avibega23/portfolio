import { cacheLife } from "next/cache";
import { githubConfig } from "@/config/Github";
import type { ContributionDay } from "@/lib/contribution-weeks";

export const GITHUB_USERNAME = githubConfig.username;

export type { ContributionDay };

export type GitHubContributions = {
  total: number;
  contributions: ContributionDay[];
};

type ContributionsResponse = {
  total?: { lastYear?: number };
  contributions?: ContributionDay[];
};

export async function getGitHubContributions(
  username = GITHUB_USERNAME,
): Promise<GitHubContributions | null> {
  "use cache";
  cacheLife("hours");

  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
      {
        signal: AbortSignal.timeout(8000),
        headers: { Accept: "application/json" },
      },
    );

    if (!response.ok) return null;

    const payload = (await response.json()) as ContributionsResponse;
    const contributions = payload.contributions ?? [];
    if (contributions.length === 0) return null;

    return {
      total:
        payload.total?.lastYear ??
        contributions.reduce((sum, day) => sum + day.count, 0),
      contributions,
    };
  } catch {
    return null;
  }
}
