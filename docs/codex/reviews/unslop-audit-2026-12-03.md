# Unslop audit: noeldcosta.com (3 December 2026)

- Skill: unslop (Damir Sokolovsky, CC BY 4.0), steps 1 to 4 only. No site code changed yet.
- Live site captured 3 Dec 2026, headless Edge, 1440x900 and 390x844, cookies "Essential only".
- Pages: `/`, `/ai-academy/`, `/case-studies/`, `/erp-ai-services/`, `/contact-noel-erp-support/`, `/agentic-ai-security-control-points/`, `/ar/`.
- Source: worktree `worktrees/unslop`, branch `design/unslop`, cut from `origin/master` `6036d579`.
- Earlier work: the Hallmark audit (7 Nov) and its fixes (PR #4, #5) already removed the fake dashboards, generated people, skyline video, spotlight, doodle overuse and count-ups. This audit lists only what is still there.

## How heavy

**Light slop on the main pages; medium on the academy.** The homepage, case studies and contact page are designed: real portrait, specific first-person copy, a real client table, left-aligned sections, one orange accent. What is left is a decoration layer in the shared theme (tinted gradients on surfaces, glows, many uppercase tracked labels) and a few component tells. Polish mode: keep the palette, type, layout and portrait; fix only what is listed.

The academy is a separate yellow-and-cream sub-brand (recorded in `DESIGN_SYSTEM.md`) and carries more tells. It should be its own batch.

## Signs found

### Surfaces and color
1. Every card is a 158deg tinted gradient (`.nd-card`, `src/app/nd-theme.css:392`); highlight cards too (`.nd-band :417`, `.nd-journey .loop :452`).
2. Homepage callout "I start with the business process..." is a peach gradient card with an accent border and a star icon in a circle (`HomeSections.tsx:222`, `.nd-band`).
3. Main nav is a vertical gradient with `blur(24px) saturate(1.18)` and an inset highlight (`nd-theme.css:276-277`).
4. Dropdown panel is a gradient with an inset highlight (`:315`).
5. Page banners have two radial colour washes (`.nd-banner .bg`, `:493`); the hero has a radial glow (`:219`) and a grid wash (`:231`).
6. Reading progress bar is a gradient with an orange glow (`:312`).
7. Side-rail active item is an accent gradient with an inset glow (`:546`).
8. Books card is a navy gradient plus an orange radial wash in the corner (`:939`), a different black from the page.
9. "Articles, tools and books" cards each have a different coloured top border (blue, teal, orange) for the category.
10. Related-article placeholder is an orange radial wash (`nd-articles.css:257`).
11. Orange glow shadow under primary buttons on the academy.

### Type
12. 69 uppercase rules with wide tracking (0.12em to 0.3em) across the CSS: eyebrows and crumbs (`:251`, `:518`), stat keys at 9.5px (`:377`), pills (`:413`), table heads (`:426`), footer and menu group labels (`:318`, `:333`, `:479`), rail labels (`:535`, `:542`), AI project sectors (`:878`), utility bar (`:754`).
13. Uppercase expanded display used below the H1: expertise card titles ("SAP", "MICROSOFT", "ENTERPRISE APPLICATIONS"), the featured case title ("DECADE OF CUSTOM ECC..."), academy week titles ("IT BUILDS"), "DAY 30. YOU ARE AI READY."
14. Labels at weight 700 (`.nd-label :255`, table heads, sectors).

### Copy
15. Expertise H1 is fear copy: "When ERP and AI projects go wrong, everything falls apart" (`/erp-ai-services/`).
16. Expertise contents list has run-together numbering from legacy headings ("11 1. Learn Your Business", "12 2. Recommend What Works").
17. Homepage "LAUNCHING SOON" pill above the academy goal.

### Components
18. Contact intake: option title and text run together ("Business consultingAn ERP, data or AI programme...") because the `<strong>` and `<span>` are inline (`CallIntake.tsx:61-66`). The chosen option is never highlighted: the CSS styles `aria-pressed`, the buttons set `aria-checked` (`nd-articles.css:692`). This is a real bug, not only slop.
19. Free tools are a row of pill chips inside a tinted box.
20. Recommendations are a looping marquee with fade edges and a Pause button (`nd-pages.css:56`).
21. Academy process rail: seven circled numbers, the last filled orange.

### Motion
22. `transition: all` on chips, filter buttons, toggles and author links (`nd-archives.css:42, 126, 318`, `nd-articles.css:247`).
23. Legacy `cc-*` loops (pulse dot, scan line, cursor blink, logo scroll) still in `globals.css:146-445`; check whether anything still uses them.

### Academy only (separate batch)
24. Hard yellow offset shadows on cards and photos, highlighter marks, outlined numerals "03", the yellow sticky label, uppercase week titles.

### Right to left
`/ar/` renders `lang="ar" dir="rtl"`, layout mirrored, arrows point the reading way. No RTL defects seen at this level.

## What stays

Noel's portrait, the "Hi, I'm Noel" note, the hero H1 in uppercase Archivo Expanded with the orange second line (approved MDLBeast foundation), the ink-navy ramp, orange `#ff7a2f`, the client table, the books render, the AI project text list, the article template.

## Direction

- **Product.** Noel's own site, where enterprise leaders, mostly in the Middle East, find an independent adviser for ERP, data and AI programmes, and consultants find his academy, books and tools.
- **Character.** Plain-spoken, senior, exact.
- **World.** A steering-committee room on a late night in the Gulf: dark decks, the month-end close calendar, figures someone has signed off. Ink-navy neutrals (the current ramp), one orange.
- **Moments.** Noel's real portrait in the hero; the signed-off figures (hero stats, "Programmes I've worked on", case-study numbers); the book covers.
- **Signature.** The short orange rule before a sentence-case section label. It is the only orange decoration; everything else orange is an action or a signed-off number.

## Proposed batch 1 (shared theme + homepage + contact bug)

1. Surfaces: cards, bands, nav, dropdown, banners, rail, books card become flat surfaces from the ramp with 6 to 10% hairlines; hero glow, grid wash and banner washes removed; progress bar solid with no glow.
2. Callout: no card and no star; a pulled quote with the orange rule.
3. Article cards: one hairline, category as muted text.
4. Labels: sentence case, 12px, weight 500, tracking 0.02em. Uppercase display stays on page H1s only.
5. "Launching soon" as quiet text; free tools as plain text links.
6. Recommendations: static row with swipe on all sizes, no loop.
7. `transition: all` replaced with named properties.
8. Contact intake: title on its own line, selected state fixed.

Suggestions for later batches: expertise H1 and contents list (copy change in 17 languages), academy sub-brand pass.

Part of unslop by Damir Sokolovsky (@heydamir), CC BY 4.0.

---

## Batch 1 review (3 December 2026)

Noel approved batch 1 ("Yes, batch 1"). Applied on `design/unslop`, uncommitted. CSS only: `src/app/nd-theme.css`, `nd-pages.css`, `nd-articles.css`, `nd-archives.css`. No copy, content, route, SEO or translation file changed.

| Pass | What changed |
| --- | --- |
| Surfaces | Card, highlight, nav and dropdown gradients are flat (token stops equal, inset highlights removed). Hero glow, grid wash, banner washes, books-card wash and placeholder washes removed. Progress bar, crumb rule and tool status dot have no glow. Rail active item is a surface step with a 2px accent rule. |
| Callout | `.nd-band` is a pulled statement with the orange rule on the inline-start side; no card, tint or star. Also applies to the safeguard band, tag and coming-soon pages. |
| Card bands | Coloured top bands on cards hidden site-wide (`.nd-card-band`); related-article cards use a hairline. |
| Labels | 60 uppercase tracked rules now sentence case with 0.01em tracking; 700 labels are 600. Eyebrow and crumb 13px, stat keys 12px, `.nd-label` 12.5px. Uppercase display kept on `.nd-display` H1s and banners; smaller display heads (books, footer, related, CTA) are sentence case. Academy (`ar-*`) left for its own batch. |
| Status pill | `.nd-pill` is quiet muted text with a 6px accent dot ("Launching soon", counts, "Free tool"). |
| Free tools | Plain underlined text links under a hairline. |
| Motion | Recommendations and video strips no longer loop: static rows people scroll or swipe, clones and Pause button hidden. Card lift on hover replaced by a border and surface step. Button lift and glow removed; press scales to 0.98. Every `transition: all` named. |
| Contact bug | Intake option title and line on separate lines; selected option now shows (CSS matched `aria-pressed`, buttons set `aria-checked`). |

Checks: `tsc` clean, `eslint src/app src/components/home` clean, `npm test` 333 passed, `npm run build` passed (twice). Production build captured at 1440 and 390 px for home, academy, case studies, expertise, contact, the agentic AI article and `/ar/`: no horizontal scroll anywhere, `/ar/` keeps `lang="ar" dir="rtl"` with the statement rule on the right. Contact intake click tested in the browser: chosen option gets the accent border, no console errors. One later line (related-card border) was checked in code only, not rebuilt.

Screenshots: `unslop-2026-12-03/`.

Not done (next batches, need Noel):
1. Expertise H1 fear copy and the doubled contents numbering (copy in 17 languages).
2. Academy sub-brand pass (offset shadows, highlighter, outlined numerals, uppercase week titles).
3. Legacy `cc-*` loops in `globals.css`: confirm unused, then delete.

Taste skill: not run (`TASTE_UNAVAILABLE` for this batch).

---

## Batch 2 review: expertise H1 (4 December 2026)

Noel chose the H1 "ERP and AI services, from first call to go-live" and asked for H1 and numbering only. Branch `content/expertise-h1`, cut from `origin/master` `08a0546e` (batch 1 merged as PR #9 and live).

| Locale | Old H1 | New H1 |
| --- | --- | --- |
| en | When ERP and AI Projects Go Wrong, Everything Falls Apart | ERP and AI services, from first call to go-live |
| de | Wenn ERP- und KI-Projekte scheitern, bricht alles zusammen | ERP- und KI-Leistungen, vom ersten Gespräch bis zum Go-live |
| es | Cuando los proyectos de ERP e IA fracasan, todo se viene abajo | Servicios de ERP e IA, de la primera llamada al go-live |
| fr | Quand les projets ERP et IA tournent mal, tout s'effondre | Services ERP et IA, du premier appel au go-live |
| it | Quando i progetti ERP e AI vanno male, crolla tutto | Servizi ERP e AI, dalla prima call al go-live |
| pt | Quando os projetos de ERP e IA dão errado, tudo desmorona | Serviços de ERP e IA, da primeira conversa ao go-live |
| nl | Als ERP- en AI-projecten misgaan, valt alles uit elkaar | ERP- en AI-diensten, van eerste gesprek tot go-live |
| ru | Когда проекты ERP и ИИ идут не так, рушится всё | Услуги в области ERP и ИИ: от первого звонка до go-live |
| el | Όταν τα έργα ERP και AI πηγαίνουν στραβά, καταρρέουν τα πάντα | Υπηρεσίες ERP και AI, από την πρώτη κλήση ως το go-live |
| hr | Kad ERP i AI projekti krenu po zlu, sve se raspada | ERP i AI usluge, od prvog razgovora do puštanja u rad |
| tr | ERP ve yapay zeka projeleri ters gittiğinde her şey çöker | İlk görüşmeden canlıya geçişe kadar ERP ve yapay zeka hizmetleri |
| hi | जब ERP और AI प्रोजेक्ट गड़बड़ाते हैं, तो सब कुछ बिखर जाता है | ERP और AI सर्विसेज़, पहली कॉल से go-live तक |
| ja | ERPとAIのプロジェクトが失敗すれば、すべてが崩れる | ERPとAIのサービス、初回の通話から本稼働まで |
| ko | ERP와 AI 프로젝트가 잘못되면 모든 것이 무너집니다 | ERP 및 AI 서비스, 첫 통화부터 Go-Live까지 |
| zh | ERP 和 AI 项目一旦出问题，一切都会崩塌 | ERP 与 AI 服务，从第一次通话到上线 |
| zh-TW | ERP 與 AI 專案一旦出錯，一切都會跟著崩解 | ERP 與 AI 服務，從第一通電話到上線 |
| ar | حين تتعثر مشاريع ERP والذكاء الاصطناعي، ينهار كل شيء | خدمات ERP والذكاء الاصطناعي، من المكالمة الأولى إلى التشغيل الفعلي |

Reason: the old H1 was fear copy. The new one names the service and reuses each locale's existing wording for the page's own "From first call to go-live" section, so terms match the body. Translations were written by Claude from that wording; no native-language review happened.

Also changed:
- The four step headings lose their "1." to "4." prefixes in all 17 files, so the contents list no longer reads "11 1. Learn Your Business". English step headings are sentence case ("Launch + Keep it Simple" is "Launch and keep it simple").
- `updated` is 2026-12-04 in all 17 files.
- `src/data/chat-index.json`: the page's title entry (one line; the index was not regenerated).

Unchanged: URL, title, meta description, canonical, hreflang (18 alternates), anchors used by the menu, footer and homepage (`#enterprise-applications`, `#oracle` and so on, which come from the grid, not these headings).

Checks: `check-translation.mjs --pages erp-ai-services` passes for all 16 locales; `check-i18n.mjs` shows only its existing vocabulary warnings; `npm test` 333 passed; `npm run build` passed. Production build checked for EN, DE, AR, JA and zh-TW: status 200, H1, title, canonical, `lang`, and `dir="rtl"` on Arabic. Screenshots taken at 1440 and 390 px for EN and AR.

Found, not changed (existing, other locales):
1. The translated pages do not render the expertise grid that English has, and show the empty "01." to "06." headings as visible H2s. The contents list in Arabic runs the number into the text ("01استراتيجية").
2. The intro paragraph and the lower sections are still fear copy (Noel deferred this).

---

## Batch 3: AI Academy (`/ai-academy/`) audit, 4 December 2026

Branch `design/academy-unslop`, cut from origin/master 909d7fdc. Page is English only
(no entry in `locale-content-manifest.json`, no translated route), so no hreflang or
RTL content is at stake; the shared header and footer still need an Arabic check.

The academy is a deliberate sub-brand (yellow marker `#ffd37a`, cream paper) recorded in
`DESIGN_SYSTEM.md`. The palette is not slop. The decorations layered on top of it are.

### Signs found (`src/app/nd-academy.css`, `src/app/(site)/ai-academy/page.tsx`)

1. Hard offset yellow shadows `10px 10px 0` on `.ar-turn`, `.ar-ba-after`, `.ar-day30-shot img`, `.ar-output img` and the "What is included" card.
2. Tilted screenshots: `.ar-day30-shot` rotate 1.5deg, `.ar-output:nth-child` rotations.
3. Highlighter underline marks behind headline words ("Two lanes", "One result", "are AI ready").
4. Yellow sticky bar "For professionals with 10+ years behind them." (`.ar-bar`) with highlighter fill.
5. Outlined 800-weight numerals with `-webkit-text-stroke` (`.ar-week-n` 01-04, `.ar-step-n`).
6. Uppercase tracked labels: `.ar-lane-label`, `.ar-week-label`, `.ar-finish .k`, `.ar-table thead th`.
7. Uppercase week titles ("BUILD YOUR SETUP", "IT WRITES") and "WHAT IS SAFE. WHAT IS HYPE. WHAT WORKS." block.
8. Rotating circle stamp "My guarantee: I review until all four are accepted" (`.ar-stamp`), repeating the guarantee box below it.
9. Radial accent wash behind the final CTA (`.ar-final`).
10. CTA glow shadow and hover lift (`.ar-cta`, weight 700, translateY -1px).
11. Dot-grid background (`.ar-dots`).
12. Entrance animations on the ring diagram (`ar-rise`, `nd-draw`).
13. Arrows between "How it runs" steps reading as decoration.

### Proposed direction (five lines)

- Keep the academy palette and the cream paper; it is the sub-brand.
- Screenshots sit flat and straight on a hairline border; no offset shadows, no tilt.
- One emphasis device per section: drop highlighter marks and the stamp, keep the guarantee box.
- Numerals solid at normal weight; labels and week titles in sentence case.
- Flat CTA without glow or lift, no radial wash, no dot grid, diagram shown at rest.

Copy is unchanged in this batch, except casing of the uppercase titles, which is CSS only.

### Batch 3 review (applied 4 December 2026, approved by Noel: "Yes, apply it")

Files: `src/app/nd-academy.css`, `src/app/(site)/ai-academy/page.tsx` (stamp element removed). No copy,
title, H1, URL or metadata change. H1 stays uppercase like every other page H1.

- Offset yellow shadows removed from the turn card, Day 30 card, Day 30 photo, output images and offer card; hairline borders instead.
- Tilt removed from the Day 30 photo and the four output images (and their hover un-tilt transition).
- `.nd-mark` highlighter neutralised inside `.ar-page` only; the site-wide kit is untouched.
- Hero bar is now a quiet line inside the hero with a 2px accent rule; the overlap padding on the numbers section is gone.
- Week and step numerals: solid, weight 500, muted, tabular; outlined 800 weight removed.
- Sentence case: lane labels, "Your work", week labels and titles, "You finish with", table head, and every `.nd-display` h2/h3/p on the page ("Day 30. You are AI ready.", "What is safe. What is hype. What works.").
- Stamp removed (it repeated the guarantee box).
- CTA weight 600, no glow, no lift, `:active` scale 0.98; final section radial wash removed; dead `.ar-dots` and `ar-rise` rules removed; ring diagram shows at rest.

Not changed: hand-drawn notes and arrows ("Hi, I'm Noel", "30 days", "Wi-Fi is off"), the yellow lane colour, cream paper.

Checks: `tsc` clean, eslint clean, 333/333 tests, `npm run build` passes. Desktop 1440 and mobile 390 screenshots in
`unslop-2026-12-03/academy/`. `/ar/` renders `lang="ar" dir="rtl"`; this batch touches only academy-scoped CSS.
Taste: TASTE_UNAVAILABLE.

---

## Batch 4: expertise page in every language (4 December 2026)

Approved by Noel: "Headings + translate grid". Branch `design/expertise-i18n-grid` from origin/master d37c78b8.

### Problems
1. All 17 versions of `/erp-ai-services/` carried six empty H2s ("01." to "06."), each followed by the real heading: a WordPress layout leftover. 12 H2s where 6 were meant.
2. The three-area grid (Enterprise applications, Data & analytics, AI) was English-only code, rendered only when `locale === "en"`. The 16 translated pages showed the rail links to it, but the sections were missing.

### Changes
- `content/pages/erp-ai-services/*.mdx` (17 files, not `.raw.mdx`): removed the `## 0N.` lines. No other text changed; line endings kept.
- `src/components/pages/ExpertiseAreas.tsx`: takes `locale` and `prefix`; every string goes through `translator`, links through `localizeHref` (falls back to the English URL when a translation does not exist, for example `/tag/sap-joule/` in zh). Anchor ids stay English so menu and footer links work in every locale.
- `src/components/MdxPageLayout.tsx`: the grid renders for every locale.
- `src/i18n/locales/<16>.json` and `src/i18n/vocabulary.json`: 20 new strings (card texts, link labels, the circled phrase "84 government entities"). The other 18 grid strings were already translated for the homepage. Translations follow `docs/claude/i18n/ARTICLE-AGENT.md` language notes (formal address, SAP terms, Turkish "yapay zeka", Arabic Western digits, masculine first person). Machine-written by Claude; no native-speaker review has happened.

No URL, title, meta description, H1, canonical or hreflang change.

### Checks
- `check-i18n`: 943/943 keys in every locale, no errors (warnings are older keys).
- `check-translation --pages erp-ai-services`: OK in ar, es, fr, hi, it, nl, pt, ru, tr; WARN in de, el, hr, ja, ko, zh, zh-TW for "numbers missing" in untouched body text (number formatting, pre-existing).
- `tsc`, eslint, 333/333 tests, `npm run build` (3057 pages) pass.
- Local render: en, de, ar, ja, zh-CN show the grid with translated headings and localized links, zero empty number headings; `/ar/` has `lang="ar" dir="rtl"` and the grid mirrors correctly. Screenshots in `unslop-2026-12-03/expertise-i18n/`.

### Still open
- The Arabic contents rail runs numbers into the label ("01تطبيقات"), pre-existing.
- Expertise intro and lower sections still lead with fear copy ("Failed implementations blow your budget").

---

## Batch 5: contents rail in right-to-left pages (4 December 2026)

Approved by Noel: "Yes, fix it". Branch `fix/ar-rail-numbers` from origin/master 543d7fa7.

Problem: in Arabic the contents rail ran the number into the label ("01تطبيقات") and drew the active bar on the wrong edge. The rail used physical `margin-right`, `border-left`, `margin-left` and a left-anchored radius.

Change (`src/app/nd-theme.css`, rail block only): `margin-inline-end` on the number, `border-inline-start` on the list and items, `margin-inline-start`, logical end radii, and a mirrored hover nudge under `[dir="rtl"]`. Left-to-right pages compute the same values as before.

Checks: `tsc`, 333/333 tests, `npm run build` pass. Computed styles: Arabic number has 8px on its left and the 2px bar on the right; English unchanged (8px right, bar left). Screenshots in `unslop-2026-12-03/ar-rail/`.

Seen, not changed: the Arabic back link arrow still points left ("← الخبرة").

## Batch 6: Arabic back-link arrow (5 December 2026)

Branch `fix/ar-back-arrow`, cut from origin/master `af9f0f14`.

- Problem: the side rail back link ("← الخبرة") pointed left on Arabic pages, away from the reading start.
- Change: `src/components/site/SideRail.tsx` gives the arrow a `back-arrow` class; `src/app/nd-theme.css` mirrors it with `scaleX(-1)` under `[dir="rtl"]`. The same component's inline `marginLeft: 16` on the nested steps list is now `marginInlineStart: 16`, so the indent follows reading direction.
- No copy, URL or SEO changes.
- Checks: tsc, eslint on the file, 333/333 tests, full build (3057 pages).
- Browser: `/ar/sap-implementation/` arrow computes to `matrix(-1, 0, 0, 1, 0, 0)` and renders pointing right; `/sap-implementation/` arrow transform is `none`, unchanged.
- Not changed: left arrows inside the cost calculator and solution builder tools ("← Back", "← Start over"). Those strings are English-only UI.

## Batch 7: remove unused legacy animations (5 December 2026)

Branch `chore/remove-unused-cc-animations`, cut from origin/master `5ac8f77a`.

- Audit: the rules below are referenced only by `Hero.tsx`, `AICapabilities.tsx`, `TrackRecord.tsx`, `LogoScroll.tsx` and `Ticker.tsx`. None of those components is imported anywhere, so no page renders them.
- Removed from `src/app/globals.css` (201 lines): keyframes `tick-scroll`, `logo-scroll`, `pulse-dot`, `fade-up-in`, `shine-sweep`, `cc-enter-up`, `cc-enter-up-word`, `cc-enter-scale`, `ken-burns`, `cc-fade-in`, `cc-pulse-dot`, `cc-scan`, `cc-cursor-blink`; classes `.cc-enter-*`, `.cc-ken-burns`, `.hero-stagger`, `.cc-pulse-dot`, `.cc-scan-line`, `.cc-cursor`; the matching `--animate-*` theme variables and reduced-motion exceptions.
- Kept: `soft-pulse` and `.animate-soft-pulse`, used by `ToolOutput.tsx` on the three tool pages.
- Checks: 333/333 tests, full build (3057 pages). None of the 3022 built HTML pages and none of the built JS uses a removed class name. Homepage renders normally; its stylesheet now holds only `nd-*` keyframes plus `soft-pulse`.
- Not changed: the five dead components themselves, and `DESIGN_SYSTEM.md` lines 318-322, which still describe `.cc-pulse-dot`, `.cc-scan-line` and `.cc-cursor`. Both need Noel's call.
