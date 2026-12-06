# Batch 6 mock: header over the dark hero

Date: 5 Dec 2026. Branch: `design/v3-header`, from `design/v3-hero` (PR #34). Mock only. No site file changed.

The options were tested by adding CSS to the page in the browser, on a local production build. The CSS for each option is in this folder (`optionB.css`, `optionC.css`).

## What the rollout plan assumed, and what is true

The plan said the menu bar is light while the hero is dark. That was true before batch 2. Now, in the default mixed mode, the header is a dark bar on every page. It matches the dark hero. The mismatch shows after you scroll: a dark bar sits over the cream sections. In all-light and all-dark modes the header already matches the page.

## Options (mixed mode)

Sheets: rows are now, B and C. Left is the top of the page, right is after scrolling past the hero.

- `options-home-desktop.jpg`: homepage, desktop.
- `options-mobile-en-ar.jpg`: English and Arabic homepages, mobile.
- `options-sap-desktop.jpg`: the SAP implementation page (banner and article).
- `optionC-mid-hero.jpg`: option C part way down the hero.

**A. Keep as is.** Dark bar everywhere in mixed mode. No work. The dark frame around a light page is a deliberate look, but it is heavy over the reading area.

**B. Clear at the top.** On pages that open with the hero or a banner, the bar has no fill or border until you scroll. Then it is the same dark bar as now. On the near-black hero top the difference is small: the faint band and its border go. It does not fix the dark bar over cream sections.

**C. Clear at the top, then light.** Same as B at the top. After scrolling, in mixed mode, the bar takes the light colours: cream glass, dark text, dark monogram, the darker orange button. It then matches the cream page and the reading area. The trade-off: the bar turns light as soon as the page moves (8px), so for the rest of the hero a light bar sits over the dark hero (`optionC-mid-hero.jpg`). It stays light over the lower dark bands (videos, academy, closing call).

**D. Follow the section under it (not mocked).** The bar is dark over dark sections and light over light ones. This needs a small script change in `NavClient.tsx` that watches which section sits under the bar. It is the cleanest result and the most work.

## Recommendation

C. It fixes the real mismatch with CSS only. The light bar over the hero is a common pattern and reads cleanly. If the light bar over the dark lower bands bothers you after C ships, D can follow as its own batch.

## If C is approved

- Add `.nd-header.is-scrolled` (mixed mode) to the light-area selector list in `nd-theme.css`, rather than copying values as the mock does. Then the logo swap, the mega-menu panels and the mobile menu button pick up light colours the same way the page does.
- Keep the clear state only on pages that open with the hero or a banner (`:has()` guard), so pages without a dark top never get light text on cream.
- Check keyboard focus in both states, the open mega-menu at the top of the page, the notice bar, and Arabic.
- Contrast: the light bar uses the existing light tokens (ink #1f1b18 and accent #c2410c on #faf8f5), which already pass AA.

## Taste review (taste-skill, audit only)

- C keeps one accent and the existing radius and glass rules. No new colours.
- The clear top lets the hero read as one surface, without a strip above it.
- No new motion beyond the existing 300ms background transition. Reduced motion is unaffected.
