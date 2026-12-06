# Batch 6 review: header over the dark hero (option C)

Date: 6 Dec 2026. Branch: `design/v3-header`, stacked on `design/v3-hero` (PR #34). Not committed.

Noel chose option C from `mock-review.md`. CSS only, in `src/app/nd-theme.css`. No markup, copy or route changes.

## What changed

1. **Clear at the top.** Pages that open with the hero or a banner show the header with no fill, border or blur until the page scrolls. This covers the homepage, banner pages such as SAP implementation and contact, and articles (their banner sits inside the article). Pages without a dark top keep a solid header.
2. **Light after scrolling, in mixed mode.** Once the page scrolls, the header takes the light tokens: cream glass, dark text, dark monogram, the darker orange button. The header was added to the light-area token list and to the logo swap rules, so it picks up colours the same way the page does.
3. **Light and dark modes keep their own header colours.** They only gain the clear top.
4. **The header stays solid while the mobile menu is open.**

The scrolled header gets the legacy colour bridge in a rule of its own. It is not added to the light-area rule itself, because that rule paints and clips its area, which would cut off the menu panels below the bar.

## Checks

- Build passes. The 3 Turbopack warnings were already there.
- A script read the header fill, link colour and visible logo at the top and after scrolling. It covered 7 pages, in 3 themes, at desktop 1440 and mobile 390. The pages were the English and Arabic homes, the English and Arabic SAP implementation pages, an article, AI Academy and contact. Every page behaves as described above.
- AI Academy has its own header styling (`ar-header`) and its hero does not match the guard, so its header is unchanged. It stays solid in every mode.
- Mega menu opens correctly at the top and after scrolling. Its panel follows the header colours. Keyboard focus rings show in both states (`header-menu-focus.jpg`).
- Mobile menu: the bar is solid while the menu is open.
- Contrast: the scrolled bar uses the existing light tokens (ink #1f1b18, muted #6b645c, accent #c2410c on #faf8f5), which already pass AA. The clear top uses the dark tokens over the dark hero, as before.
- The 300ms background transition is the existing one. Reduced motion is unaffected.
- Sheets in this folder:
  - `header-home-desktop.jpg`: homepage top and scrolled. Rows are hybrid, light and dark.
  - `header-article-desktop.jpg`: an article, same layout.
  - `header-mobile.jpg`: English and Arabic, top and scrolled, then the open mobile menu.
  - `header-menu-focus.jpg`: the open mega menu (top row) and keyboard focus (bottom row), at the top and after scrolling.

## Known trade-off

In mixed mode the bar turns light as soon as the page moves 8px. For the rest of the hero, a light bar sits over the dark hero. It also stays light over the dark bands lower on the homepage (videos, academy and the closing call). If that bothers you, option D (the bar follows the section under it) is a separate batch that changes `NavClient.tsx`.

## Taste review (taste-skill, audit only)

- No new colours, radii or motion. One accent throughout.
- The hero reads as one surface without a strip above it.
- In mixed mode the scrolled bar now matches the reading area, so a dark bar no longer sits on every cream page.

## Not in this batch

- `DESIGN_SYSTEM.md` update (batch 7).
- Option D.
