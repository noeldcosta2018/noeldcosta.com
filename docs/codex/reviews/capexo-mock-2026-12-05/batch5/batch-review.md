# Batch 5 review: hero photo and expertise tiles

Date: 5 Dec 2026. Branch: `design/v3-hero`, stacked on `design/v3-type` (PR #33). Not committed.

CSS only, appended to `src/app/nd-theme.css`. No markup, copy or route changes.

## What changed

1. **Hero photo fades on all four sides.** It already faded on its inner edge and at the bottom. It now also fades at the outer edge and the top, so it never ends on a hard line. Arabic mirrors it.
2. **Expertise areas are raised tiles.** The three rows in "What I work on" (enterprise applications, data and analytics, AI) sit on separate tiles with the card surface, hairline border and card shadow from batch 3. Padding is 24px on mobile, 40px on tablets and 48px on desktop. The rows used to be split by plain rules.
3. **Books heading: no change needed.** The rollout plan asked to check its colour. "Books by Noel" is light on the dark panel in every theme, because `.nd-books-copy h3` already sets it. The v3 mock needed a fix only because of how its own override was scoped.

## Checks

- Build passes. The 3 Turbopack warnings were already there.
- Browser, local production build: English and Arabic homes in hybrid, light and dark, on desktop 1440 and mobile 390.
- Sheets in this folder:
  - `hero-en.jpg`, `hero-ar.jpg`: the first screen in hybrid, light and dark, left to right.
  - `expertise-desktop.jpg`: the tiles in hybrid, light and dark.
  - `expertise-mobile.jpg`: mobile tiles in English hybrid, Arabic hybrid and English light.
  - `books-hybrid.jpg`: the lower homepage, including the books panel.
- Contrast is unchanged: the tiles use the existing light and dark tokens.
- In full-page captures the menu bar and skip link appear mid-page. That comes from the capture method.

## What the mask cannot fix

The photo was taken against a bright studio window. The edges now fade, but the light patch behind Noel's head still shows as a lighter block on the dark hero, most clearly in dark mode. A mask cannot remove it without fading his head. The fix is a version of the photo with a darker backdrop. That is one of Noel's open decisions.

## Taste review (taste-skill, audit only)

Passes:
- The tiles use the radius scale (16px for panels and figures) and the tinted card shadow.
- Cards here show real grouping: each tile is one area with its own link and list.
- The tiles are not interactive, so they have no hover lift.
- Tile contents and the list-line animation are unchanged, and that animation still respects reduced motion.

Findings:
1. **Flag for Noel:** the bright photo backdrop (above).
2. **Noted:** the tiles add three more card-style blocks to a page that already has cards for articles and recommendations. Each block holds different content, so they stay. Nothing else on the homepage should become a card.

## Not in this batch

- Header over the dark hero (batch 6, needs a mock).
- `DESIGN_SYSTEM.md` update (batch 7).
