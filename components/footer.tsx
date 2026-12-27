import Link from "next/link";
import {
  GitHubIcon,
  InstagramIcon,
  LeetCodeIcon,
  LinkedInIcon,
  TwitterIcon,
} from "@/components/icons/brand-icons";
import { Reveal } from "@/components/reveal";
import { VisitorCount } from "@/components/visitor-count";
import { Tooltip } from "@/components/ui/tooltip";
import {
  blogExpand,
  homeCollapse,
  journalExpand,
  projectsExpand,
} from "@/lib/route-transition";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/journal", label: "Journal" },
  { href: "/resume", label: "Resume" },
] as const;

const socialLinks = [
  {
    label: "Twitter",
    href: "https://x.com/avibega23",
    icon: TwitterIcon,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/avibega",
    icon: LinkedInIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/avibega23",
    icon: GitHubIcon,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/avibega",
    icon: LeetCodeIcon,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/avibega23/",
    icon: InstagramIcon,
  },
] as const;

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-2xl px-4 pt-4 pb-8">
      <Reveal y={8}>
        <div className="border-t border-foreground/10 pt-4">
          <div className="flex items-start justify-between gap-8">
            <div className="min-w-0">
              <p className="text-xs font-base tracking-tighter text-muted">
                Quick links
              </p>
              <nav
                aria-label="Quick links"
                className="mt-3 flex max-w-[16rem] flex-wrap gap-x-4 gap-y-2 sm:max-w-xs"
              >
                {quickLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    transitionTypes={
                      link.href === "/projects"
                        ? projectsExpand
                        : link.href === "/blog"
                          ? blogExpand
                          : link.href === "/journal"
                            ? journalExpand
                            : link.href === "/"
                              ? homeCollapse
                              : undefined
                    }
                    className="text-[13px] tracking-[-0.015em] text-muted transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="shrink-0">
              <p className="text-xs font-base tracking-tighter text-muted">
                Social links
              </p>
              <div className="mt-3 flex items-center gap-3">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <Tooltip key={label} label={label} side="top">
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="text-muted transition-colors duration-200 hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground/40"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  </Tooltip>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="min-w-0 text-[13px] tracking-[-0.01em] text-muted">
              © 2027 Avinoor Singh. All rights reserved.
            </p>
            <VisitorCount />
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
