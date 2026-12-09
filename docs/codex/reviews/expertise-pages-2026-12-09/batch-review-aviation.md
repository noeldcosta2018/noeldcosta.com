# Batch review: aviation page rewrite

Date: 10 December 2026. Branch: `content/aviation-rewrite`, from `master` after PR 44.
Approved in chat by Noel: "go ahead" on the page rewrites, aviation first.

Page: `/sap-implementation/sap-for-aviation/` (and the legacy `/sap-for-aviation/` that renders the same content), all 17 languages. Search data, 22 Jan 2025 to 21 May 2026: 279 clicks, translations ranking 7 to 12 (ko, es, ru, ja), CTR under 1%.

## What changed

The English body was rewritten from about 5,400 words of imported WordPress copy to about 1,900 words, then translated into all 16 languages from the new English.

New structure:

1. Opening: who I am to this topic, in two sentences, from sourced Etihad facts.
2. What I did at Etihad, with three LinkedIn recommendations quoted verbatim in English.
3. Where SAP fits in an airline and where it does not: a decision table (the page's one "moment").
4. Route profitability: six CO-PA design decisions.
5. Maintenance and MRO in SAP (S/4HANA Asset Management, HCLTech iMRO/4).
6. Procurement and parts.
7. AI in SAP for airlines, dated December 2026, with what is released.
8. Where airline SAP programmes go wrong.
9. How I can help, with links to the contact page, SAP FI/CO and SAP modules.
10. FAQ (6 questions, FAQPage schema from `<details>`).

Removed: the fear and filler sections, two duplicate module lists, the AI "portfolio" list, the free-tool cards, the "digital aviation transformation" phrases and every unsourced claim.

## Frontmatter log

| Field | Old | New | Reason |
|---|---|---|---|
| h1 (en) | SAP solutions for the aviation industry: efficiency and innovation | SAP for aviation: airline finance, maintenance and route profitability | Says what the page covers; drops "solutions" and "innovation" (VOICE.md) |
| h1 (16 languages) | translation of the old H1 | translation of the new H1 | Same |
| updated | 2026-10-08 | 2026-12-10 | Content changed |
| translationSource | reviewed-en-2026-10 | reviewed-en-2026-12 | New source English |
| title, metaDescription, heroAlt | unchanged in every language | unchanged | Protect ranking; a title test is a separate decision |

`lastReviewed` is not set: Noel has not read the new text yet.

## Sources for every claim about Noel

| Claim | Source |
|---|---|
| Worked with Etihad from 2017 | Mike Papamichael recommendation ("since 2017"), client-list.md |
| Led technical delivery of the SAP Finance Transformation; 18 months, on time, on budget, no major issues | Andrew MacFarlane recommendation |
| Route profitability on SAP, flight-level P&L, 100+ aircraft, 1,000+ weekly flights, $36M direct benefits | `src/components/TrackRecord.tsx` (already public on the homepage), client-list.md |
| Built and ran the SAP Centre of Excellence | client-list.md |
| Reporting on Microsoft tools and RPA | Adam Boukadida recommendation |

The $400M+ figure in client-list.md and the homepage ticker was left out: client-list.md gives no source for it.

## Product facts (checked 10 December 2026)

1. Margin analysis (account-based CO-PA) is the S/4HANA default; costing-based CO-PA remains available in on-premise and private cloud.
2. SAP S/4HANA Asset Management is the current name for Plant Maintenance.
3. HCLTech iMRO/4 (iMRO Digital Core) is an SAP-certified aviation MRO add-on for S/4HANA (expertise review fact 10).
4. SAP Asset Performance Management succeeds SAP Predictive Asset Insights (fact 9).
5. AI statements are kept general and dated, with a note to check each feature against the customer's own edition and release.

## Questions for Noel

1. Is "$36M in direct benefits" right as a result of the route profitability work? It comes from the homepage track record.
2. Can I say you "helped build and run" the Centre of Excellence, or did you lead it?
3. Andrew MacFarlane's title is written as "formerly at Etihad Airways" here, to avoid the open question about his title.
4. Should the English title tag change? It still reads "SAP Solutions for the Aviation Industry: Efficiency & Innovation". CTR is under 1%, so a clearer title is worth testing, but it is an SEO change and needs your yes.

## Checks

1. `check-translation.mjs`: all 16 languages pass with warnings only. The warning is "possible English left" for the three recommendations, kept verbatim in English on purpose.
2. Local number formats: 1.000+ in de, es, el, nl, pt and tr; 1 000+ in ru; 1,000+ elsewhere. No em dashes in any file.
3. el, es and nl keep an existing `metaTitle` that the English does not have, so their search titles do not change.
4. In the translations the English quotes are wrapped in `<span lang="en" dir="ltr">`, so the punctuation sits on the right side in Arabic and screen readers read them as English. Checked on an Arabic phone-width screenshot.
5. `npm run build`: passed.
6. Local production server: the page in all 17 languages at 1440 px, plus English and Arabic at 390 px (19 loads). All 200, no page errors, no sideways scroll, no raw Markdown, 1 table, 3 quotes, 6 FAQ items with FAQPage schema, 9 contents entries, Arabic `dir="rtl"`. The three internal links carry the right language prefix and resolve.
7. Not tested: screen reader, page speed. No native-speaker review of the translations.
