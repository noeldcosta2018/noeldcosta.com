# Batch 1 review: v3 colour tokens

Date: 5 Dec 2026. Branch: `design/v3-colour-tokens`, cut from `origin/master`. Not committed.

## What changed

Only colour values. No layout, type, spacing, markup or route changes.

1. `src/app/nd-theme.css`:
   - The dark tokens (`:root`) change from navy-black to warm black: canvas #12100e, panel #1d1916, ink #f3eee8, accent #ff7a2e. Lines use a warm hairline. Card shadows have an inset top highlight.
   - The light tokens (light mode and the light areas in hybrid) change from cool grey to warm paper: canvas #faf8f5, ink #1f1b18. Shadows are tinted with the ink colour.
   - The dark-island colours (legacy `.bg-corbeau` sections) and the small dark buttons move to the same warm values.
2. `nd-pages.css`, `nd-articles.css`, `nd-archives.css`, `nd-academy.css`: 15 hard-coded navy or slate values swapped for their warm equivalents (overlays, chat bubbles, the video length badge, the promo card, the modal backdrop).

## Where it differs from the mock

- **Light accent stays #c2410c.** The mock's #d44400 measures 4.3:1 on the canvas, below the WCAG AA minimum of 4.5:1 for normal text. #c2410c is 4.9:1. The two colours look nearly the same.
- **Light `--mut2` is #736a61** (5.0:1). The mock's #8b8178 was 3.6:1.
- **Dark `--mut2` is #948a80** (4.8:1 on the darkest panel). The mock's #8a8178 was 4.2:1.

## Contrast (WCAG AA needs 4.5:1)

| Token | Light, on canvas | Dark, on canvas | Dark, on panel2 |
|---|---|---|---|
| ink | 16.1 | 16.5 | 14.0 |
| ink-soft | 8.7 | 11.3 | 9.6 |
| mut | 5.5 | 6.9 | 5.8 |
| mut2 | 5.0 | 5.5 | 4.8 |
| accent | 4.9 | 7.3 | 6.2 |

White text on the light accent button: 5.2. Dark text on the dark accent button: 7.3.

## Checks

- Build: passes.
- Typecheck: passes.
- Lint: 16 errors and 14 warnings, all in files this batch did not touch (scripts, old components, calculator engines). They were already there.
- Browser: 7 pages in hybrid, light and dark, on desktop (1440) and mobile (390), on a local production build. Pages: home, SAP implementation, AI academy, an article, the ERP cost calculator, about, and the Arabic home (RTL). Contact sheets are in this folder (`sheet_*.jpg`, hybrid, light and dark left to right).
- No cool-grey or navy surfaces left on those pages. The Arabic layout and font are unchanged.
- Taste skill: not run. This batch changes colour values only, so a visual-quality gate has little to judge yet. Run it after batch 3 (surfaces).

## Left alone on purpose

- Print styles in `nd-archives.css` and `nd-articles.css` stay black on white.
- The cookie bar keeps its own fixed palette.
- The hero photo's backdrop edge shows in light mode. That is batch 5.
- In full-page screenshots the menu bar and skip link appear mid-page. That comes from the capture method, not the site.

## Next

Batch 2: the homepage tone map (which sections are dark and which are light).
