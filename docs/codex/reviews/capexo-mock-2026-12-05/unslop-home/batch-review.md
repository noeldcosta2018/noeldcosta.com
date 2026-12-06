# Unslop review: homepage polish

Date: 6 Dec 2026. Branch: `design/unslop-home`, from `origin/master` (21846eef). Not committed.

Noel ran the unslop skill on the homepage and approved every fix. This is polish mode: the v3 palette, type, layout and sections stay. No URL, route or SEO change. No new dependency.

## Direction

- Product: senior adviser for enterprise ERP, data and AI programmes.
- Character: direct, exact, warm.
- World: a programme board room, paper and ink.
- Moments: the hero portrait and the books panel.
- Signature: the thin orange rule beside a key statement (the academy goal panel).

## What changed

### Colour

Orange is kept for the main buttons, the hero and closing highlight, text links and the signature rule. These went neutral:

1. The expertise bullet dots: muted, and smaller (6px).
2. The sector labels on the AI project cards.
3. The 01 to 04 numbers in How I work (weight 500).
4. The academy rail: grey nodes, grey track, no orange fill line. The last stop (Certify) is ink. The loop arc is muted.
5. The "Launching soon" dot in the academy panel.
6. The "Books" label on the books panel.

The primary button lost its orange glow. It keeps the light top edge and a small neutral shadow.

### Layout and details

1. How I work: rows are sized to their text and no longer stretch to the photo's height. Padding is 16px (18px on wide screens). The photo shadow is smaller and tinted.
2. The closing headline uses `text-wrap: balance`, so "on." no longer sits alone.
3. The two consultant sites (ERPCV, SAPopedia) use the secondary button. The page now has one orange button per decision.
4. The "Read this column" hand note above the programmes table is gone, with the space kept for it.
5. The AI area no longer repeats the AI projects intro as a footnote. The `products` note is now optional per area.
6. Videos: one static row that people scroll or swipe themselves. There was a second row, and a hidden cloned copy of every card left over from the old loop. Both are gone.

### Motion

1. Entrance fade is 450ms with a 40ms stagger (was 700ms and 90ms).
2. The expertise rows no longer draw their lines.
3. The academy rail no longer steps through its nodes, lines and loop.
4. Reduced motion is unaffected: nothing animates there, as before.

### Copy (English and all 16 tables)

1. "We start with what the business needs to achieve…" is now "I start…". VOICE.md asks for first person. The key is renamed in `vocabulary.json` and every locale table, and the translations are first person singular. Japanese and Korean had no subject, so only their key changed. Hindi uses the masculine "करता".
2. The seven academy step lines lose their trailing full stop ("One technique at a time"). The marks were dropped in every table, including "。" in Japanese and Chinese and "।" in Hindi.

Unused keys ("Read this column", "More videos", the AI footnote) stay in the tables. The footnote is still used on the expertise and AI projects pages.

## Files

- `src/app/nd-theme.css`: one dated block at the end of the file.
- `src/app/nd-doodles.css`: the space for the hand note.
- `src/components/home/HomeSections.tsx`, `src/components/home/VideoMarquee.tsx`.
- `src/i18n/vocabulary.json` and `src/i18n/locales/*.json`: 8 keys renamed in each, and nothing else.

## Checks

- `tsc --noEmit`, eslint on the two components and `npm run build` all pass. The 3 Turbopack warnings were there before. One build failed fetching Google fonts and passed on retry.
- `node scripts/check-i18n.mjs`: 943/943 in all 16 locales, no errors. The warnings (product names, three keys outside the vocabulary) were there before. `check-translation.mjs` covers MDX articles only, which this batch does not touch.
- Section screenshots in English, Arabic and German (mixed mode), plus English in light and dark, at 1440 and 390:
  - `sections-themes.jpg`: How I work (mixed), the academy in light and dark, consultants (light), How I work (dark).
  - `sections-mobile.jpg`: academy, How I work in English and Arabic, videos and consultants at 390.
  - `sections-desktop-mixed.jpg`: expertise to the closing call. Taken before the How I work list fix, so it still shows the old gap under the list.
  - `videos-table-ar-de.jpg`: the single video row, the programmes table without the note, the Arabic rail and German How I work.
- Arabic: the rail runs right to left and the loop arc lands on Feedback. The list numbers and text align correctly.
- Contrast: the neutral markers use the existing `--mut` and `--mut2` tokens, which already pass on both surfaces. The secondary button is unchanged from the hero's.
- Keyboard: the videos row no longer contains hidden, unfocusable copies. Every card is a real link.

## Taste review (taste-skill, audit only)

- One accent, used for actions and the one signature rule. The rest of the page carries no colour of its own.
- Motion is down to one short fade, which suits an advisory site.
- The homepage now reads as edited: fewer marks, no decorative stepper, no moving strips.

## Not in this batch

- The hero and closing glows stay as deliberate v3 choices. Removing them is optional.
- `.nd-academy-figures` (large orange figures) is still in the CSS, but no component uses it. It could be deleted in a clean-up batch.
- Open decisions from earlier batches: the Eudoxus licence, a darker-backdrop hero photo, sentence-casing about 18 banner titles, option D for the header, and updating `Brand.MD` to v3.
