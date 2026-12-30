import { Skeleton } from "@/components/ui/skeleton";
import { SkeletonImage } from "@/components/ui/skeleton-image";
import type { SocialProfile } from "@/lib/social-profiles";

function stat(profile: SocialProfile, label: string) {
  return profile.stats.find((item) => item.label === label)?.value;
}

function Avatar({
  profile,
  className,
}: {
  profile: SocialProfile;
  className: string;
}) {
  return (
    <span className={`relative block shrink-0 overflow-hidden ${className}`}>
      {profile.avatar ? (
        <SkeletonImage
          src={profile.avatar}
          alt=""
          fill
          sizes="64px"
          className="h-full w-full object-cover object-center"
        />
      ) : (
        <span className="flex h-full w-full items-center justify-center bg-secondary text-xs font-semibold text-muted">
          {profile.name.slice(0, 1)}
        </span>
      )}
    </span>
  );
}

function LinkedInCard({ profile }: { profile: SocialProfile }) {
  const connections = stat(profile, "Connections") ?? "500+";

  return (
    <article className="w-full overflow-hidden rounded-2xl border border-foreground/15 bg-background text-foreground">
      <div className="linkedin-banner flex h-10 items-center justify-end px-3.5">
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-4 w-4 text-linkedin-banner-ink"
        >
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
        </svg>
      </div>
      <div className="flex items-center gap-3.5 p-3.5">
        <Avatar
          profile={{ ...profile, avatar: "/linkedin-avatar.jpg" }}
          className="h-14 w-14 rounded-full bg-secondary ring-1 ring-foreground/10 ring-offset-2 ring-offset-background"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <p className="truncate text-[15px] leading-tight font-semibold tracking-[-0.02em] text-primary-black dark:text-primary-white">
            {profile.name}
          </p>
          <p className="-mt-1 truncate text-[12.5px] leading-tight text-muted">
            {profile.bio ?? "Programmer"}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-[12px] leading-none font-medium text-linkedin">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0"
            >
              <path d="M15 19.13a9.38 9.38 0 0 0 2.63.37 9.34 9.34 0 0 0 4.12-.95 4.13 4.13 0 0 0-7.53-2.5M15 19.13v-.01c0-1.11-.29-2.16-.79-3.07M15 19.13v.1A12.32 12.32 0 0 1 8.62 21c-2.33 0-4.51-.65-6.37-1.77v-.1a6.38 6.38 0 0 1 11.96-3.07M12 6.38a3.38 3.38 0 1 1-6.75 0 3.38 3.38 0 0 1 6.75 0Zm8.25 2.25a2.63 2.63 0 1 1-5.25 0 2.63 2.63 0 0 1 5.25 0Z" />
            </svg>
            {connections} connections
          </p>
        </div>
      </div>
    </article>
  );
}

function TwitterCard({ profile }: { profile: SocialProfile }) {
  const stats = ["Following", "Followers"]
    .map((label) => ({ label, value: stat(profile, label) }))
    .filter((item) => item.value);

  return (
    <article className="twitter-glow w-full overflow-hidden rounded-2xl border border-foreground/15 bg-background text-foreground">
      <div className="twitter-banner relative h-14 overflow-hidden">
        <span aria-hidden="true" className="twitter-banner-lines absolute inset-0" />
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="absolute -top-3 right-12 h-24 w-24 text-foreground/[0.06]"
        >
          <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
        </svg>
        <span className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-background/60 ring-1 ring-foreground/10 backdrop-blur-sm">
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="h-3 w-3 text-primary-black dark:text-primary-white"
          >
            <path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41Z" />
          </svg>
        </span>
      </div>

      <div className="px-3.5 pb-3.5">
        <div className="flex items-end justify-between gap-3">
          <span className="relative -mt-6 shrink-0 rounded-full bg-background p-[3px]">
            <Avatar
              profile={profile}
              className="h-14 w-14 rounded-full bg-secondary ring-1 ring-foreground/10"
            />
          </span>
          {stats.length > 0 ? (
            <div className="flex items-center divide-x divide-foreground/10 pb-0.5">
              {stats.map((item) => (
                <p key={item.label} className="px-3 text-center leading-none last:pr-0">
                  <span className="block text-[14px] font-bold tracking-[-0.02em] text-primary-black tabular-nums dark:text-primary-white">
                    {item.value}
                  </span>
                  <span className="mt-1 block text-[11px] text-muted">
                    {item.label}
                  </span>
                </p>
              ))}
            </div>
          ) : null}
        </div>

        <p className="mt-2 truncate text-[16px] leading-tight font-bold tracking-[-0.025em] text-primary-black dark:text-primary-white">
          {profile.name}
        </p>
        <p className="mt-0.5 truncate text-[12.5px] leading-tight text-muted">
          {profile.handle}
        </p>
        {profile.bio ? (
          <p className="mt-2.5 line-clamp-2 text-[13px] leading-[1.45] text-reading-body">
            {profile.bio.split(/([@#]\w+)/).map((part, index) =>
              index % 2 === 1 ? (
                <span key={index} className="text-twitter">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </p>
        ) : null}
      </div>
    </article>
  );
}

const githubIcons = {
  people:
    "M15 19.13a9.38 9.38 0 0 0 2.63.37 9.34 9.34 0 0 0 4.12-.95 4.13 4.13 0 0 0-7.53-2.5M15 19.13v-.01c0-1.11-.29-2.16-.79-3.07M15 19.13v.1A12.32 12.32 0 0 1 8.62 21c-2.33 0-4.51-.65-6.37-1.77v-.1a6.38 6.38 0 0 1 11.96-3.07M12 6.38a3.38 3.38 0 1 1-6.75 0 3.38 3.38 0 0 1 6.75 0Zm8.25 2.25a2.63 2.63 0 1 1-5.25 0 2.63 2.63 0 0 1 5.25 0Z",
  repos: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20M9 2v8l2.5-1.5L14 10V2",
  location:
    "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm4.5 0c0 7.14-7.5 11.25-7.5 11.25S4.5 17.64 4.5 10.5a7.5 7.5 0 1 1 15 0Z",
};

const githubCellTones = [
  "bg-contrib-0",
  "bg-contrib-1",
  "bg-contrib-2",
  "bg-contrib-3",
  "bg-contrib-4",
];

function GitHubGlyph({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0"
    >
      <path d={path} />
    </svg>
  );
}

function GitHubStat({ value, label }: { value: string; label: string }) {
  return (
    <span>
      <span className="font-semibold text-primary-black tabular-nums dark:text-primary-white">
        {value}
      </span>{" "}
      {label}
    </span>
  );
}

function GitHubCard({ profile }: { profile: SocialProfile }) {
  const followers = stat(profile, "Followers");
  const following = stat(profile, "Following");
  const repos = stat(profile, "Repos");
  const { activity } = profile;

  return (
    <article className="github-glow w-full overflow-hidden rounded-xl border border-foreground/15 bg-background p-3.5 text-foreground">
      <div className="flex items-center gap-3">
        <span className="relative shrink-0">
          <Avatar
            profile={profile}
            className="h-14 w-14 rounded-full bg-secondary ring-1 ring-foreground/15"
          />
          <span className="absolute -right-0.5 -bottom-0.5 rounded-full bg-background p-0.5">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="block h-[18px] w-[18px] text-primary-black dark:text-primary-white"
            >
              <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3Z" />
            </svg>
          </span>
        </span>
        <div className="min-w-0">
          <p className="truncate text-[17px] leading-tight font-semibold tracking-[-0.025em] text-primary-black dark:text-primary-white">
            {profile.name}
          </p>
          <p className="mt-0.5 truncate text-[13px] leading-tight font-light text-muted">
            {profile.handle.replace(/^@/, "")}
          </p>
        </div>
      </div>

      {profile.bio ? (
        <p className="mt-3 line-clamp-2 text-[12.5px] leading-snug text-reading-body">
          {profile.bio}
        </p>
      ) : null}

      <div className="mt-2.5 flex flex-col gap-1.5 text-[12px] leading-none text-muted empty:hidden">
        {followers || following ? (
          <p className="flex items-center gap-1.5">
            <GitHubGlyph path={githubIcons.people} />
            {followers ? <GitHubStat value={followers} label="followers" /> : null}
            {followers && following ? <span aria-hidden="true">·</span> : null}
            {following ? <GitHubStat value={following} label="following" /> : null}
          </p>
        ) : null}
        {repos || profile.location ? (
          <p className="flex min-w-0 items-center gap-3">
            {repos ? (
              <span className="flex shrink-0 items-center gap-1.5">
                <GitHubGlyph path={githubIcons.repos} />
                <GitHubStat value={repos} label="repos" />
              </span>
            ) : null}
            {profile.location ? (
              <span className="flex min-w-0 items-center gap-1">
                <GitHubGlyph path={githubIcons.location} />
                <span className="truncate leading-tight">{profile.location}</span>
              </span>
            ) : null}
          </p>
        ) : null}
      </div>

      {activity ? (
        <div className="mt-3.5 rounded-lg border border-foreground/10 bg-background p-2.5">
          <p className="mb-2 text-[11.5px] leading-none text-muted">
            <GitHubStat value={activity.total} label="contributions in the last year" />
          </p>
          <div
            aria-hidden="true"
            className="grid auto-cols-fr grid-flow-col grid-rows-7 gap-[2px]"
          >
            {Array.from(activity.cells, (cell, index) => (
              <span
                key={index}
                className={`aspect-square rounded-[1.5px] ${githubCellTones[Number(cell)] ?? ""}`}
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="mt-2 flex items-center justify-end gap-[3px] text-[10px] leading-none text-muted"
          >
            <span className="mr-auto">Last {activity.cells.length / 7} weeks</span>
            Less
            {githubCellTones.map((tone) => (
              <span key={tone} className={`h-2 w-2 rounded-[1.5px] ${tone}`} />
            ))}
            More
          </div>
        </div>
      ) : null}
    </article>
  );
}

function InstagramCard({ profile }: { profile: SocialProfile }) {
  const stats = [
    { label: "posts", value: stat(profile, "Posts") },
    { label: "followers", value: stat(profile, "Followers") },
    { label: "following", value: stat(profile, "Following") },
  ];
  const posts = profile.posts ?? [];

  return (
    <article className="instagram-glow w-full overflow-hidden rounded-2xl border border-foreground/15 bg-background text-foreground">
      <div className="p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[14px] leading-tight font-bold tracking-[-0.02em] text-primary-black dark:text-primary-white">
            {profile.handle.replace(/^@/, "")}
          </p>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="url(#instagram-mark)"
            strokeWidth={2.2}
            strokeLinecap="round"
            aria-hidden="true"
            className="h-[18px] w-[18px] shrink-0"
          >
            <defs>
              <linearGradient
                id="instagram-mark"
                gradientUnits="userSpaceOnUse"
                x1="3"
                y1="21"
                x2="21"
                y2="3"
              >
                <stop offset="0" style={{ stopColor: "var(--instagram-from)" }} />
                <stop offset="0.3" style={{ stopColor: "var(--instagram-warm)" }} />
                <stop offset="0.6" style={{ stopColor: "var(--instagram-via)" }} />
                <stop offset="1" style={{ stopColor: "var(--instagram-to)" }} />
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="18" height="18" rx="5.5" />
            <circle cx="12" cy="12" r="4" />
            <path d="M17.25 6.75h.01" />
          </svg>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span className="relative shrink-0">
            <span aria-hidden="true" className="instagram-ring instagram-ring-halo" />
            <span className="instagram-ring relative block rounded-full p-[2.5px]">
              <span className="block rounded-full bg-background p-[2.5px]">
                <Avatar
                  profile={profile}
                  className="h-14 w-14 rounded-full bg-secondary"
                />
              </span>
            </span>
          </span>
          <div className="flex min-w-0 flex-1 justify-between gap-1">
            {stats.map((item) => (
              <p key={item.label} className="min-w-0">
                <span className="block truncate text-[16px] leading-none font-semibold tracking-[-0.02em] text-primary-black tabular-nums dark:text-primary-white">
                  {item.value ?? "—"}
                </span>
                <span className="mt-1.5 block text-[11px] leading-none tracking-[-0.015em] text-muted">
                  {item.label}
                </span>
              </p>
            ))}
          </div>
        </div>

        <div className="mt-3 text-[12.5px] leading-snug">
          <p className="truncate font-semibold text-primary-black dark:text-primary-white">
            {profile.name}
          </p>
          {profile.bio ? (
            <p className="mt-0.5 line-clamp-3 whitespace-pre-line text-reading-body">
              {profile.bio.split(/(@[\w.]*\w)/).map((part, index) =>
                index % 2 === 1 ? (
                  <span key={index} className="font-medium text-instagram-link">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </p>
          ) : null}
          {profile.website ? (
            <p className="mt-1 flex items-center gap-1 font-semibold text-instagram-link">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              <span className="truncate">{profile.website}</span>
            </p>
          ) : null}
        </div>
      </div>

      {posts.length > 0 ? (
        <>
          <div
            aria-hidden="true"
            className="grid grid-cols-2 border-t border-foreground/10 text-muted"
          >
            <span className="flex justify-center border-b border-foreground py-2 text-primary-black dark:text-primary-white">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className="h-3.5 w-3.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="1.5" />
                <path d="M9 3v18M15 3v18M3 9h18M3 15h18" />
              </svg>
            </span>
            <span className="flex justify-center border-b border-foreground/10 py-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M3 8.5h18M8.5 3l3 5.5M14 3l3 5.5M10 12v5.5l4.5-2.75Z" />
              </svg>
            </span>
          </div>
          <div
            className={`grid gap-0.5 ${posts.length === 2 ? "grid-cols-2" : "grid-cols-3"}`}
          >
            {posts.map((post) => (
              <span
                key={post.id}
                className={`relative block overflow-hidden bg-secondary ${
                  posts.length === 2 ? "aspect-[4/3]" : "aspect-[4/5]"
                }`}
              >
                <SkeletonImage
                  src={post.image}
                  alt=""
                  fill
                  sizes="134px"
                  loading="eager"
                  className="object-cover"
                />
                {post.video ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 h-3.5 w-3.5 text-instagram-media drop-shadow-sm"
                  >
                    <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" />
                  </svg>
                ) : null}
              </span>
            ))}
          </div>
        </>
      ) : null}
    </article>
  );
}

function count(value: string | undefined) {
  return Number((value ?? "0").replaceAll(",", "")) || 0;
}

const leetcodeLevels = [
  { label: "Easy", tone: "text-leetcode-easy" },
  { label: "Medium", tone: "text-leetcode-medium" },
  { label: "Hard", tone: "text-leetcode-hard" },
];

function LeetCodeCard({ profile }: { profile: SocialProfile }) {
  const levels = leetcodeLevels.map((level) => {
    const value = stat(profile, level.label);
    return { ...level, value, count: count(value) };
  });
  const total = levels.reduce((sum, level) => sum + level.count, 0);
  const rating = stat(profile, "Rating");
  const rank = stat(profile, "Rank");
  const top = stat(profile, "Top");

  // The ring is an open arc covering 75% of the circle.
  const arc = 75;
  const gap = levels.filter((level) => level.count > 0).length > 1 ? 3.5 : 0;
  const usable =
    arc - gap * Math.max(levels.filter((level) => level.count > 0).length - 1, 0);
  const segments = levels
    .filter((level) => level.count > 0)
    .map((level, index, shown) => {
      const before = shown
        .slice(0, index)
        .reduce((sum, item) => sum + (item.count / total) * usable + gap, 0);
      return { ...level, start: before, length: (level.count / total) * usable };
    });

  const footer = [
    { label: "Contest", value: rating, accent: true },
    { label: "Top", value: top, accent: false },
    { label: "Rank", value: rank, accent: false },
  ].filter((item) => item.value);

  return (
    <article className="leetcode-glow w-full overflow-hidden rounded-2xl border border-foreground/15 bg-background text-foreground">
      <div className="p-3.5">
        <div className="flex items-center gap-2.5">
          <Avatar
            profile={profile}
            className="h-10 w-10 rounded-xl bg-secondary ring-1 ring-foreground/10"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] leading-tight font-semibold tracking-[-0.02em] text-primary-black dark:text-primary-white">
              {profile.name}
            </p>
            <p className="mt-0.5 truncate text-[12px] leading-tight text-muted">
              {profile.handle}
            </p>
          </div>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            strokeWidth={2.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="h-5 w-5 shrink-0 self-start"
          >
            <path d="m10 6.5 5-4.5" className="stroke-leetcode-accent" />
            <path
              d="M17 8.5 15.5 7a3.5 3.5 0 0 0-5 0l-4.5 4.5a3.5 3.5 0 0 0 0 5l4 4a3.5 3.5 0 0 0 5 0l2-2"
              className="stroke-leetcode-accent"
            />
            <path d="M11.5 14h9" className="stroke-foreground/70" />
          </svg>
        </div>

        <div className="mt-3.5 flex items-center gap-3.5">
          <div className="relative h-[92px] w-[92px] shrink-0">
            <svg
              viewBox="0 0 92 92"
              fill="none"
              strokeWidth={5}
              strokeLinecap="round"
              aria-hidden="true"
              className="h-full w-full rotate-[135deg]"
            >
              <circle
                cx="46"
                cy="46"
                r="42"
                pathLength={100}
                strokeDasharray={`${arc} 100`}
                className="stroke-foreground/10"
              />
              {segments.map((segment) => (
                <circle
                  key={segment.label}
                  cx="46"
                  cy="46"
                  r="42"
                  pathLength={100}
                  stroke="currentColor"
                  strokeDasharray={`${segment.length} 100`}
                  strokeDashoffset={-segment.start}
                  className={segment.tone}
                />
              ))}
            </svg>
            <p className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[22px] leading-none font-semibold tracking-[-0.03em] text-primary-black tabular-nums dark:text-primary-white">
                {stat(profile, "Solved") ?? "—"}
              </span>
              <span className="mt-1 text-[11px] leading-none text-muted">
                solved
              </span>
            </p>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            {levels.map((level) => (
              <p
                key={level.label}
                className="flex items-center justify-between rounded-lg bg-foreground/5 px-2.5 py-1.5 text-[12px] leading-none"
              >
                <span className={`font-medium ${level.tone}`}>{level.label}</span>
                <span className="font-semibold text-primary-black tabular-nums dark:text-primary-white">
                  {level.value ?? "—"}
                </span>
              </p>
            ))}
          </div>
        </div>
      </div>

      {footer.length > 0 ? (
        <div className="flex divide-x divide-foreground/10 border-t border-foreground/10">
          {footer.map((item) => (
            <p key={item.label} className="flex-auto px-2 py-2.5 text-center leading-none">
              <span
                className={`block text-[13px] font-semibold tabular-nums ${
                  item.accent
                    ? "text-leetcode-accent"
                    : "text-primary-black dark:text-primary-white"
                }`}
              >
                {item.value}
              </span>
              <span className="mt-1 block text-[11px] text-muted">{item.label}</span>
            </p>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export function SocialPreviewCard({ profile }: { profile: SocialProfile }) {
  if (profile.id === "linkedin") return <LinkedInCard profile={profile} />;
  if (profile.id === "twitter") return <TwitterCard profile={profile} />;
  if (profile.id === "instagram") return <InstagramCard profile={profile} />;
  if (profile.id === "github") return <GitHubCard profile={profile} />;
  return <LeetCodeCard profile={profile} />;
}

export function SocialPreviewSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading profile"
      className="w-full overflow-hidden rounded-2xl border border-foreground/15 bg-background"
    >
      <div className="skeleton h-12" />
      <div className="px-3.5 pb-4">
        <div className="flex items-end justify-between">
          <span className="relative -mt-6 rounded-full bg-background p-[3px]">
            <Skeleton className="block h-13 w-13" rounded="rounded-full" />
          </span>
          <div className="flex gap-3 pb-1.5">
            {[0, 1].map((index) => (
              <div key={index} className="flex flex-col items-center gap-1.5">
                <Skeleton className="h-3 w-8" rounded="rounded-sm" />
                <Skeleton className="h-2 w-12" rounded="rounded-sm" />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex flex-col gap-2">
          <Skeleton className="h-3.5 w-28" rounded="rounded-sm" />
          <Skeleton className="h-2.5 w-20" rounded="rounded-sm" />
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <Skeleton className="h-2.5 w-full" rounded="rounded-sm" />
          <Skeleton className="h-2.5 w-2/3" rounded="rounded-sm" />
        </div>
      </div>
    </div>
  );
}
