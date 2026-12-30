"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right-icon";
import { ResumeIcon } from "@/components/icons/brand-icons";
import { SayHiButton } from "@/components/landing/say-hi-button";
import { SocialLinks } from "@/components/landing/social-links";
import { Magnetic } from "@/components/ui/magnetic";
import { headerConfig } from "@/config/Header";
import type { SocialProfiles } from "@/lib/social-profiles";

const roles = headerConfig.roles;

const buttonMotion = {
  scale: 1.02,
  filter: "blur(0.3px)",
  transition: { duration: 0.2 },
};

const MotionLink = motion.create(Link);

function RoleRotator() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduceMotion) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [paused, reduceMotion]);

  const role = roles[index];

  return (
    <span
      className="inline-flex items-center gap-1 leading-none text-foreground"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span>I am</span>
      <span className="relative inline-flex h-[1.25em] min-w-[9.25rem] items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={role}
            className="absolute inset-y-0 left-0 flex items-center font-semibold text-foreground"
            initial={reduceMotion ? false : { y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? undefined : { y: -14, opacity: 0 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.28, ease: "easeOut" }
            }
          >
            {role}
          </motion.span>
        </AnimatePresence>
      </span>
    </span>
  );
}

const Header = ({ profiles }: { profiles: SocialProfiles | null }) => {
  const reduceMotion = useReducedMotion();

  return (
    <header className="w-full pt-6">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="avatar-frame group relative h-16 w-16 shrink-0">
            <div className="avatar-ring absolute inset-0 rounded-2xl" />
            <div className="absolute inset-0.75 overflow-hidden rounded-[13px] bg-secondary">
              <Image
                src={headerConfig.avatar}
                alt={headerConfig.name}
                width={200}
                height={200}
                draggable={false}
                className="h-full w-full origin-center scale-[1.22] select-none object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.32] motion-reduce:transition-none motion-reduce:group-hover:scale-[1.22]"
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-[29px] leading-none font-bold tracking-[-0.03em] text-primary-black dark:text-primary-white">
              {headerConfig.name}
            </h1>
            <p className="mt-1.5 text-[17px] leading-none">
              <RoleRotator />
            </p>
          </div>
        </div>
        <div className="flex max-w-xl flex-col gap-1.5">
          <p className="text-[15px] leading-relaxed text-foreground">
            {headerConfig.bio}{" "}
          </p>
          <p className="text-[15px] leading-relaxed">
            <span className="text-muted">{headerConfig.focus.lead} </span>
            <span className="font-semibold tracking-[-0.01em] text-foreground">
              {headerConfig.focus.target}
            </span>
          </p>
        </div>

        <div className=" flex flex-wrap items-center gap-2">
          <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
            <MotionLink
              href="/resume"
              whileHover={reduceMotion ? undefined : buttonMotion}
              className="group inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-transparent px-3 py-2 text-xs font-medium text-foreground outline outline-1 -outline-offset-[0.5px] outline-foreground/20 transition-colors hover:bg-secondary"
            >
              <ResumeIcon className="block h-3.5 w-3.5 shrink-0" />
              <span className="inline-flex items-center leading-none">
                Resume
                <span
                  aria-hidden="true"
                  className="hidden w-0 shrink-0 transition-[width,margin] duration-200 ease-out group-hover:ml-1 group-hover:w-3 group-focus-visible:ml-1 group-focus-visible:w-3 can-hover:inline-flex motion-reduce:transition-none"
                >
                  <ArrowUpRightIcon className="block h-3 w-3 shrink-0 -translate-x-1 translate-y-1 opacity-0 transition-[opacity,translate] duration-200 ease-out group-hover:translate-0 group-hover:opacity-100 group-focus-visible:translate-0 group-focus-visible:opacity-100 motion-reduce:translate-0 motion-reduce:transition-none" />
                </span>
              </span>
            </MotionLink>
          </Magnetic>
          <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
            <SayHiButton />
          </Magnetic>
        </div>

        <SocialLinks profiles={profiles} />
      </div>
    </header>
  );
};

export default Header;
