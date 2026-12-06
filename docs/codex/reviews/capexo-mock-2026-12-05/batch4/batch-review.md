# Batch 4 review: type

Date: 5 Dec 2026. Branch: `design/v3-type`, stacked on `design/v3-surfaces` (PR #32). Not committed.

CSS only, in `nd-theme.css`, `nd-articles.css`, `nd-archives.css` and `nd-pages.css`. No markup, copy, font or route changes. Fonts stay Archivo and Outfit until Noel decides on the Eudoxus licence.

## What changed

1. **Normal-width display type.** A new token, `--display-stretch: 100%`, replaces all 50 hard-coded `font-stretch: 125%` rules. The wide setting can come back by changing one value. `admin.css` is untouched.
2. **Sentence-case, lighter headlines.** Display headings, section H2s and the homepage hero H1 drop the forced capitals and move to weight 400. Card and row titles move to weight 500. This follows the sentence-case rule in VOICE.md.
3. **Tighter tracking for Latin and Cyrillic scripts only.** Headline letter-spacing is -0.025em for en, de, es, fr, it, nl, pt, ru, tr, el and hr. Japanese, Hindi, Korean, Chinese and Arabic keep their default spacing.
4. **Hero sizes.** H1 is `clamp(34px, 3.9vw, 56px)`, line-height 1.04, max-width 690px so the longer German line stays clear of the portrait. The sub-line is 16px (17px from 768px). Hero figures are weight 500, 26px.
5. **Page banner titles keep capitals for now.** About 18 service pages have Title Case banner titles (for example "SAP Implementation Can Get Messy. That's Why You Plan It Properly"). In sentence-case styling these read wrongly, so banner H1s stay uppercase until the copy is fixed. Letter-spacing there is 0.

Arabic keeps its existing weight 800 headlines through the `html[lang="ar"]` rule, which wins on specificity.

## Checks

- Build passes. The 3 Turbopack warnings were already there (the `content.ts` file pattern).
- Browser, local production build, hybrid mode, desktop 1440 and mobile 390: home, SAP implementation, German, Arabic, Japanese, Hindi homes and the Arabic SAP implementation page. Sheets: `sheet-v2-1.jpg`, `sheet-v2-2.jpg`. Earlier English sheet and per-locale hero crops are kept for comparison (`sheet-en.jpg`, `locales-hero.jpg`, `top_*.jpg`).
- German hero now wraps in four lines, clear of the photo.
- Arabic is right to left with the same font and weight as before. Japanese and Hindi are unchanged in tracking.
- Contrast is unchanged: colour tokens did not move.
- In full-page captures the menu bar and skip link appear mid-page. That comes from the capture method.

## Taste review (taste-skill, audit only)

Passes:
- Sans display, no serif injected, no mixed-family emphasis. The orange second line uses the same font.
- Display tracking is tight and limited to scripts where tightening helps.
- Headlines are left-aligned in the hero and banners.
- Body copy keeps its readable measure.

Findings:
1. **Fixed:** the German hero line ran into the portrait at normal width. Capped the H1 width.
2. **Held for copy approval:** Title Case banner titles on about 18 pages. Uppercase hides them for now. Sentence-casing that copy changes H1 text on ranking pages, so it needs Noel's OK.
3. **Not changed:** eyebrows (small labels over headings). The homepage uses only two in `HomeSections.tsx`, so the eyebrow-count rule is met. No change needed.
4. **Noted:** uppercase banners at weight 400 read lighter than before. If they look thin, weight 500 for `.nd-banner h1` alone is a one-line fix.

## Not in this batch

- The Eudoxus font swap (licence decision).
- Hero photo mask and expertise rows (batch 5).
- Header over the dark hero (batch 6).
