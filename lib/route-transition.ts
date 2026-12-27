export const projectsExpand = ["projects-expand"];
export const blogExpand = ["blog-expand"];
export const journalExpand = ["journal-expand"];
export const homeCollapse = [
  "projects-collapse",
  "blog-collapse",
  "journal-collapse",
];

export const routeRiseEnter = {
  "projects-expand": "projects-enter",
  "projects-collapse": "projects-enter",
  "blog-expand": "projects-enter",
  "blog-collapse": "projects-enter",
  "journal-expand": "projects-enter",
  "journal-collapse": "projects-enter",
  default: "page-fade-in",
} as const;

export const routeRiseExit = {
  "projects-expand": "projects-exit",
  "projects-collapse": "projects-exit",
  "blog-expand": "projects-exit",
  "blog-collapse": "projects-exit",
  "journal-expand": "projects-exit",
  "journal-collapse": "projects-exit",
  default: "page-fade-out",
} as const;

export function expandTransition(basePath: "/blog" | "/journal") {
  return basePath === "/blog" ? blogExpand : journalExpand;
}

export function collapseTransition(basePath: "/blog" | "/journal") {
  return basePath === "/blog" ? ["blog-collapse"] : ["journal-collapse"];
}
