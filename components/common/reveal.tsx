"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import { motion } from "motion/react";
import {
  getReducedMotion,
  getReducedMotionServer,
  shouldPlayEnter,
  subscribePlayEnter,
  subscribeReducedMotion,
} from "@/components/common/motion-scope";

const ease = [0.22, 1, 0.36, 1] as const;

function usePlayEnter() {
  return useSyncExternalStore(subscribePlayEnter, shouldPlayEnter, () => true);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionServer,
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 6,
  blur = false,
  when = "view",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  when?: "mount" | "view";
}) {
  const reduceMotion = usePrefersReducedMotion();
  const playEnter = usePlayEnter();
  const instant = Boolean(reduceMotion);
  const [skipEnter] = useState(() => instant || !playEnter);
  const [visible, setVisible] = useState(skipEnter || when === "mount");
  const [settled, setSettled] = useState(skipEnter);
  const hidden = {
    opacity: 0,
    y,
    filter: blur ? "blur(3px)" : "blur(0px)",
  };
  const shown = {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  };

  return (
    <motion.div
      className={className}
      initial={skipEnter ? false : hidden}
      animate={visible ? shown : hidden}
      transition={
        instant
          ? { duration: 0 }
          : { duration: 0.32, delay: visible ? delay : 0, ease }
      }
      viewport={{ amount: 0.15 }}
      onViewportEnter={() => {
        setSettled(false);
        setVisible(true);
      }}
      onViewportLeave={() => {
        if (instant) return;
        setSettled(false);
        setVisible(false);
      }}
      onAnimationComplete={() => setSettled(true)}
      style={settled ? { filter: "none", transform: "none" } : undefined}
    >
      {children}
    </motion.div>
  );
}
