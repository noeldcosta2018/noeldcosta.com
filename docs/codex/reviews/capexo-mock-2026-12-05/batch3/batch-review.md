# Batch 3 review: surfaces and buttons

Date: 5 Dec 2026. Branch: `design/v3-surfaces`, stacked on `design/v3-home-tones` (PR #31). Not committed.

All changes are in `src/app/nd-theme.css`. No markup, copy or route changes.

## What changed

1. **New tokens**, set for both dark and light:
   - `--shadow-lift`: a stronger shadow for hover.
   - `--glass` and `--glass-line`: the frosted fill and edge.
   - `--hero-wash`: an ember glow on dark, an apricot glow on light.
2. **Hero and page banner backgrounds** use `--hero-wash` in place of a flat fill.
3. **Figure panels** in the hero (25 / 84 / 800+) are frosted glass with the card shadow. The separate light-mode override is gone, because the tokens now cover it.
4. **Cards** have a soft top-to-bottom surface, a hairline border and the card shadow. Linked cards lift 2px with a stronger shadow on hover. The lift is off under reduced motion.
5. **Buttons:**
   - Primary is now the accent colour, with a slightly lighter top edge and a soft accent shadow. Text uses `--accent-fg`: white on the light accent (5.2:1), near-black on the dark accent (7.3:1).
   - Secondary is frosted.
6. **Closing call to action** is a dark stage with an ember glow in every theme, light mode included. Its tokens are set on the section itself.
7. **Fine grain:** a fixed noise layer at about 4% opacity over the page. It takes no pointer events and is hidden in print.
8. **Books panel:** its text colours are warmed to match the palette.
9. **Reduced transparency:** under `prefers-reduced-transparency`, the frosted panels and secondary buttons fall back to solid surfaces. This came from the Taste review.

## Decision this overrides

The primary button was white by Noel's decision of 7 Oct 2026. The v3 mock Noel approved uses an accent button, so this batch follows v3. The code comment records the change. Reverting is a single rule.

## Checks

- Build passes. Typecheck passes. The 3 Turbopack warnings were already there (the `content.ts` file pattern).
- Browser: home, SAP implementation, AI academy, ERP cost calculator and the Arabic home. Each in hybrid, light and dark, on desktop and mobile, on a local production build. Sheets are in this folder. `hero-*.jpg` shows the first screen at full size.
- Contrast: button text 5.2:1 (light) and 7.3:1 (dark). Panel and card text uses the batch 1 tokens, all AA or better.
- Motion: only the linked-card hover lift is new, and it is disabled under reduced motion.

## Taste review (taste-skill, audit only)

Design read: a personal authority site for enterprise buyers (CIO, CFO), premium but serious B2B. This is a redesign that keeps the brand, so the existing content, IA and brand accent are kept.

Passes:
- Shadows are tinted to the surface.
- Grain sits on a fixed, pointer-events-none pseudo-element.
- One accent colour throughout.
- Radius rule: buttons 10px, panels and cards 14px.
- No neon outer glows on UI elements. The glow is a background wash behind the photo.
- Button contrast is AA.
- Hover motion is functional feedback and respects reduced motion.

Findings:
1. **Fixed:** the frosted panels had no fallback for reduced transparency. One was added.
2. **Flag for Noel:** the light palette (warm paper #faf8f5 with espresso ink #1f1b18) is close to the warm-cream family the skill lists as an AI default for premium-consumer sites. This site is B2B advisory, not premium consumer. The orange accent is Noel's existing brand colour, and the warm neutrals tie it to Capexo, so I kept it. If the light sections read as "generic premium", the alternative is a cooler off-white (for example #f7f7f5) with the same orange.
3. **Noted:** the skill's page-theme lock says one theme per page. The light page with three dark bands is a deliberate, approved design device (Noel, 5 Dec 2026), so this is a documented exception.
4. **For batch 4:** the hero stats and headline type are unchanged. The skill's eyebrow-count rule is worth applying when the type batch touches eyebrows.

## Not in this batch

- The type changes (batch 4).
- The hero photo edge in light mode, which is still visible (batch 5).
- The AI academy page's own closing band keeps its sub-brand styling.
