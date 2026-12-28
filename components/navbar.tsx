"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { ThemeSwitch } from "@/components/theme/theme-switch";
import {
  blogExpand,
  homeCollapse,
  journalExpand,
  projectsExpand,
} from "@/lib/route-transition";
import { cn } from "@/lib/utils";

const routes = {
  home: "/",
  projects: "/projects",
  blog: "/blog",
  journal: "/journal",
  resume: "/resume",
};

function subscribe(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  return () => window.removeEventListener("scroll", onStoreChange);
}

function getScrolled() {
  return window.scrollY > 6;
}

const Navbar = () => {
  const scrolled = useSyncExternalStore(subscribe, getScrolled, () => false);

  return (
    <nav
      className={cn(
        "sticky top-0 z-40 mx-auto w-full max-w-2xl transition-[backdrop-filter] duration-300 ease-out",
        scrolled
          ? "bg-background/55 backdrop-blur-[5px] backdrop-saturate-150"
          : "bg-background",
      )}
      style={{ viewTransitionName: "site-navbar" }}
    >
      <Reveal when="mount" y={0} className="relative z-10">
        <div className="relative z-10 px-4">
          <div className="flex h-16 w-full items-center justify-between">
            <nav className="flex items-center gap-4">
              {Object.entries(routes).map(([name, href]) => (
                <Link
                  key={href}
                  href={href}
                  prefetch={href === "/" ? true : undefined}
                  transitionTypes={
                    href === "/projects"
                      ? projectsExpand
                      : href === "/blog"
                        ? blogExpand
                        : href === "/journal"
                          ? journalExpand
                          : href === "/"
                            ? homeCollapse
                            : undefined
                  }
                  className="text-sm font-semibold text-muted"
                >
                  {name[0].toUpperCase() + name.slice(1)}
                </Link>
              ))}
            </nav>
            <div className="flex shrink-0 items-center gap-2">
              <ThemeSwitch />
            </div>
          </div>
        </div>
      </Reveal>

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-full z-0 h-5 bg-linear-to-b from-background/60 to-transparent backdrop-blur-sm transition-opacity duration-300 ease-out [mask-image:linear-gradient(to_bottom,black,transparent)]",
          scrolled ? "opacity-100" : "opacity-0",
        )}
      />
    </nav>
  );
};

export default Navbar;
