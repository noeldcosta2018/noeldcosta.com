# Rollout plan: v3 mixed mode as the default look

Decision (Noel, 5 Dec 2026): mixed mode becomes the default. All-light and all-dark stay in the theme toggle.

Mock reference: `premium-v3.css` and the `*-mixed.jpg` screenshots in this folder.

## What already exists

The site already has a mixed default. It is called `hybrid` (`data-theme="hybrid"` in `src/app/(site)/layout.tsx:81` and the localized layout). Hybrid is a dark page with light sections:

- Sections marked `data-tone="light"` render light (`src/app/nd-theme.css` lines 92–155).
- On pages without `nd-tones` (service pages, articles), everything except the banner and closing call to action renders light. This already matches the v3 service page: dark banner, light article, dark close.
- The toggle in `src/components/NavClient.tsx:228` cycles hybrid, light, dark and saves to `nd-theme-v2`.

So the rollout restyles hybrid. It adds no fourth mode, no new storage key and no routing change.

## What changes on the homepage

| Section | Hybrid today | v3 mixed |
|---|---|---|
| Hero | dark | dark |
| Will it work (`how-title`) | light | light |
| What I work on (`#expertise`) | dark | light |
| Recommendations (`.nd-refs`) | dark | light |
| AI projects (`#client-work`) | light | light |
| Talks and videos (`#videos`) | light | dark |
| AI academy (`#ai-academy`) | dark | dark |
| Articles and books (`#articles`) | light | light |
| How I work (`why-title`) | dark | light |
| Two more places (`#also-by-noel`) | light | light |
| Newsletter (`#newsletter`) | dark | light |
| Closing call to action | dark | dark |

Hybrid today alternates almost every section. v3 groups them into three dark bands.

## Batches

Each batch is one concern. After each one: build, lint and typecheck, browser check on desktop and mobile, an Arabic (RTL) check, an accessibility contrast check, a Taste review, a batch review note, then stop for Noel's OK.

1. **Colour tokens.** Port the v3 light tokens (warm canvas #faf8f5, ink #1f1b18, accent #d44400, ink-tinted shadows) and dark tokens (#12100e base, #ff7a2e accent, hairline lines) into `nd-theme.css`. Applies to all three modes. No layout change. Check every page type, because the tokens are global.
2. **Homepage tone map.** Change the `data-tone` attributes in `HomeSections.tsx` and `VideoMarquee.tsx` to match the table above. Add the videos-plus-academy band background. Homepage only.
3. **Surfaces.** Hero and banner glow, raised cards with hover lift, glass figure panels, the ember closing band, and fine grain. Buttons: 10px radius, gradient primary, frosted secondary.
4. **Type.** Regular-weight headings, the tighter hero size and the eyebrow style. Typeface decision goes here (see below).
5. **Hero photo and expertise rows.** The soft edge mask on the hero photo, and expertise rows as raised tiles. Also check the books panel heading colour.
6. **Header over the dark hero.** The menu bar is light while the hero is dark. Options: a transparent header with light text at the top that turns solid on scroll, or a dark header bar. Needs a mock first.
7. **Docs.** Update `DESIGN_SYSTEM.md` with the new tokens, the tone map rule and the font.

Batches 1 and 2 can ship on their own and already give most of the look.

## Decisions for Noel

- **Typeface.** The mock uses Eudoxus Sans, which came from the Capexo template pack. Its licence needs checking before it ships. If unclear, keep the current fonts and only change weight and tracking.
- **Hero photo.** The photo edge still shows faintly on dark. A cutout or a photo on a darker backdrop would fix it fully. Needs a real photo of Noel.
- **Header treatment** (batch 6).

## Risks

- `nd-theme.css` tone selectors are shared by `nd-academy.css`, `nd-articles.css`, `nd-pages.css`, `nd-archives.css` and `nd-doodles.css`. Token changes in batch 1 reach every page, so the check list covers the AI academy page, an article, a tool page and the archives.
- Arabic keeps its own font. Eudoxus is skipped when `lang="ar"`.
- After CSS-only merges, Vercel has shipped stale CSS from its build cache before. Check the live stylesheet after each deploy.
- No URL, route, SEO or translation change in any batch.
