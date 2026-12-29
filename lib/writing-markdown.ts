import { Marked, type TokenizerAndRendererExtension, type Tokens } from "marked";
import { emojiShortcodes } from "@/lib/emoji-shortcodes";

type FootnoteState = {
  defs: Map<string, string>;
  order: string[];
};

type HeadingWithId = Tokens.Heading & { headingId?: string };

const headingIdPattern = /^(.*\S)[ \t]+\{#([A-Za-z][\w:.-]*)\}$/;

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function footnoteSlug(id: string) {
  return id.replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "note";
}

function indexOfAny(src: string, markers: string[]) {
  let found = -1;
  for (const marker of markers) {
    const index = src.indexOf(marker);
    if (index >= 0 && (found < 0 || index < found)) found = index;
  }
  return found < 0 ? undefined : found;
}

function extractFootnotes(markdown: string) {
  const lines = markdown.split("\n");
  const defs = new Map<string, string>();
  const kept: string[] = [];
  let fence: string | null = null;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    const fenceMatch = line.match(/^ {0,3}(`{3,}|~{3,})/);

    if (fenceMatch) {
      const marker = fenceMatch[1]?.[0] ?? null;
      if (!fence) fence = marker;
      else if (fence === marker) fence = null;
      kept.push(line);
      continue;
    }

    if (fence) {
      kept.push(line);
      continue;
    }

    const definition = line.match(/^\[\^([^\]]+)\]:[ \t]*(.*)$/);
    if (!definition) {
      kept.push(line);
      continue;
    }

    let text = definition[2] ?? "";
    while (index + 1 < lines.length && /^(?: {2,}|\t)/.test(lines[index + 1] ?? "")) {
      index += 1;
      text += ` ${lines[index]?.trim() ?? ""}`;
    }
    defs.set(definition[1] ?? "", text.trim());
  }

  return { body: kept.join("\n"), defs };
}

function stripHeadingId(token: HeadingWithId) {
  const match = headingIdPattern.exec(token.text);
  if (!match) return;

  const suffix = token.text.slice(match[1].length);
  token.text = match[1];
  token.headingId = match[2];

  for (let index = token.tokens.length - 1; index >= 0; index -= 1) {
    const child = token.tokens[index];
    if (!child || !("text" in child) || typeof child.text !== "string" || !child.text.endsWith(suffix)) {
      continue;
    }
    child.text = child.text.slice(0, -suffix.length);
    if (typeof child.raw === "string" && child.raw.endsWith(suffix)) {
      child.raw = child.raw.slice(0, -suffix.length);
    }
    if (!child.text) token.tokens.splice(index, 1);
    break;
  }
}

function createWritingMarked(footnotes: FootnoteState) {
  const highlight: TokenizerAndRendererExtension = {
    name: "highlight",
    level: "inline",
    start(src) {
      return indexOfAny(src, ["=="]);
    },
    tokenizer(src) {
      const match = /^==(?=\S)([\s\S]*?\S)==/.exec(src);
      if (!match) return undefined;
      return {
        type: "highlight",
        raw: match[0],
        text: match[1] ?? "",
        tokens: this.lexer.inlineTokens(match[1] ?? ""),
      };
    },
    renderer(token) {
      return `<mark>${this.parser.parseInline(token.tokens ?? [])}</mark>`;
    },
  };

  const superscript: TokenizerAndRendererExtension = {
    name: "superscript",
    level: "inline",
    start(src) {
      return indexOfAny(src, ["^"]);
    },
    tokenizer(src) {
      const match = /^\^(?!\^)([^^\n]+)\^/.exec(src);
      if (!match) return undefined;
      return {
        type: "superscript",
        raw: match[0],
        text: match[1] ?? "",
        tokens: this.lexer.inlineTokens(match[1] ?? ""),
      };
    },
    renderer(token) {
      return `<sup>${this.parser.parseInline(token.tokens ?? [])}</sup>`;
    },
  };

  const subscript: TokenizerAndRendererExtension = {
    name: "subscript",
    level: "inline",
    start(src) {
      return indexOfAny(src, ["~"]);
    },
    tokenizer(src) {
      const match = /^~(?!~)([^~\n]+)~/.exec(src);
      if (!match) return undefined;
      return {
        type: "subscript",
        raw: match[0],
        text: match[1] ?? "",
        tokens: this.lexer.inlineTokens(match[1] ?? ""),
      };
    },
    renderer(token) {
      return `<sub>${this.parser.parseInline(token.tokens ?? [])}</sub>`;
    },
  };

  const emoji: TokenizerAndRendererExtension = {
    name: "emoji",
    level: "inline",
    start(src) {
      return indexOfAny(src, [":"]);
    },
    tokenizer(src) {
      const match = /^:([A-Za-z0-9_+-]+):/.exec(src);
      const glyph = match ? emojiShortcodes[match[1] ?? ""] : undefined;
      if (!match || !glyph) return undefined;
      return { type: "emoji", raw: match[0], text: glyph };
    },
    renderer(token) {
      return String(token.text ?? "");
    },
  };

  const footnoteRef: TokenizerAndRendererExtension = {
    name: "footnoteRef",
    level: "inline",
    start(src) {
      return indexOfAny(src, ["[^"]);
    },
    tokenizer(src) {
      const match = /^\[\^([^\]]+)\]/.exec(src);
      const id = match?.[1];
      if (!match || !id || !footnotes.defs.has(id)) return undefined;
      const first = !footnotes.order.includes(id);
      if (first) footnotes.order.push(id);
      return {
        type: "footnoteRef",
        raw: match[0],
        id,
        index: footnotes.order.indexOf(id) + 1,
        first,
      };
    },
    renderer(token) {
      const slug = footnoteSlug(String(token.id ?? ""));
      const refId = token.first ? ` id="fnref-${slug}"` : "";
      return `<sup class="writing-footnote-ref"><a href="#fn-${slug}"${refId}>${token.index}</a></sup>`;
    },
  };

  const definitionList: TokenizerAndRendererExtension = {
    name: "definitionList",
    level: "block",
    start(src) {
      const match = /(?:^|\n)([^\n]+)\n:[ \t]+/.exec(src);
      if (!match || match.index === undefined) return undefined;
      return match[0].startsWith("\n") ? match.index + 1 : match.index;
    },
    tokenizer(src) {
      const lines = src.split("\n");
      if (lines.length < 2) return undefined;

      const term = lines[0] ?? "";
      const firstDef = lines[1] ?? "";
      if (!term.trim() || /^#{1,6}\s/.test(term) || !/^:[ \t]+\S/.test(firstDef)) {
        return undefined;
      }

      const items: {
        term: string;
        termTokens: Tokens.Generic["tokens"];
        definitions: { text: string; tokens: Tokens.Generic["tokens"] }[];
      }[] = [];
      let cursor = 0;
      let raw = "";

      while (cursor < lines.length) {
        const currentTerm = lines[cursor] ?? "";
        const next = lines[cursor + 1];
        if (!currentTerm.trim() || !next || !/^:[ \t]+\S/.test(next)) break;

        const definitions: { text: string; tokens: Tokens.Generic["tokens"] }[] = [];
        raw += `${currentTerm}\n`;
        cursor += 1;

        while (cursor < lines.length && /^:[ \t]+/.test(lines[cursor] ?? "")) {
          const text = (lines[cursor] ?? "").replace(/^:[ \t]+/, "");
          definitions.push({ text, tokens: this.lexer.inlineTokens(text) });
          raw += `${lines[cursor]}\n`;
          cursor += 1;
        }

        items.push({
          term: currentTerm.trim(),
          termTokens: this.lexer.inlineTokens(currentTerm.trim()),
          definitions,
        });

        if (
          (lines[cursor] ?? "") === "" &&
          Boolean(lines[cursor + 1]) &&
          /^:[ \t]+\S/.test(lines[cursor + 2] ?? "")
        ) {
          raw += "\n";
          cursor += 1;
          continue;
        }
        break;
      }

      if (items.length === 0) return undefined;
      return { type: "definitionList", raw, items };
    },
    renderer(token) {
      const items = Array.isArray(token.items) ? token.items : [];
      const body = items
        .map((item) => {
          const term = this.parser.parseInline(item.termTokens ?? []);
          const definitions = (item.definitions ?? [])
            .map((definition: { tokens?: Tokens.Generic["tokens"] }) => {
              return `<dd>${this.parser.parseInline(definition.tokens ?? [])}</dd>`;
            })
            .join("");
          return `<dt>${term}</dt>${definitions}`;
        })
        .join("");
      return `<dl>${body}</dl>\n`;
    },
  };

  return new Marked({
    async: false,
    gfm: true,
    breaks: true,
    extensions: [definitionList, highlight, superscript, subscript, emoji, footnoteRef],
    tokenizer: {
      del(src) {
        const match = /^~~(?=\S)([\s\S]*?\S)~~/.exec(src);
        if (!match) return undefined;
        return {
          type: "del",
          raw: match[0],
          text: match[1] ?? "",
          tokens: this.lexer.inlineTokens(match[1] ?? ""),
        };
      },
    },
    walkTokens(token) {
      if (token.type === "heading") stripHeadingId(token as HeadingWithId);
    },
    renderer: {
      heading(token) {
        const heading = token as HeadingWithId;
        const id = heading.headingId ? ` id="${escapeHtml(heading.headingId)}"` : "";
        return `<h${heading.depth}${id}>${this.parser.parseInline(heading.tokens)}</h${heading.depth}>\n`;
      },
      table(token) {
        const header = token.header.map((cell) => this.tablecell(cell)).join("");
        const rows = token.rows
          .map((row) => this.tablerow({ text: row.map((cell) => this.tablecell(cell)).join("") }))
          .join("");
        const body = rows ? `<tbody>${rows}</tbody>` : "";
        return `<div class="writing-table"><table><thead>${this.tablerow({ text: header })}</thead>${body}</table></div>\n`;
      },
      checkbox({ checked }) {
        return `<input class="writing-check"${checked ? ' checked=""' : ""} disabled type="checkbox"> `;
      },
    },
  });
}

function renderFootnotes(marked: Marked, footnotes: FootnoteState) {
  if (footnotes.order.length === 0) return "";

  const items = footnotes.order
    .map((id) => {
      const slug = footnoteSlug(id);
      const text = footnotes.defs.get(id) ?? "";
      const html = marked.parseInline(text, { async: false });
      return `<li id="fn-${slug}">${html} <a class="writing-footnote-back" href="#fnref-${slug}">↩</a></li>`;
    })
    .join("");

  return `<section class="writing-footnotes"><ol>${items}</ol></section>\n`;
}

export function renderWritingMarkdown(markdown: string) {
  const { body, defs } = extractFootnotes(markdown);
  const footnotes: FootnoteState = { defs, order: [] };
  const marked = createWritingMarked(footnotes);
  const html = marked.parse(body, { async: false });

  if (typeof html !== "string") {
    throw new Error("Markdown rendering returned an unexpected result.");
  }

  return `${html}${renderFootnotes(marked, footnotes)}`.replace(
    /<script[\s\S]*?>[\s\S]*?<\/script>/gi,
    "",
  );
}
