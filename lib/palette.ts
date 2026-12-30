import { readFileSync } from "node:fs";
import path from "node:path";

// Share images are rendered on the server and cannot use CSS variables,
// so their colors are read from the palette in app/globals.css.
const shareTokens = {
  background: "background",
  surface: "secondary",
  border: "writing-empty",
  mark: "writing-rule",
  strong: "primary-white",
  text: "foreground",
  muted: "muted",
  faint: "share-faint",
} as const;

export type SharePalette = Record<keyof typeof shareTokens, string>;

function readTokens(css: string, selector: string) {
  const start = css.indexOf(`${selector} {`);
  if (start === -1) throw new Error(`Missing ${selector} in app/globals.css`);

  const block = css.slice(start, css.indexOf("}", start));
  const tokens = new Map<string, string>();
  for (const [, name, value] of block.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
    tokens.set(name, value.trim());
  }
  return tokens;
}

export function readSharePalette(): SharePalette {
  const css = readFileSync(
    path.join(process.cwd(), "app", "globals.css"),
    "utf8",
  ).replace(/\/\*[\s\S]*?\*\//g, "");
  const tokens = new Map([
    ...readTokens(css, ":root"),
    ...readTokens(css, ".dark"),
  ]);

  function resolve(name: string): string {
    const value = tokens.get(name);
    if (!value) throw new Error(`Missing --${name} in app/globals.css`);

    const alias = value.match(/^var\(--([\w-]+)\)$/);
    return alias ? resolve(alias[1]) : value;
  }

  return Object.fromEntries(
    Object.entries(shareTokens).map(([key, name]) => [key, resolve(name)]),
  ) as SharePalette;
}
