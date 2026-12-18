---
version: alpha
name: noeldcosta-stripe
description: noeldcosta.com in the Stripe design language from getdesign.md (stripe/design-md, fetched 18 December 2026), adapted the way cyberverto.com was. White canvas, deep navy ink, cool off-white bands, thin display type, one accent, a moving colour ribbon behind the hero, and real screens of the work. Noel's orange stays the action colour and the ND mark stays. Poppins replaces Stripe's licensed Sohne (Noel, 18 December 2026).

colors:
  primary: "#d44400"        # Noel's orange, darkened so white text passes AA (4.5:1). Replaces Stripe indigo.
  primary-hover: "#b53a00"
  primary-press: "#963000"
  primary-soft: "#fff1e8"
  brand-dark-900: "#0d1b2e"  # navy band, featured panels, dark product shells
  ink: "#0d253d"
  ink-secondary: "#273951"
  ink-mute: "#5b6b82"
  on-primary: "#ffffff"
  canvas: "#ffffff"
  canvas-soft: "#f6f9fc"
  canvas-cream: "#f7efe4"
  hairline: "#e3e8ee"        # table rows and inputs only
  hairline-input: "#a8c3de"

typography:
  family: "Poppins, system-ui, -apple-system, sans-serif"
  display-xxl: { fontSize: 56px, fontWeight: 300, lineHeight: 1.08 }
  display-xl:  { fontSize: 48px, fontWeight: 300, lineHeight: 1.15 }
  display-lg:  { fontSize: 32px, fontWeight: 300, lineHeight: 1.15 }
  display-md:  { fontSize: 26px, fontWeight: 300, lineHeight: 1.2 }
  heading-md:  { fontSize: 20px, fontWeight: 400, lineHeight: 1.4 }
  body-lg:     { fontSize: 17px, fontWeight: 300, lineHeight: 1.6 }
  body-md:     { fontSize: 15px, fontWeight: 300, lineHeight: 1.6 }
  button:      { fontSize: 15px, fontWeight: 500, lineHeight: 1.0 }
  caption:     { fontSize: 13px, fontWeight: 400, lineHeight: 1.45, fontFeature: tnum }

rounded:
  button: 4px
  input: 6px
  card: 12px
  media: 16px

spacing: { base: 8px, section: 96px, section-mobile: 64px, card: 32px }

elevation:
  level-1: "0 1px 3px rgba(0,55,112,0.08)"
  level-2: "0 8px 24px rgba(0,55,112,0.08), 0 2px 6px rgba(0,55,112,0.04)"
---

## How this file differs from Stripe's

The source is Stripe's DESIGN.md from getdesign.md. These changes are deliberate and win over the source:

1. **Accent.** Noel's orange (`primary`) instead of Stripe indigo. One filled orange button per band.
2. **Font.** Poppins (Noel's choice, as on cyberverto.com). Headings at 300, body at 300 or 400, buttons at 500. Arabic keeps IBM Plex Sans Arabic.
3. **No negative letter-spacing** anywhere (Noel's design rules). Stripe tightens display type; this site does not.
4. **Buttons have 4px corners**, as on the live Stripe site and cyberverto.com, not pills.
5. **No bordered cards.** Cards separate by surface and the level-1 or level-2 shadow. Hairlines stay only in tables and form inputs.
6. **No eyebrows, tags, pills, section numbers, all-caps labels or full stops in headings** (Noel's standing rules).
7. **The ribbon replaces the mesh.** Behind the homepage hero, a slow WebGL colour ribbon (our own code, first written for cyberverto.com) in orange, coral, pink and lilac. Inner pages use a quiet canvas-soft banner. No CSS gradient bands behind text.
8. No Stripe name, logo, image, copy or code is used.

## Rules of use

- Canvas white for reading; `canvas-soft` bands to separate sections; one `brand-dark-900` navy band per page at most (the closing call to action).
- Text is `ink` navy. Secondary text `ink-secondary`, captions `ink-mute`. Orange is for buttons and links, never body text.
- Numbers and money use tabular figures.
- Show the work: Noel's real photos, real screens of his tools and the existing diagrams. No generated people.
- Motion explains or adds atmosphere quietly. Respect `prefers-reduced-motion` in code.
