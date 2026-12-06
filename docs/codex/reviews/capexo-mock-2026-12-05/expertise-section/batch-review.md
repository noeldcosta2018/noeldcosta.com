# Expertise section ("What I work on"): editorial index

Date: 6 Dec 2026. Branch: `design/expertise-section`. The screenshots named here are kept locally and are not in the repository, as in earlier batches.

Noel asked for this section to read like an expert and feel premium, with simple copy for an international audience and no AI slop. He then asked that the redesign follow "The Expensive Look" guide where it fits the house rules. No URL, route or SEO change. No new dependency.

## What changed

### Copy (English and all 16 tables)

Each area now has:

- one stance line;
- four ways I help, each a short lead and one plain sentence;
- one example already on record elsewhere on the site;
- the platforms.

The three examples are sourced:

- 84 government entities: the programmes table and `client-list.md`.
- The airline centre of excellence with finance reporting: the programmes table.
- The private AI assistant: the AI projects card.

There are 33 new keys. Each is in `vocabulary.json` and every locale table. Translations match each table's formality and terms, and use masculine first person where the language marks it. The old keys stay, because `ExpertiseAreas.tsx` still uses them.

### Design

The raised tiles from batch 5 are replaced by an editorial index:

- Full-width rows ruled with hairlines: an ink rule above the first row and below the last, and lighter rules between areas and between points.
- On wide screens, each row has the area name, a large stance in the display face and the link on the left (5 columns), with the detail on the right (7 columns). The left side stays in view briefly while the detail scrolls.
- On mobile everything stacks in reading order.

Rules taken from the guide:

- Spacing on the 8-point scale (16, 24, 32, 40, 48, 64, 72, 80, 88). The only exception is 4px under the link.
- Four font sizes in the section: 12, 14, 16 and the display stance at 32 to 48px.
- Orange only on the link hover and focus. The labels, rules and markers are neutral.
- One separator per edge and one easing curve (`--ease`).
- The platform lists are in mono, and each product name stays on one line.

`DESIGN_SYSTEM.md` now describes the index in place of the tiles.

## Files

- `src/components/home/HomeSections.tsx`: AREAS data and the Expertise markup.
- `src/app/nd-theme.css`:
  - The old practice rules are replaced by one dated block.
  - The tile block, the bullet dots and the line-drawing motion are removed.
  - Three selectors are updated to the new class names.
  - The `nd-draw` keyframes stay, because `nd-doodles.css` defines and uses its own.
- `src/i18n/vocabulary.json` and `src/i18n/locales/*.json`: 33 keys added, nothing else changed.
- `DESIGN_SYSTEM.md`: the expertise note and the radius table.
- `homepage-audit.md`: the homepage proposal (below).

## Checks

- `tsc --noEmit` and eslint on `HomeSections.tsx` pass.
- `npm run build` passes. The 3 Turbopack warnings were there before.
- `node scripts/check-i18n.mjs`: 976/976 in all 16 locales. The warnings (product names, three keys outside the vocabulary) were there before.
- Screenshots at 1440 and 390: English, Arabic and German in mixed mode, plus English in light and dark (light at desktop only). No element overflows in any of them.
  - `final-desktop-en.jpg`, `final-desktop-de.jpg`: the full section. The fixed site header appears partway down because of how the capture is stitched. It is not part of the layout.
  - `final-ar-mobile-dark.jpg`: Arabic mobile, English dark mobile and English dark desktop.
  - `final-product-lines.jpg`: the platform lines after the fix that keeps names whole. Before it, Arabic split "Microsoft Dynamics 365" across two lines.
  - `final-sticky.jpg`: the stance held at the top while the detail scrolls.
- Sticky: the left column holds at 128px from the top, then leaves with its row. Measured in English, Arabic and German.
- Arabic: the rows, the short rule before each area name and the platform order all run right to left. The stance uses the existing Arabic display weight.
- Keyboard: the area links show the site's 2px focus outline and turn orange on focus.
- Reduced motion: the section uses the shared `nd-in` fade only. Nothing new animates.

## Follow-up: guide gaps closed (6 Dec 2026)

Noel asked whether the section met the guide. It passed the audit checks that apply, with three gaps against the deeper rules. All three are now fixed:

1. **Tokens.** `:root` now has `--space-1` to `--space-6` (8, 16, 24, 32, 48, 64px) and `--dur-ui` (300ms). Every spacing value in the section block uses a token. The only raw value left is the 2px optical nudge that lines the "Example" label up with its text.
2. **Spacing on the guide's scale.** Row padding is now 48px (was 40/48) on mobile and 64px (was 72/80) on desktop. The column gap is 64px (was 88). The gap under the link is 8px (was 4). The section is about 3,230px tall at 1440 (was about 3,300).
3. **Two font families.** The platform line moved from the mono face to the body face.

Also aligned:

- The stance tracking is -0.5px (was -0.025em, about -1.2px at 48px), in Latin, Cyrillic and Greek only.
- The link colour change takes 300ms (was 200ms).

Checks:

- Build passes.
- Computed styles were confirmed in the browser (English and Arabic): padding, gap, font, tracking and timing.
- Sticky still holds at 128px in English, Arabic and German.
- No element overflows in any of the 9 captures.
- Screenshots: `tokens-desktop-en.jpg`, `tokens-mobile-ar.jpg`.

## Follow-up: line labels removed (6 Dec 2026)

Noel asked whether the short lines beside the small labels were slop, then approved removing them.

- unslop does not list the line itself. taste-skill allows one label per three sections. Hallmark keeps labels off by default and calls a label on every section a tic.
- The orange "Expertise" and "Client work" labels above the two homepage headings are gone. The headings already say it, and the labels were orange without being clickable.
- The short ink line before each area name in the expertise rows is gone. The area names stay as quiet text.
- `.nd-eyebrow` itself is unchanged, because articles, books, case studies and archive pages use it. The two translation keys stay in the tables.

Checks: tsc, eslint, build and `check-i18n` (976/976) pass. The homepage has no `.nd-eyebrow` left and no sideways scroll in English, Arabic and German at 1440 and 390. Screenshots: `no-labels-expertise-en.jpg`, `no-labels-client-work-en.jpg`, `no-labels-mobile-ar.jpg`.

Arabic fonts: on a first visit the page can show the system Arabic font (Arial here), and the next load shows Noto Kufi Arabic and IBM Plex Sans Arabic. The Arabic faces use `font-display: optional` in `src/components/site/fonts.ts`, which this batch does not touch. The Arabic screenshot is from a second load.

## Guide conflicts (recorded, house rule kept)

1. **Display font.** The guide uses Fraunces. The site keeps Archivo; taste-skill also bans Fraunces as a default.
2. **Uppercase labels and buttons.** The guide uses them. The site keeps sentence case (VOICE.md and unslop).
3. **Entrance timing.** The guide suggests 1.0 to 1.2s. The site keeps 450ms with a 40ms stagger, as approved in PR #37.
4. **Hover.** The guide fades with opacity. The site keeps the colour change to the accent.

## Taste review (taste-skill, audit only)

- **No cards, no icons, no orange markers.** The section reads as an index in a printed report. Hierarchy comes from size and rules.
- **One large line per area.** The stance gives the reader the position before the detail, which suits a senior adviser.
- **Pacing.** The asymmetric 5/7 split and the brief sticky hold give the section a rhythm of its own. The page no longer repeats a card grid here.
- **Risk.** At 1440 the section is long (about 3,300px). If Noel wants it shorter, the platform line could go. Removing a point per area would also shorten it, but loses detail.

## Translator notes for Noel

- **Italian.** Polite "sua" is lowercase. The existing table uses both "sua" and "Sua".
- **German and French.** The airline example is a noun phrase without "I", which matches how those tables already phrase it.
- **Portuguese.** Brazilian Portuguese, as in the rest of the table.
- **Dutch.** Uses "Center of Excellence", as the table already does.
- **Croatian.** "Enterprise AI · Private AI" is written out in full, which makes a long line on mobile.
- **Arabic.** Its "Enterprise AI" in the platform line follows "Enterprise and private AI". It differs from a separate older "Enterprise AI" key.
- **Hindi.** The first stance is addressed to the reader (आप).
- **Korean.** Uses 프로젝트 for programme, as most of the Korean table does.

None of this is native-reviewed.

## Homepage (proposal only)

See `homepage-audit.md`. The guide's 10-check audit found:

- about 37 font sizes;
- many spacing values off the 8-point scale;
- 13 shadow styles;
- orange on some non-interactive labels.

It proposes five small batches in order:

1. Type scale.
2. Spacing.
3. Shadows.
4. Accent.
5. Clean-up.

None is applied.
