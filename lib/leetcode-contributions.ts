import { cacheLife } from "next/cache";
import { leetcodeConfig } from "@/config/LeetCode";

export const LEETCODE_USERNAME = leetcodeConfig.username;

export async function getLeetCodeSubmissionCalendar(
  username: string,
  year: number,
): Promise<Record<string, number> | null> {
  "use cache";
  cacheLife("hours");

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      signal: AbortSignal.timeout(8000),
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
      },
      body: JSON.stringify({
        query: `query($username: String!, $year: Int) {
          matchedUser(username: $username) {
            userCalendar(year: $year) {
              submissionCalendar
            }
          }
        }`,
        variables: { username, year },
      }),
    });

    if (!response.ok) return null;

    const payload = (await response.json()) as {
      data?: {
        matchedUser?: {
          userCalendar?: { submissionCalendar?: string | null } | null;
        } | null;
      };
    };

    const raw = payload.data?.matchedUser?.userCalendar?.submissionCalendar;
    if (!raw) return null;
    return JSON.parse(raw) as Record<string, number>;
  } catch {
    return null;
  }
}
