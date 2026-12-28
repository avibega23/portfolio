"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MoonIcon } from "@/components/icons/moon-icon";
import { SunIcon } from "@/components/icons/sun-icon";
import { useTheme } from "@/components/common/theme/theme-provider";
import { Tooltip } from "@/components/ui/tooltip";

function subscribe() {
  return () => {};
}

function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}

export function ThemeSwitch() {
  const isClient = useIsClient();
  const reduceMotion = useReducedMotion();
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  const tooltip = isDark ? "Go Light" : "Go Dark";

  if (!isClient) {
    return <div className="h-8 w-8" aria-hidden="true" />;
  }

  return (
    <Tooltip label={tooltip}>
      <button
        type="button"
        aria-label={tooltip}
        onClick={() => setTheme(isDark ? "light" : "dark")}
        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-foreground/20 bg-secondary text-muted transition-colors focus-visible:outline-2 cursor-pointer"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            className="flex items-center justify-center"
            initial={reduceMotion ? false : { opacity: 0, rotate: -90 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, rotate: 90 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : { duration: 0.22, ease: "easeOut" }
            }
          >
            {isDark ? (
              <SunIcon className="h-4 w-4" />
            ) : (
              <MoonIcon className="h-4 w-4" />
            )}
          </motion.span>
        </AnimatePresence>
      </button>
    </Tooltip>
  );
}
