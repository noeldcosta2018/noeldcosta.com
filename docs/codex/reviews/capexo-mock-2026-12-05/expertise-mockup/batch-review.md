# Homepage: "What I work on" built from Noel's mockup

Date: 7 December 2026. Branch `design/expertise-editorial`.

## Request

Noel sent a mockup of the Enterprise applications area: "for the section what I
work on. this is what the design should look like."

## What changed

- Each of the three areas follows the mockup: area name with the last word in
  bold, large headline, one sentence, underlined link with an orange arrow, wide
  picture, four ruled lines, then the platforms under a rule.
- Enterprise applications uses the mockup's wording exactly.
- Data and analytics and AI had no mockup. Their headlines, sentences and short
  lines are new, written to the same pattern from the facts already in the
  section. Noel has not reviewed them yet.
- The mockup has no "How I help" label and no example line, so both are gone.
  The removed examples were: adviser on a move to Oracle Fusion for 84 government
  entities, the SAP centre of excellence at a national airline, and a private AI
  assistant for government staff. The first two are still in Programmes.
- The fade-in and the sticky left column are gone from this section.
- The section title, the "All expertise" link, AI projects and Recommendations
  are unchanged. Link addresses are unchanged.
- The new text is translated into all 16 other languages and the unused strings
  are removed.

## Pictures

Generated with Higgsfield (`gpt_image_2_6`, 21:9), then cropped and graded to the
neutral tone of the mockup. Brief for all three: still life on dark stone, matte
paper, polished steel, one orange pencil, low side light, no people, no lettering,
no logos.

- `area-apps`: a process map in a ring binder, one step circled in orange. The
  picture in the mockup had garbled lettering and was about 1000px wide, so this
  is a new one of the same scene.
- `area-data`: a bar in a chart linked by hand to a row in a ledger.
- `area-ai`: twelve idea cards, two pulled out and ticked.

## Conflicts recorded

- `DESIGN_SYSTEM.md` described the previous layout of this section. It is updated.
- The headlines (up to 57px) are larger than the section title (42px), as a
  result of the mockup.

## Checks

Run against the production build:

- Type check, lint on `src/components/home`, the translation check and the build pass.
- No sideways scroll, clipped text or page errors in 17 runs: English at 1440
  (mixed, light, dark), 1024, 768 and 390; Arabic and German on desktop and phone
  sizes; Japanese, French, Hindi and Chinese at 1440; Russian and Greek at 390.
- The Enterprise applications headline breaks into the same three lines as the mockup at 1440.

## Not verified

- No native speaker has reviewed the new translations.
- Page speed, a physical phone and a screen reader.
