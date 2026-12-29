# Writing

Blogs and journal entries are Markdown files in this folder. Add a file, and the site picks it up.

The landing page shows Journaling and Blogs only after at least one entry exists. The /blog and /journal pages stay available either way.

## Journal, once a day

1. Create `content/journal/YYYY-MM-DD.md`. The filename is the date.
2. Start the file like this:

```md
---
title: The slow morning
date: "2026-12-27"
description: A short line for the shared preview.
---

What happened, what I noticed, what I will carry into tomorrow.
```

3. Keep `date` in quotes and identical to the filename.
4. `image` is optional for a journal. If you omit it, the page and the shared preview both use a generated card with a day grid, the date, and the description. The title stays on the page, not repeated in that card. If you want a photo instead, put the file in `public/writing/journal/` and point at it with `/writing/journal/...`. `description` is optional. If `description` is missing, the generated card uses the opening of the entry.
5. One file is one day. The journal page shows the current streak, the longest streak, and the written days across the year.
6. Current streak counts consecutive days through today. If today is still empty, yesterday can keep the streak open. If yesterday is also empty, the current streak is 0. Max streak is the longest consecutive run.

## Blog, about once a week

1. Create `content/blog/a-short-slug.md`. Use lowercase words and hyphens.
2. Start the file like this:

```md
---
title: Quiet interfaces
date: "2026-12-20"
description: A short line for the browser tab.
image: /writing/blog/quiet-interfaces.webp
---

The post starts here.
```

3. `description` is optional. `image` is required. Blog images live in `public/writing/blog/`. The page shows that image under the title. The shared link preview is generated from the title, description, and date, and it updates when those change. If `description` is missing, the preview uses the opening of the post.

## While writing

```bash
bun dev
```

Open [http://localhost:3000/journal](http://localhost:3000/journal) or [http://localhost:3000/blog](http://localhost:3000/blog). If a new file does not appear, refresh the page.

Markdown you can use: headings, emphasis, lists, links, images, quotes, code, tables, footnotes, and the other common Markdown extras.

```md
# A heading

A paragraph with a [link](https://example.com), **bold**, and *italic*.

- A list item
- [x] A finished task

> A short quote

| Syntax | Description |
| ------ | ----------- |
| Header | Title |

![A caption](/writing/journal/2026-12-27.webp)
```

## Publishing

Commit the Markdown file and any new image, then push. The live site updates on the next deploy.
