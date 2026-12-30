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
  fadeOut = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  when?: "mount" | "view";
  // Turn off for wrappers around a whole page. The 15% viewport threshold
  // would hide long content while its last part is still on screen.
  fadeOut?: boolean;
}) {
  const reduceMotion = usePrefersReducedMotion();
  const playEnter = usePlayEnter();
  const instant = Boolean(reduceMotion);
  const [skipEnter] = useState(() => instant || !playEnter);
  const [visible, setVisible] = useState(skipEnter || when === "mount");
  const [settled, setSettled] = useState(skipEnter);
  const trackViewport = fadeOut || when === "view";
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
      viewport={trackViewport ? { amount: 0.15 } : undefined}
      onViewportEnter={
        trackViewport
          ? () => {
              setSettled(false);
              setVisible(true);
            }
          : undefined
      }
      onViewportLeave={
        fadeOut
          ? () => {
              if (instant) return;
              setSettled(false);
              setVisible(false);
            }
          : undefined
      }
      onAnimationComplete={() => setSettled(true)}
      style={settled ? { filter: "none", transform: "none" } : undefined}
    >
      {children}
    </motion.div>
  );
}
