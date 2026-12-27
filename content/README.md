# Writing

Blogs and journal entries are Markdown files in this folder. Add a file, and the site picks it up.

The files already here are samples. Delete them when you start writing your own.

## Journal, once a day

1. Create `content/journal/YYYY-MM-DD.md`. The filename is the date.
2. Start the file like this:

```md
---
title: The slow morning
date: "2026-12-27"
image: /writing/journal/2026-12-27.webp
---

What happened, what I noticed, what I will carry into tomorrow.
```

3. Keep `date` in quotes and identical to the filename.
4. `image` is optional. Put the file in `public/writing/journal/` and point at it with `/writing/journal/...`.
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

3. `description` and `image` are optional. Blog images live in `public/writing/blog/`.

## While writing

```bash
bun dev
```

Open [http://localhost:3000/journal](http://localhost:3000/journal) or [http://localhost:3000/blog](http://localhost:3000/blog). If a new file does not appear, refresh the page.

Markdown you can use: paragraphs, headings, lists, links, and images.

```md
A paragraph with a [link](https://example.com).

## A heading

- A list item

![A caption](/writing/journal/2026-12-27.webp)
```

## Publishing

Commit the Markdown file and any new image, then push. The live site updates on the next deploy.
