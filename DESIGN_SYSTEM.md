# Design System

## Read this first: what actually ships (v3, updated 6 December 2026)

The live site uses the `nd-` system described in this section. The Command
Center tokens further down are history. v3 (5 and 6 December 2026, batches 1
to 6) moved the palette to warm black and warm paper, made mixed mode the
default, added depth to surfaces, moved display type to normal width and
sentence case, and changed how the header sits over the hero. Batch reviews
live in `docs/codex/reviews/capexo-mock-2026-12-05/batch1` to `batch6`.

### Source files

- `src/app/nd-theme.css`: tokens (`:root`), the three themes, every shared
  `nd-` component. The v3 rules that are not token changes sit at the end of
  the file, each block dated.
- `src/app/nd-articles.css`, `nd-archives.css`, `nd-pages.css`: articles,
  archives and case studies, contact, chat, recommendations.
- `src/app/nd-academy.css`: the AI Academy sub-palette (see below).
- `src/app/nd-doodles.css` and `src/components/doodles/Doodle.tsx`: the
  hand-drawn marks.
- `src/components/site/fonts.ts`: fonts.

### Visual reference

The layout, type and motion patterns follow the MDLBeast source approved in
`CLAUDE.md` (6 October 2026). Reuse patterns only; never its copy, data,
client names, logos or media.

### Themes

One toggle in the header cycles three themes. The choice is stored in
`localStorage` as `nd-theme-v2` and set as `data-theme` on `<html>`.

1. **Mixed (`hybrid`), the default.** Dark tokens for the page, with light
   areas painted on top. Light areas are sections marked `data-tone="light"`
   on pages whose `<main>` has `.nd-tones` (homepage, AI Academy). On other
   pages, everything between the banner and the closing band is light. So the
   hero, the banners, the homepage's videos and academy band and the closing
   call stay dark, and the reading area is light.
2. **Light.** Light tokens everywhere, except the closing call.
3. **Dark.** Dark tokens everywhere.

The light-area selector list appears in several rules (tokens, the legacy
bridge, the logo swap, image treatments). Keep every copy in step when the
list changes. It sits inside `:is()` so a browser that cannot parse `:has()`
skips that one selector and keeps the rule.

### Colour

Dark tokens are the `:root` defaults. Light tokens apply in light mode and in
the light areas of mixed mode.

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| `--bg` | `#12100e` | `#faf8f5` | Page canvas |
| `--bg2` | `#171411` | `#f4f1ec` | Raised section, hero field |
| `--panel` | `#1d1916` | `#ffffff` | Cards and panels |
| `--panel2` | `#24201c` | `#f4f1ec` | Hover and nested panels |
| `--line`, `--line2` | warm white at 8% and 15% | `#e8e3db`, `#d6cfc4` | Hairlines, borders |
| `--ink` | `#f3eee8` | `#1f1b18` | Headings, strong text |
| `--ink-soft` | `#cfc6bc` | `#4d4640` | Body |
| `--mut`, `--mut2` | `#a39a90`, `#948a80` | `#6b645c`, `#736a61` | Meta, labels |
| `--accent` | `#ff7a2e` | `#c2410c` | Primary action, the one highlight per statement |
| `--accent-hover` | `#ff9152` | `#a8370a` | Hover on the accent |
| `--accent-fg` | `#1a0d05` | `#ffffff` | Text on the accent |
| `--area-apps`, `--area-data`, `--area-ai` | `#2476d7`, `#0f828d`, `#be5926` | `#1e63b5`, `#0e7c86`, `#d2622a` | Only where colour carries meaning |

Notes:

1. The light accent is the darker `#c2410c`. Brighter oranges fall below
   4.5:1 for text on the light canvas.
2. The closing call (`.nd-close`) is the one dark stage in every theme: canvas
   `#0c0a09` with an ember glow. Its tokens are set on the band itself.
3. `--accent2` and `--bg-glow` remain in the token block. Do not use them
   for decoration.
4. One accent per page. No blue or purple gradients.

### Surfaces and depth

1. Cards (`.nd-card`) and panels use a soft vertical gradient from
   `--tile-grad-hi-a` to `--tile-grad-a`, a `--line` border and
   `--shadow-card`. Hover on interactive cards uses `--shadow-lift`.
2. Shadows are tinted, never pure black on light: light shadows use the ink
   colour `rgba(31, 27, 24, …)` with a warm brown in the lift. Dark shadows
   add a faint warm top edge (`inset 0 1px 0`).
3. The homepage expertise areas ("What I work on") follow Noel's mockup of
   7 Dec 2026 (`nd-home.css`). Each area is one spread on the page ground, with
   no card: the area name (last word semibold), a 38 to 60px headline, one
   sentence and an underlined link in 2 columns of 5; a wide picture (1600 by
   686) with four ruled lines under it in 3 of 5; then a rule and the platforms.
   The pictures show Noel at work with clients (Noel's request, 7 Dec 2026):
   ordinary bright offices, daylight, everyday clothes that change per scene and
   normal desk clutter, like a staff photographer's work. No dark studio rooms,
   film lighting, blank props or readable lettering. They are generated in Higgsfield from Noel's own photos, and the
   clients in them are generated too. This is the one exception to the rule below
   on generated people. Never caption them as a real client, project or event.
   Spacing uses the
   `--space-1` to `--space-6` tokens (8, 16, 24, 32, 48, 64px), UI transitions
   use `--dur-ui` (300ms), and the accent is on the arrow and the link hover.
   The sections below it use picture-led modules (`nd-home.css`, 6 Dec 2026,
   after Noel compared the page with EY and PwC). A photograph heads each
   module and the words sit on a solid panel joined to it: white (`--panel`) or
   dark (`--panel-dark`). No shadow, gradient or outer border, 24px between
   modules, square edges. One module per group may be wide and dark. Pictures
   show places, products or Noel. Never use stock or generated people there, and
   never present a picture as a client's own site.
4. A fine grain layer (`body::after`, 3.5 to 4.5% opacity, no pointer events,
   hidden in print) gives flat surfaces texture.
5. Frosted surfaces (`--glass`) fall back to solid panels under
   `prefers-reduced-transparency`.

### Radius

| Token or value | Use |
| --- | --- |
| `--radius-card` (14px) | Cards, tables, rail boxes |
| `--radius-figure` (16px) | Panels, figures, photos, menu panels |
| 10px | Buttons (`.nd-btn`) |
| 6 to 8px | Small controls, links with a focus ring |
| 999px | Pills, counts, round buttons |

Nothing larger than 16px on a card.

Homepage exception (6 Dec 2026): `--radius-card` and `--radius-figure` are 0 on
the homepage, so photographs and panels join cleanly. Buttons stay at 10px and
portraits of referees are round, because their source files are round crops.

### Buttons

1. **Primary (`.nd-btn-primary`).** The accent, with a slightly lighter top
   edge and a soft accent shadow. Text is `--accent-fg`: near-black on the
   dark accent (7.3:1), white on the light accent (5.2:1). This replaced the
   white primary button of 7 October 2026.
2. **Secondary (`.nd-btn-secondary`).** Frosted glass with a `--line2`
   border, so it reads on photos and plain surfaces. The border turns accent
   on hover.
3. **Text link (`.nd-textlink`).** Accent text with an arrow.
4. Press: `scale(0.98)`. Focus: 2px accent outline, 3px offset.
5. The books panel keeps a white primary button on its dark photo.

### Type

Fonts are unchanged by v3. Eudoxus Sans is under consideration for display
and text; it needs a licence decision before any swap.

| Role | Font | Notes |
| --- | --- | --- |
| Display (`.nd-display`, `.nd-h2`, hero H1) | Archivo | Normal width through `--display-stretch: 100%` (was 125%). Weight 400, sentence case. |
| Card and row titles | Archivo | Weight 500 |
| Body, buttons, header | Outfit | |
| Descriptions and menus | Instrument Sans | |
| Hand notes (`.nd-hand`, `HandNote`) | Caveat | |
| Figures and code | JetBrains Mono | Hero figures are Archivo 500, 26px |
| Arabic | Noto Kufi Arabic (display), IBM Plex Sans Arabic (text) | Arabic keeps its own heavier weights |

Rules:

1. Contrast comes from size and colour. Headlines stay regular weight and
   sentence case.
2. Headline tracking is `-0.025em` for Latin, Cyrillic and Greek pages only
   (en, de, es, fr, it, nl, pt, ru, tr, el, hr). Arabic, Hindi, Japanese,
   Korean and Chinese keep default spacing: negative tracking breaks Arabic
   joining and Devanagari conjuncts, and cramps CJK.
3. Hero H1: `clamp(34px, 3.9vw, 56px)`, line height 1.04, max width 690px so
   longer lines (German) stay clear of the portrait. Hero sub-line 16px, 17px
   from 768px.
4. **Exception, pending copy approval:** page banner titles
   (`.nd-banner h1.nd-display`) stay uppercase with no tracking. About 18
   service pages have Title Case banner titles; capitals hide that until Noel
   approves sentence-casing the copy.
5. To bring the wide display back, change `--display-stretch`. Do not
   hard-code `font-stretch` in components.

### Hero

1. The homepage hero is dark in mixed and dark modes and light in light mode.
   Its field is the static `--hero-wash` gradient: an ember glow in dark, a
   peach glow in light. No video, grid or cursor effects.
2. The portrait fades out on all four sides (`mask-image`), mirrored for
   right to left. Real photos of Noel only.
3. The current photo has a bright studio window behind the head, which shows
   as a lighter patch on the dark hero. A stronger mask would fade the head
   too. The fix is a photo with a darker backdrop.

### Header

1. Two rows on wide screens: a utility row (books, YouTube, subscribe,
   contact, language, saved articles, theme) above the main row. The utility
   row slides away once the page scrolls.
2. **Clear at the top.** On pages that open with the hero or a banner
   (including articles, whose banner sits inside the article), the header has
   no fill, border or blur until the page scrolls 8px. Other pages, and any
   page while the mobile menu is open, get a solid header.
3. **Light once scrolled, in mixed mode.** The scrolled header takes the light
   tokens and the dark monogram, so it matches the light reading area. Light
   and dark modes keep their own header colours.
4. Known trade-off: in mixed mode the scrolled header stays light over the
   dark hero and the dark bands lower on the homepage. A header that follows
   the section under it would need a script change in `NavClient.tsx`.
5. AI Academy has its own header styling and keeps a solid header.

### Motion

1. Framer Motion is the only motion layer. Reveals are restrained and respect
   `prefers-reduced-motion`.
2. Hover and colour transitions: 200 to 300ms on `--ease`
   (`cubic-bezier(0.2, 0.8, 0.2, 1)`). No bounce, no scroll hijacking, no
   count-up figures.

### Decoration rules (Hallmark audit, 7 November 2026)

These came out of `docs/codex/reviews/hallmark-ai-slop-audit-2026-11-07.md`
in the workspace root. v3 keeps all of them.

1. Accent highlight (`.nd-hl`) only on the hero H1, page banners and the
   closing band. Section heads (`.nd-h2`) are one colour.
2. At most two hand-drawn notes per page, and only where Noel points at
   something a reader could miss. No arrows around buttons. Ticks and
   crosses in lists are icons, not notes, and are fine.
3. Hero and banner fields are static. The `--hero-wash` gradient is the only
   texture. No looping video under a scrim, no grid wash, no cursor
   spotlight, no cursor-lit borders, no magnetic buttons.
4. Figures render as written. No count-up.
5. No generated pictures of screens, dashboards or charts. Retired article
   heroes are listed in `src/lib/retired-images.ts`; case studies are
   typographic.
6. No drawn window chrome (traffic lights, URL bars) around screenshots.
7. One product card and one booking card per article.

### AI Academy sub-palette

`/ai-academy/` uses a cream paper (`--ar-paper`), a yellow marker
(`--ar-marker`) and offset card shadows that appear nowhere else. This is a
deliberate sub-brand for the programme page. Keep it on that page only. In
light mode, and in the light sections of mixed mode, the page uses a warmer
paper (`#f6f1e7`) than the site's light canvas.

### Open decisions (Noel)

1. Eudoxus Sans licence, before any font change.
2. A hero photo with a darker backdrop.
3. Sentence-casing about 18 Title Case banner titles (changes H1 text on
   ranking pages).
4. Whether the header should follow the section under it.

---

## History: Command Center design system (no longer shipped)

Single source of truth for visual tokens.

This site inherits the **Command Center design system** — the token
architecture first built for the product now called Capexo
(capexo.co) and shared with erpcv.com. Same variable
names. Same surface hierarchy. Same components.

Three properties. One design language. Built once, used three times.

## Source

The canonical CSS lives in `src/app/globals.css`. All tokens, utilities,
and animations come from that file. Don't recreate them in components —
reference them directly.

## Brand palette

The named colors. Use the semantic tokens (next section) in code,
not these directly.

```css
--brand-corbeau:    #0e1020;  /* near-black with blue undertone */
--brand-corbeau-2:  #0f1121;  /* slightly lighter corbeau */
--brand-haiti:      #282937;  /* dark slate */
--brand-night:      #4c4d59;  /* mid-gray for body text */
--brand-silver:     #7e7e87;  /* muted gray */
--brand-moon:       #a6a6ac;  /* faint gray */
--brand-papaya:     #fc985a;  /* PRIMARY ACCENT — warm orange */
--brand-canyon:     #e2826b;  /* secondary warm — coral */
--brand-bone:       #f4ede4;  /* page background — cream */
--brand-cream:      #faf6f0;  /* surface — lighter cream */
--brand-paper:      #fffdf9;  /* card background — almost white */
```

Names matter. "Papaya" is the brand. Don't refer to it as "the orange" —
refer to it as papaya.

## Semantic tokens (use these in code)

These are what components reference. They map to brand colors.

### Surface
```css
--cc-page-bg:        var(--brand-bone);     /* main page background */
--cc-surface:        var(--brand-cream);    /* section backgrounds */
--cc-card-bg:        var(--brand-paper);    /* card surfaces */
--cc-card-bg-hover:  #fffaf3;               /* card hover state */
--cc-card-border:    rgba(14, 16, 32, 0.08);
--cc-divider:        rgba(14, 16, 32, 0.10);
```

### Text
```css
--cc-text-primary:    var(--brand-corbeau);  /* headings, emphasis */
--cc-text-body:       var(--brand-night);    /* body copy */
--cc-text-secondary:  var(--brand-night);    /* secondary copy */
--cc-text-muted:      var(--brand-silver);   /* metadata, captions */
--cc-text-faint:      var(--brand-moon);     /* very muted */
```

### Accent
```css
--cc-accent:         var(--brand-papaya);             /* primary CTA, links, dots */
--cc-accent-hover:   #fb8843;                          /* darker on hover */
--cc-accent-soft:    rgba(252, 152, 90, 0.12);        /* tints, soft backgrounds */
--cc-accent-soft-2:  rgba(252, 152, 90, 0.20);        /* selection highlights */
```

### Status
Use sparingly. Only when status semantics matter (alerts, badges, etc).

```css
--cc-green:        #2D8A4E;  /* success */
--cc-red:          var(--brand-canyon);  /* error / negative */
--cc-amber:        #d97706;  /* warning */
--cc-blue:         #2C6FBF;  /* info */
--cc-purple:       #7B61A8;  /* category accent */
--cc-teal:         #0D9488;  /* category accent */
```

Each has a `--cc-{color}-soft` variant at 12% opacity for backgrounds.

### Inputs
```css
--cc-input-bg:            var(--brand-paper);
--cc-input-border:        rgba(14, 16, 32, 0.15);
--cc-input-border-focus:  var(--brand-papaya);
--cc-input-shadow-focus:  0 0 0 3px rgba(252, 152, 90, 0.10);
```

### Shadows
```css
--cc-shadow-sm:  0 1px 2px rgba(14, 16, 32, 0.04);
--cc-shadow-md:  0 1px 2px rgba(14, 16, 32, 0.04),
                 0 8px 24px rgba(14, 16, 32, 0.04);
--cc-shadow-lg:  0 2px 4px rgba(14, 16, 32, 0.04),
                 0 12px 28px rgba(252, 152, 90, 0.12),
                 0 32px 64px rgba(14, 16, 32, 0.08);
```

The `--cc-shadow-lg` has a papaya glow baked in. Used on hero cards
and the most important elevated surfaces.

## Typography

```css
--font-sans:     'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
--font-display:  'Epilogue', -apple-system, sans-serif;
--font-mono:     'JetBrains Mono', ui-monospace, monospace;
```

### Where each is used
- **Inter** (sans) — body copy, navigation, buttons, UI labels
- **Epilogue** (display) — all headings (h1-h6). Distinctive, geometric,
  slightly tighter letter-spacing
- **JetBrains Mono** — numbers in stats, code, tabular data

### Heading rules
All headings use `var(--font-display)` automatically (set globally
in `globals.css`).

Letter-spacing on headings: `-0.02em` (default)
For oversized display headings: use `.cc-display` class →
`-0.04em` letter-spacing.

### Body sizing
Body default is `14px / 1.5 line-height`. Slightly compact, intentional.
Don't push to 16px without reason.

### Tabular numbers
For stats and money, use the `.cc-num` class. Numbers line up vertically.
Critical for stat blocks like "70% / $4.5M / 53%".

## Type scale

Use Tailwind's default scale. Don't define custom sizes.

```
text-xs   12px    meta, labels
text-sm   14px    body default, secondary
text-base 16px    lead paragraphs, larger body
text-lg   18px    small headings, intro
text-xl   20px    h4
text-2xl  24px    h3, section sub-heads
text-3xl  30px    h2 small
text-4xl  36px    h2
text-5xl  48px    h1 sections
text-6xl  60px    hero secondary
text-7xl  72px    hero primary
```

Mobile: drop hero sizes by ~40% (text-7xl on desktop → text-4xl on mobile).

## Spacing & section padding

Use Tailwind defaults. Standard section rhythm:

```
Mobile sections:    py-16  (64px)
Tablet sections:    py-20  (80px)
Desktop sections:   py-24  (96px)
Desktop hero:       py-32  (128px)
```

Container widths:
```
narrow:   max-w-2xl   (672px)  — long-form text, blog
default:  max-w-5xl   (1024px) — most sections
wide:     max-w-7xl   (1280px) — logo walls, wide grids
```

## Border radius

```
rounded-sm   2px    minor elements
rounded      4px    inputs
rounded-md   6px    buttons, small cards
rounded-lg   8px    cards
rounded-xl   12px   large feature cards
rounded-2xl  16px   hero cards, feature blocks
rounded-full        pills, dots, profile images
```

## Component patterns (utility classes from globals.css)

These are pre-built. Use them directly. Don't recreate.

### `.cc-card`
Standard elevated card. Paper background, subtle border, medium shadow.

### `.cc-hero-card`
Hero section card with the warm papaya glow shadow.

### `.cc-feature-card`
Cards that lift on hover. Used in services grids, tool grids.
Hover: lifts 4px, border becomes papaya, shadow expands.

### `.cc-link`
Underline-grow link effect. The underline animates from 0 to 100%
width on hover.

### `.cc-mask`
Mask gradient on left/right edges. Used on horizontal tickers so
they fade in/out instead of cutting hard.

### `.cc-glow-warm` and `.cc-glow-canyon`
Radial gradient backgrounds. Used as decorative layers behind hero
sections or section openers.

### `.cc-grid-lines`
80×80 grid pattern in subtle corbeau. Used as decorative background
on sections that need texture (e.g. AI capabilities).

### `.cc-grain`
A fixed-position grain overlay across the whole viewport.
6% opacity, multiply blend. Adds analog texture. Optional.
Place once near the root layout if used.

### `.cc-mono`, `.cc-display`, `.cc-num`
Font family overrides. Apply when needed.

## Buttons

### Primary button
Background `--cc-accent`, white text, `--radius-md`, hover `--cc-accent-hover`.

### Secondary button
Transparent background, primary text, border `--cc-card-border`,
hover background `--cc-surface`.

### Tertiary / link button
Use `.cc-link` on a plain anchor.

## Animations

Pre-defined keyframes. Don't write custom unless absolutely necessary.

```
.cc-ticker      → horizontal scroll, 30s loop. Logo walls, achievement strips.
.cc-pulse-dot   → live indicator pulse. Green dot on case studies.
.cc-bar         → bar grow-in for charts and progress.
.cc-scan-line   → horizontal scan line. Used on dashboard mockups.
.cc-fade-row    → 0.6s fade-up. Use on staggered list items.
.cc-cursor      → blinking cursor. For terminal-style displays.
```

Hover transitions: 150-300ms ease-out. No spring physics. No bouncing.
Page transitions: none (Next.js default).
Scroll-triggered animations: use sparingly. The site reads on scan,
not on scroll.

## Selection style
Highlighting text shows papaya tint. Brand reinforcement.

## Mobile considerations

- Reduce hero font sizes by ~40% (text-7xl → text-4xl)
- Stack horizontal grids vertically
- Reduce section padding by one step (py-24 → py-16)
- Hide tickers on mobile (cc-mask doesn't render well on narrow screens)
- Lift `.cc-grain` on mobile — too noisy on small screens

## What NOT to do

- Don't introduce new colors. Every color you need is already a token.
- Don't use Tailwind's default colors (blue-500, red-600, gray-400)
  unless you have a specific reason. Use the brand tokens.
- Don't add new fonts. Three families is enough.
- Don't write custom shadows. Use --cc-shadow-* tokens.
- Don't add scroll animations beyond the pre-defined keyframes.
- Don't use border-radius greater than 16px on cards.
- Don't reduce contrast below WCAG AA on text.
