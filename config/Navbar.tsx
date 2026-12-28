export type NavItem = {
  label: string;
  href: string;
};

export const navbarConfig = {
  navItems: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Blog", href: "/blog" },
    { label: "Journal", href: "/journal" },
    { label: "Resume", href: "/resume" },
  ] satisfies NavItem[],
};
