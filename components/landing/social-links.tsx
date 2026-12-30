"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  GitHubIcon,
  InstagramIcon,
  LeetCodeIcon,
  LinkedInIcon,
  TwitterIcon,
} from "@/components/icons/brand-icons";
import {
  SocialPreviewCard,
  SocialPreviewSkeleton,
} from "@/components/landing/social-preview-card";
import { Tooltip } from "@/components/ui/tooltip";
import type { SocialId, SocialProfiles } from "@/lib/social-profiles";

const socials = [
  {
    id: "twitter",
    label: "Twitter",
    href: "https://x.com/avibega23",
    icon: TwitterIcon,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/avibega",
    icon: LinkedInIcon,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/avibega23",
    icon: GitHubIcon,
  },
  {
    id: "leetcode",
    label: "LeetCode",
    href: "https://leetcode.com/u/avibega",
    icon: LeetCodeIcon,
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/avibega23/",
    icon: InstagramIcon,
  },
] as const;

function PreviewStage({
  profiles,
  active,
}: {
  profiles: SocialProfiles | null;
  active: SocialId | null;
}) {
  const reduceMotion = useReducedMotion();
  const profile = active && profiles ? profiles[active] : null;

  return (
    <div className="relative w-[268px] overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        {active ? (
          <motion.div
            key={active}
            data-preview={active}
            initial={reduceMotion ? false : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { y: -14, opacity: 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.28, ease: "easeOut" }
            }
          >
            {profile ? (
              <SocialPreviewCard profile={profile} />
            ) : (
              <SocialPreviewSkeleton />
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

const cardShowDelay = 150;
const previewWidth = 268;
const previewGap = 32;

export function SocialLinks({ profiles }: { profiles: SocialProfiles | null }) {
  const [active, setActive] = useState<SocialId | null>(null);
  const [fits, setFits] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<SocialId | null>(null);
  const fitsRef = useRef(false);
  const hideTimer = useRef<number | null>(null);
  const showTimer = useRef<number | null>(null);

  const clearShowTimer = () => {
    if (showTimer.current) window.clearTimeout(showTimer.current);
    showTimer.current = null;
  };

  const reveal = (id: SocialId) => {
    activeRef.current = id;
    setActive(id);
  };

  const show = (id: SocialId, immediate = false) => {
    if (!fitsRef.current) return;
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    clearShowTimer();

    if (immediate || activeRef.current) {
      reveal(id);
      return;
    }

    showTimer.current = window.setTimeout(() => {
      if (fitsRef.current) reveal(id);
    }, cardShowDelay);
  };

  const hide = () => {
    clearShowTimer();
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      activeRef.current = null;
      setActive(null);
    }, 140);
  };

  useEffect(() => {
    return () => {
      clearShowTimer();
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, []);

  useLayoutEffect(() => {
    const update = () => {
      const row = rowRef.current;
      if (!row) return;
      const nextFits =
        row.getBoundingClientRect().left - previewGap - previewWidth >= 0;
      fitsRef.current = nextFits;
      setFits(nextFits);
      if (!nextFits) {
        clearShowTimer();
        activeRef.current = null;
        setActive(null);
      }
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div
      ref={rowRef}
      className="relative flex items-center gap-3"
      onMouseLeave={hide}
    >
      {fits ? (
        <div className="pointer-events-none absolute top-1/2 right-[calc(100%+2rem)] z-30 -translate-y-1/2">
          <PreviewStage profiles={profiles} active={active} />
        </div>
      ) : null}

      {socials.map(({ id, label, href, icon: Icon }) => (
        <Tooltip key={id} label={label} side="top">
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            onMouseEnter={() => show(id)}
            onFocus={() => show(id, true)}
            onBlur={hide}
            className="text-muted transition-colors hover:text-foreground focus-visible:text-foreground"
          >
            <Icon className="h-5 w-5" />
          </a>
        </Tooltip>
      ))}
    </div>
  );
}
