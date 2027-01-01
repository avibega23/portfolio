---
name: write-journal
description: >
  Turn Avinoor's raw talk into a daily journal or monthly recap. Keep his wording,
  typos, and informal voice. Use when he asks to write, dump, or structure a
  journal, journal entry, today's day, monthly recap, or runs /write-journal.
when-to-use: >
  write journal, today's journal, journal entry, dump my day, structure this
  journal, monthly recap, /write-journal
argument-hint: "<raw day dump or recap notes>"
---

# Write journal

Read these files before writing:

1. `/home/avi/Projects/portfolio/.grok/skills/write-journal/month.md` — current month topics
2. `/home/avi/Projects/portfolio/.grok/skills/write-journal/templates/daily.md` or `templates/monthly.md`
3. `content/README.md` — portfolio journal file rules

Daily journals are the main record. Monthly recaps look back at those days.

## What this does

Avinoor dumps a stream of talk. Structure it into the journal. Keep his words.

He is talking. The job is headings, order, paragraphs, frontmatter, date, and the file. The voice stays his.

## Voice

- Keep his wording, slang, typos, grammar slips, repetition, and half-finished thoughts.
- Keep human bits: lol, idk, kinda, wait, anyway, "honestly", messy sentences.
- Split a long dump into sections and short paragraphs. That is the only rewrite.
- Light punctuation is fine when a line is unreadable. Do not polish vocabulary.
- Do not make it sound smarter, calmer, more productive, or more "writerly".
- Do not add feelings, lessons, achievements, times, stats, or problems he did not say.
- A boring, messy, or low day stays boring, messy, or low.
- If he did not mention a month topic, leave that section out. Do not invent "skipped gym" unless he said it.
- Sign-off only when it fits his dump, or when he asked for a blank template.

Bad: he said "leetcode was trash today i couldnt even solve it properly lol" and the file says "Today's session presented a meaningful challenge."

Good: the file still says "leetcode was trash today i couldnt even solve it properly lol", under the LeetCode heading.

## Date and files

- Timezone is Asia/Kolkata. If he does not name a date, use today there.
- Day number is the calendar day of that year. `2027-01-01` is Day 1.
- Daily file: `content/journal/YYYY-MM-DD.md`
- Monthly recap file: `content/recaps/YYYY-MM.md`
- Never overwrite an existing journal or recap unless he clearly asks to edit that file.
- If the day already exists, say so and ask whether to edit it.

Frontmatter for a daily entry:

```md
---
title: "his title, or a short title taken from his own words"
date: "YYYY-MM-DD"
description: "a short line from his words, for the preview card"
---
```

- `date` stays quoted and matches the filename.
- If he gives a title, use it. If he gives a description, use it.
- If he does not, pull both from what he actually said. Keep them informal.
- Do not set `image` unless he gives a photo. With no `image`, the site already builds the cover and share card from the title, description, date, and day number.
- If he gives a photo, put it in `public/writing/journal/` and point `image` at `/writing/journal/...`.
- The page already shows the title, day number, and date. Do not repeat a filename line in the body.

## Daily journal from a dump

1. Read `month.md` and list today's journal folder.
2. Sort his dump into:
   - intro / how the day went
   - this month's topics, in the order listed in `month.md`
   - anything extra he talked about
   - close, only if he reflected, planned tomorrow, or signed off
3. Use the daily template headings as buckets. Drop empty buckets.
4. If he starts a new topic that is not in `month.md`, give it a heading and ask if it should stay for the rest of the month. If he says yes, add it to `month.md`.
5. Write the file. Tell him the path, title, and that the cover card comes from the title and description.

LeetCode challenge day: use the start date in `month.md`. Mention Day N of the challenge only when he talked about LeetCode or named a problem. Do not look up problems, streaks, or counts he did not give.

## Blank template

If he asks for an empty template and gives no day dump, write the daily or monthly template with placeholders. Do not invent a fake day.

## Monthly recap

1. Read every `content/journal/YYYY-MM-DD.md` from that month.
2. Write `content/recaps/YYYY-MM.md` from those entries and any extra notes he dumps.
3. Quote or closely keep lines from the daily entries. Do not smooth them into a report.
4. Counts, problem names, gym days, and projects must come from the files or from him. If a number is missing, leave it out or say the days did not record it.
5. Recaps can be longer and more reflective. They still sound like him talking, not a dashboard.
6. Recaps stay in `content/recaps/` until he asks for a site page.

## Month changes

`month.md` is the live list. January starts with LeetCode, work, the current dev project, physics, gym, and learnings. When he adds, drops, or renames a topic, edit `month.md` and use the new list from then on.
