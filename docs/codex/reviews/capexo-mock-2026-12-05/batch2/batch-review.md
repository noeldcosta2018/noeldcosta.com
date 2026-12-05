# Batch 2 review: homepage tone map

Date: 5 Dec 2026. Branch: `design/v3-home-tones`, stacked on `design/v3-colour-tokens` (PR #30). Not committed.

## What changed

1. `src/components/home/HomeSections.tsx`: "What I work on" (which also holds the recommendations), "How I work" and the newsletter sign-up now carry `data-tone="light"`.
2. `src/components/home/VideoMarquee.tsx`: "Talks and videos" drops `data-tone="light"`, so it is dark in hybrid mode.
3. `src/app/nd-pages.css`: the videos and AI academy sections share one dark band, with a faint accent glow at its top-left corner. This is scoped to hybrid and dark modes. Light mode is unchanged.

Only the homepage is affected. Every locale uses the same components, so Arabic and the other 16 languages follow with no content change.

## Result in hybrid (the default)

Dark hero, then one light stretch (Will it work, What I work on, recommendations, AI projects, Programmes I've worked on), then a dark band (Talks and videos, AI academy). After that comes a second light stretch (articles and books, How I work, Two more places, newsletter), then the dark closing call to action.

Light and dark modes are unchanged, apart from the glow on the videos band in dark mode.

## Checks

- Typecheck: passes. Lint on `src/components/home`: clean. Build: passes.
- Browser: homepage and Arabic homepage, in hybrid, light and dark, on desktop and mobile, on a local production build. Sheets are in this folder (hybrid, light and dark, left to right). `crop-band.jpg` shows the dark band up close.
- Contrast: the newly light sections use the light tokens checked in batch 1 (all AA or better). The videos band uses the dark tokens. Video titles are on dark cards.
- No markup, copy, heading or link changes, apart from the attribute.

## Notes

- The section borders separate consecutive light sections, so the long light stretch still reads as separate sections. Batch 3 can add the subtle alternating surface from the mock if more separation is wanted.
- The "Books by Noel" panel stays dark inside a light section, as before.
