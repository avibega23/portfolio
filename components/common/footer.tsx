import Link from "next/link";
import {
  GitHubIcon,
  InstagramIcon,
  LeetCodeIcon,
  LinkedInIcon,
  TwitterIcon,
} from "@/components/icons/brand-icons";
import { Reveal } from "@/components/common/reveal";
import { VisitorCount } from "@/components/common/visitor-count";
import { Tooltip } from "@/components/ui/tooltip";
import { footerConfig } from "@/config/Footer";
import {
  blogExpand,
  homeCollapse,
  journalExpand,
  projectsExpand,
} from "@/lib/route-transition";

const socialIcons = {
  twitter: TwitterIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  leetcode: LeetCodeIcon,
  instagram: InstagramIcon,
} as const;

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-2xl px-4 pt-4 pb-8">
      <Reveal y={8}>
        <div className="border-t border-foreground/10 pt-4">
          <div className="flex items-start justify-between gap-8">
            <div className="min-w-0">
              <p className="text-xs font-base tracking-tighter text-muted">
                {footerConfig.quickLinksLabel}
              </p>
              <nav
                aria-label={footerConfig.quickLinksLabel}
                className="mt-3 flex max-w-[16rem] flex-wrap gap-x-4 gap-y-2 sm:max-w-xs"
              >
                {footerConfig.quickLinks.map((link) => (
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
                {footerConfig.socialLinksLabel}
              </p>
              <div className="mt-3 flex items-center gap-3">
                {footerConfig.socialLinks.map(({ id, label, href }) => {
                  const Icon = socialIcons[id];
                  return (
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
                  );
                })}
              </div>
            </div>
          </div>
          <div className="mt-8 flex items-center justify-between gap-4">
            <p className="min-w-0 text-[13px] tracking-[-0.01em] text-muted">
              {footerConfig.copyright}
            </p>
            <VisitorCount />
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
