"use client";

import { motion, useReducedMotion } from "motion/react";
import { HireIcon } from "@/components/icons/brand-icons";

const buttonMotion = {
  scale: 1.02,
  filter: "blur(0.3px)",
  transition: { duration: 0.2 },
};

export function HireMeButton() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      whileHover={reduceMotion ? undefined : buttonMotion}
      className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-primary-black px-3 py-2 text-xs font-medium text-primary-white transition-colors hover:bg-primary-black/90 dark:bg-primary-white dark:text-primary-black dark:hover:bg-primary-white/90"
    >
      <HireIcon className="block h-3.5 w-3.5 shrink-0" />
      <span className="inline-flex items-center leading-none">Hire me</span>
    </motion.button>
  );
}
