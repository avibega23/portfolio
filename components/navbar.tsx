import Link from "next/link";
import { ThemeSwitch } from "@/components/theme/theme-switch";

const routes = {
  home: "/",
  work: "/work",
  projects: "/projects",
  blog: "/blog",
  journal: "/journal",
  resume: "/resume",
};

const Navbar = () => {
  return (
    <nav className="w-full bg-background dark:border-zinc-800 max-w-2xl mx-auto px-4">
      <div className="mx-auto flex h-16 w-full max-w-2xl items-center justify-between ">
        <nav className="flex items-center gap-4">
          {Object.entries(routes).map(([name, href]) => (
            <Link
              key={href}
              href={href}
              className="text-sm text-muted font-semibold"
            >
              {name[0].toUpperCase() + name.slice(1)}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <ThemeSwitch />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
