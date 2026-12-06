# Batch 7 review: DESIGN_SYSTEM.md for v3

Date: 6 Dec 2026. Branch: `design/v3-docs`, stacked on `design/v3-header` (PR #35). Not committed.

Documentation only. One file: `DESIGN_SYSTEM.md`. No CSS, markup, copy or route changes.

## What changed

The "Read this first" section now describes what v3 ships. The Command Center history below it is unchanged.

New or rewritten parts:

1. **Themes.** Mixed (`hybrid`) is the default, then light and dark. The section says which areas are light in mixed mode, and that the light-area selector list has to stay in step across rules.
2. **Colour.** One table with dark and light values for every token in use, including the light area colours. Notes on the darker light accent (contrast), the closing call as the one dark stage, and one accent per page.
3. **Surfaces and depth.** Card gradient and tinted shadows, the expertise tiles, fine grain, and the reduced-transparency fallback.
4. **Radius.** The scale actually in use (14px cards, 16px figures and panels, 10px buttons, 6 to 8px small controls, pills).
5. **Buttons.** The accent primary with its contrast ratios, frosted secondary, text link, press and focus states.
6. **Type.** Normal-width Archivo through `--display-stretch`, weight 400 sentence case, tracking limited to Latin, Cyrillic and Greek pages, hero sizes, and the uppercase banner exception pending copy approval.
7. **Hero** and **Header.** The four-sided photo fade, the backdrop issue, the clear-at-top header and its light state after scrolling in mixed mode, with the known trade-off.
8. **Motion.** Framer Motion only, durations and easing, no bounce or count-up.
9. **Decoration rules.** The Hallmark rules are kept. Rule 3 now names `--hero-wash` as the only allowed texture on hero and banner fields.
10. **AI Academy.** Notes the warmer paper (`#f6f1e7`) it uses in light mode and in the light sections of mixed mode.
11. **Open decisions.** Eudoxus licence, darker-backdrop photo, banner title sentence case, header that follows the section under it.

## Checks

- Every token name and hex value in the new section was checked by script against `src/app/nd-*.css`. All exist.
- Values were read from the CSS on this branch, which includes batches 1 to 6.
- No "X, not Y" sentences in the new text. One remains in the Hallmark rule 2 wording, which was already in the file and is quoted from the audit.
- No build needed: Markdown only, outside the app.

## Not in this batch

- The Command Center history section stays as it was. It could be cut to a short note later.
- `Brand.MD` still describes the Command Center palette (cream, Corbeau, papaya, Epilogue and Inter). It is out of date against v3, but it is Noel's brand file, so this batch leaves it alone and flags it.
