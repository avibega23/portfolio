import Image from "next/image";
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
        <Image
          src={profile.avatar}
          alt=""
          width={128}
          height={128}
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
    <article className="w-full overflow-hidden rounded-2xl border border-[#e6e9ec] bg-white text-[#191919] dark:border-white/10 dark:bg-[#1c2126] dark:text-[#f3f3f1]">
      <div className="h-7 bg-[linear-gradient(100deg,#93aeb9_0%,#c3d4dc_58%,#e7eef1_100%)] dark:bg-[linear-gradient(100deg,#2c4552_0%,#243943_60%,#1e3038_100%)]" />
      <div className="flex items-center justify-start gap-3 p-3">
        <Avatar
          profile={{ ...profile, avatar: "/linkedin-avatar.jpg" }}
          className="h-12 w-12 rounded-full bg-[#d7e2e7] ring-1 ring-black/10 dark:ring-white/15"
        />
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold leading-none tracking-[-0.02em]">
            {profile.name}
          </p>
          <p className="mt-1.5 truncate text-[12px] leading-none text-[#38434a] dark:text-[#c5cbd0]">
            Programmer
          </p>
          <p className="mt-1.5 text-[12px] font-medium leading-none text-[#0a66c2] dark:text-[#70b5f9]">
            {connections} connections
          </p>
        </div>
      </div>
    </article>
  );
}

function TwitterCard({ profile }: { profile: SocialProfile }) {
  const following = stat(profile, "Following");
  const followers = stat(profile, "Followers");

  return (
    <article className="flex w-full flex-col rounded-2xl border border-white/10 bg-black px-3 py-3 text-white">
      <div className="flex items-center gap-2.5">
        <Avatar
          profile={profile}
          className="h-10 w-10 rounded-full bg-[#2f3336]"
        />
        <div className="min-w-0">
          <p className="truncate text-[14px] font-bold leading-none">
            {profile.name}
          </p>
          <p className="mt-1 truncate text-[12px] leading-none text-[#71767b]">
            {profile.handle}
          </p>
        </div>
      </div>
      {profile.bio ? (
        <p className="mt-2.5 line-clamp-2 text-[12px] leading-snug text-[#e7e9ea]">
          {profile.bio}
        </p>
      ) : null}
      <div className="mt-2.5 flex items-center gap-3 text-[12px] leading-none">
        {following ? (
          <p>
            <span className="font-bold">{following}</span>{" "}
            <span className="text-[#71767b]">Following</span>
          </p>
        ) : null}
        {followers ? (
          <p>
            <span className="font-bold">{followers}</span>{" "}
            <span className="text-[#71767b]">Followers</span>
          </p>
        ) : null}
      </div>
    </article>
  );
}

function GitHubCard({ profile }: { profile: SocialProfile }) {
  return (
    <article className="flex w-full flex-col rounded-lg border border-[#d0d7de] bg-white px-3 py-3 text-[#1f2328] dark:border-[#3d444d] dark:bg-[#0d1117] dark:text-[#e6edf3]">
      <div className="flex items-center gap-2.5">
        <Avatar
          profile={profile}
          className="h-10 w-10 rounded-full bg-[#f6f8fa] dark:bg-[#161b22]"
        />
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold leading-none">
            {profile.name}
          </p>
          <p className="mt-1 truncate text-[12px] leading-none text-[#656d76] dark:text-[#9198a1]">
            {profile.handle.replace(/^@/, "")}
          </p>
        </div>
      </div>
      {profile.bio ? (
        <p className="mt-2.5 truncate text-[12px] leading-none text-[#1f2328] dark:text-[#e6edf3]">
          {profile.bio}
        </p>
      ) : null}
      <div className="mt-2.5 flex items-center gap-3 text-[12px] leading-none text-[#656d76] dark:text-[#9198a1]">
        {profile.stats.map((item) => (
          <p key={item.label}>
            <span className="font-semibold text-[#1f2328] dark:text-[#e6edf3]">
              {item.value}
            </span>{" "}
            {item.label.toLowerCase()}
          </p>
        ))}
      </div>
    </article>
  );
}

function InstagramCard({ profile }: { profile: SocialProfile }) {
  const posts = stat(profile, "Posts");
  const followers = stat(profile, "Followers");
  const following = stat(profile, "Following");

  return (
    <article className="w-full overflow-hidden rounded-2xl border border-[#dbdbdb] bg-white text-[#262626] dark:border-[#363636] dark:bg-black dark:text-[#f5f5f5]">
      <div className="flex items-center gap-3 px-3 pt-3">
        <span className="rounded-full bg-[linear-gradient(45deg,#f9ce34_0%,#ee2a7b_52%,#6228d7_100%)] p-[2px]">
          <Avatar
            profile={profile}
            className="h-12 w-12 rounded-full bg-[#efefef] ring-2 ring-white dark:bg-[#262626] dark:ring-black"
          />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold leading-none tracking-[-0.01em]">
            {profile.handle.replace(/^@/, "")}
          </p>
          <p className="mt-1 truncate text-[12px] leading-none text-[#8e8e8e]">
            {profile.name}
          </p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 border-y border-[#efefef] px-1 py-2.5 text-center dark:border-[#262626]">
        {[
          { label: "posts", value: posts },
          { label: "followers", value: followers },
          { label: "following", value: following },
        ].map((item) => (
          <p key={item.label} className="min-w-0 px-1">
            <span className="block truncate text-[13px] font-semibold leading-none">
              {item.value ?? "—"}
            </span>
            <span className="mt-1 block text-[11px] leading-none text-[#8e8e8e]">
              {item.label}
            </span>
          </p>
        ))}
      </div>

      {profile.bio ? (
        <p className="line-clamp-2 px-3 py-2.5 text-[12px] leading-snug text-[#262626] dark:text-[#f5f5f5]">
          {profile.bio}
        </p>
      ) : (
        <p className="px-3 py-2.5 text-[12px] leading-none text-[#8e8e8e]">
          Instagram
        </p>
      )}
    </article>
  );
}

function LeetCodeCard({ profile }: { profile: SocialProfile }) {
  const solved = Number((stat(profile, "Solved") ?? "0").replaceAll(",", ""));
  const easy = Number((stat(profile, "Easy") ?? "0").replaceAll(",", ""));
  const medium = Number((stat(profile, "Medium") ?? "0").replaceAll(",", ""));
  const hard = Number((stat(profile, "Hard") ?? "0").replaceAll(",", ""));
  const total = Math.max(solved, easy + medium + hard, 1);
  const rating = stat(profile, "Rating");
  const rank = stat(profile, "Rank");
  const top = stat(profile, "Top");

  return (
    <article className="flex w-full flex-col rounded-xl border border-white/10 bg-[#1a1a1a] px-3 py-3 text-[#eff1f6]">
      <div className="flex items-center gap-2.5">
        <Avatar
          profile={profile}
          className="h-9 w-9 rounded-full bg-[#282828]"
        />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold leading-none">
            {profile.name}
          </p>
          <p className="mt-1 truncate text-[11px] leading-none text-[#8a8a8a]">
            {profile.handle}
          </p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-[10px] leading-none text-[#8a8a8a]">Contest</p>
          <p className="mt-1 text-[13px] font-semibold leading-none text-[#ffa116]">
            {rating ?? "—"}
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex items-end justify-between gap-3">
        <p className="text-[22px] font-semibold leading-none tracking-[-0.03em] text-[#ffa116]">
          {stat(profile, "Solved") ?? "—"}
          <span className="ml-1.5 text-[11px] font-medium tracking-normal text-[#8a8a8a]">
            solved
          </span>
        </p>
        {rank ? (
          <p className="text-[11px] leading-none text-[#b3b3b3]">
            Rank {rank}
            {top ? ` · Top ${top}` : ""}
          </p>
        ) : null}
      </div>

      <div className="mt-2.5 flex h-1.5 overflow-hidden rounded-full bg-[#2c2c2c]">
        <span
          className="bg-[#00b8a3]"
          style={{ width: `${(easy / total) * 100}%` }}
        />
        <span
          className="bg-[#ffc01e]"
          style={{ width: `${(medium / total) * 100}%` }}
        />
        <span
          className="bg-[#ff375f]"
          style={{ width: `${(hard / total) * 100}%` }}
        />
      </div>

      <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] leading-none">
        <p>
          <span className="text-[#00b8a3]">Easy</span>{" "}
          <span className="font-semibold">{stat(profile, "Easy") ?? "—"}</span>
        </p>
        <p className="text-center">
          <span className="text-[#ffc01e]">Medium</span>{" "}
          <span className="font-semibold">
            {stat(profile, "Medium") ?? "—"}
          </span>
        </p>
        <p className="text-right">
          <span className="text-[#ff375f]">Hard</span>{" "}
          <span className="font-semibold">{stat(profile, "Hard") ?? "—"}</span>
        </p>
      </div>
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
