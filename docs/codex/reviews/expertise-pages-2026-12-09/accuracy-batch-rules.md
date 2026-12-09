# Accuracy batch: rules

Batch 1 of the expertise clean-up, approved by Noel on 9 Dec 2026 ("Accuracy fixes first"). Accuracy only. No rewrites, no design, no voice polish.

## Change these

1. **Invented results, figures and stories.** Delete figures, percentages, money amounts, client stories, quotes from unnamed people and "I once…" / "I remember…" / "a client…" anecdotes that client-list.md does not support. Delete the sentence or bullet. If a whole short block exists only for the invented case (for example a case-study card), delete the block.
2. **Claims about Etihad beyond the sourced scope.** client-list.md supports FI/CO, route profitability, reporting, analytics, RPA and the Centre of Excellence. Delete claims of plant maintenance, AOG reduction or S/4HANA at Etihad.
3. **Wrong product facts.** Replace with the shortest correct statement, using the fact list in the page group's review file. Where a correct replacement is long or uncertain, delete the wrong sentence instead.
4. **Broken internal links.** Where link text has nothing to do with the target (for example "AI" pointing to `/sap-btp-cockpit-issues/`), remove the link and keep the words.

## Do not change

1. Claims about Noel's own career, employers, press, programme counts, offers or phone number. These go to Noel as questions.
2. Testimonials and their attribution.
3. Headings, unless the heading itself states a wrong fact. Never add or remove a heading in only some languages.
4. URLs, slugs, frontmatter keys, dates, canonicals, `originalUrl`.
5. Voice, slop, length, structure, images. Those are later batches.
6. `*.raw.mdx` files. Never touch them.

## Every language

Each page exists in `en` plus 16 translations: ar, de, el, es, fr, hi, hr, it, ja, ko, nl, pt, ru, tr, zh, zh-TW (`content/pages/<slug>/<locale>.mdx`). Make the same change in every file.

1. Deletions: find the matching passage in the translation and delete it.
2. Replacements: write the new sentence in that language, matching the page's existing terms. Product names stay in English. Noel's first person uses masculine forms where a language marks gender. Turkish uses "Kontrolling" for CO. Arabic stays right to left. No em dashes.
3. Keep heading, FAQ, table and custom-tag structure identical to English.

## Check

`node scripts/check-translation.mjs <locale> --pages <slug>` for all 16 locales must pass. It passed for all 16 pages before the batch (9 Dec 2026).

## Log

For every change, record: page, English before, English after (or "deleted"), reason. Write the log to the group's file `accuracy-log-<group>.md` in this folder.
