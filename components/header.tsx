"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ResumeIcon } from "@/components/icons/brand-icons";
import { HireMeButton } from "@/components/hire-me-button";
import { SocialLinks } from "@/components/social-links";
import { Magnetic } from "@/components/ui/magnetic";
import { currentFocus } from "@/lib/focus";
import type { SocialProfiles } from "@/lib/social-profiles";

const roles = ["an engineer", "a developer", "a polymath", "a tech nerd"];

const buttonMotion = {
  scale: 1.02,
  filter: "blur(0.3px)",
  transition: { duration: 0.2 },
};

function downloadResume() {
  const link = document.createElement("a");
  link.href = "/resume.pdf";
  link.download = "resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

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
      className="inline-flex items-center gap-1 leading-none text-muted"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span>I am</span>
      <span className="relative inline-flex h-[1.25em] min-w-[8.5rem] items-center overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={role}
            className="absolute inset-y-0 left-0 flex items-center font-semibold text-muted dark:text-muted"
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
    <header className="w-full py-12">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="avatar-frame group relative h-16 w-16 shrink-0">
            <div className="avatar-ring absolute inset-0 rounded-2xl" />
            <div className="absolute inset-0.75 overflow-hidden rounded-[13px] bg-secondary">
              <Image
                src="/avatar.jpg"
                alt="Avinoor Singh"
                width={200}
                height={200}
                draggable={false}
                className="h-full w-full origin-center scale-[1.22] select-none object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.32] motion-reduce:transition-none motion-reduce:group-hover:scale-[1.22]"
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Avinoor Singh
            </h1>
            <p className="mt-1 text-base">
              <RoleRotator />
            </p>
          </div>
        </div>
        <div className="flex max-w-xl flex-col gap-1.5">
          <p className="text-sm leading-relaxed text-muted">
            Love to build and learn stuff related to computers, physics, and
            maths.
          </p>
          <p className="text-sm leading-relaxed">
            <span className="text-muted">{currentFocus.lead} </span>
            <span className="font-semibold tracking-[-0.01em] text-foreground">
              {currentFocus.target}
            </span>
          </p>
        </div>

        <div className=" flex flex-wrap items-center gap-2">
          <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
            <motion.button
              type="button"
              onClick={downloadResume}
              whileHover={reduceMotion ? undefined : buttonMotion}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-primary-black px-3 py-2 text-xs font-medium text-primary-white transition-colors dark:bg-primary-white dark:text-primary-black"
            >
              <ResumeIcon className="block h-3.5 w-3.5 shrink-0" />
              <span className="inline-flex items-center leading-none">
                Resume
              </span>
            </motion.button>
          </Magnetic>
          <Magnetic springOptions={{ bounce: 0 }} intensity={0.3}>
            <HireMeButton />
          </Magnetic>
        </div>

        <SocialLinks profiles={profiles} />
      </div>
    </header>
  );
};

export default Header;
