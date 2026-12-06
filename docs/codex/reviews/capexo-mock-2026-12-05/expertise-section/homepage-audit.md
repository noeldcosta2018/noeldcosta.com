# Homepage audit against "The Expensive Look" (proposal only)

Date: 6 Dec 2026. Source: the guide's 60-second audit (10 checks), run on the homepage CSS (`src/app/nd-theme.css`, `src/app/nd-doodles.css`) on branch `design/expertise-section`. Nothing here is applied. Each finding is a candidate for its own later batch, one at a time, after Noel approves.

## Results

| # | Check | Result | Notes |
|---|---|---|---|
| 1 | One background, one text colour, up to two greys, one accent | Partly | Each theme has `--bg` and `--bg2`, `--ink`, `--ink-soft`, `--mut`, `--mut2` (three greys) and `--accent`. A second accent `--accent2` (blue) is still defined. |
| 2 | No pure white background, no pure black text | Pass | Backgrounds are #faf8f5 (light) and #12100e (dark). Text is #1f1b18 and #f3eee8. |
| 3 | Two font families at most | Partly | Display (Archivo), body and JetBrains Mono are three. The rules also still reference `--font-outfit` and `--font-instrument` once each. |
| 4 | Seven font sizes or fewer | Fail | About 37 distinct `font-size` values, including half-pixel steps (11.5, 12.5, 13.5, 14.5, 15.5, 16.5px) and seven different `clamp()` display sizes. |
| 5 | All spacing on a multiple of 8 | Fail | Many values on 4 but off 8 (12 used 34 times, 20 used 25 times, 28, 36, 44, 52, 60) and some off 4 entirely (10, 14, 6, 18, 22, 26). The new expertise block is on 8 throughout, with 4 only for the link's underline gap. |
| 6 | Radii from one family, none at 0 | Partly | Tokens exist (`--radius-card`, `--radius-figure`), but loose values remain: 2, 6, 8, 10, 12, 14px and 999px pills. |
| 7 | Three shadow styles or fewer, none above 16% | Fail | 13 distinct `box-shadow` values. Opacity not checked one by one. |
| 8 | Accent only on interactive elements | Partly | The unslop batch moved most marks to neutral. Orange still appears on non-interactive eyebrow labels and on the hero and closing highlight words. |
| 9 | One easing curve, no bounce | Partly | `--ease` is the house curve. The hand-drawn marks in `nd-doodles.css` use a second curve, `cubic-bezier(0.6, 0.1, 0.2, 1)`. No bounce. |
| 10 | Images share one light and mood | Not checked here | Needs a visual pass across the hero portrait, the How I work photo and the video thumbnails. |

## Where the guide conflicts with house rules

Recorded, not reconciled. The house rule wins until Noel decides otherwise.

1. **Serif display face.** The guide's starter systems use Fraunces for headings. The site uses Archivo (DESIGN_SYSTEM.md), and the taste skill bans Fraunces as a default display serif.
2. **Uppercase labels and buttons.** The guide's examples set small labels and buttons in uppercase with tracking. VOICE.md and the unslop rules ask for sentence case everywhere.
3. **Entrance timing.** The guide suggests 1.0 to 1.2s entrances for a premium feel. The unslop batch (merged in PR #37) set 450ms with a 40ms stagger, approved by Noel.
4. **Hover style.** The guide fades interactive elements with opacity on hover. The site changes colour to the accent on hover. The new expertise link keeps the colour change.

## Proposed later batches, in order

1. **Type scale.** Reduce to seven sizes: 12, 14, 16, 18, 24, 32 and one display `clamp()`. Remove the half-pixel steps. Highest visual gain, touches most rules, so it needs its own careful batch with screenshots in all three themes and in Arabic.
2. **Spacing on 8.** Move 12 to 8 or 16 and 20 to 16 or 24, section by section. Keep 4 only for nudges inside small controls.
3. **Shadows.** Reduce to three tokens (none, raised, floating) and replace the 13 one-off values.
4. **Accent.** The homepage eyebrow labels were removed on 6 Dec 2026 (see `batch-review.md`). What is left: decide whether the hero and closing highlight words keep orange (they are the signature moments, so keeping them is defensible).
5. **Clean-up.** Remove `--accent2` if unused, the stray `--font-outfit` and `--font-instrument` references, and the unused `.nd-academy-figures` rules.

Each batch: build, typecheck, screenshots at 1440 and 390 in mixed, light and dark, English, Arabic and German, then a batch review and stop.
