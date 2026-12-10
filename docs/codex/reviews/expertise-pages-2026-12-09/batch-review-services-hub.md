# Batch review: ERP and AI services hub

Date: 10 December 2026. Branch: `content/services-hub`, from `master` after PR 45.
Approved in chat by Noel: "Go ahead", after he flagged that the `#oracle`, `#microsoft` and `#servicenow` sections on /erp-ai-services/ still looked bad.

Page: `/erp-ai-services/` in all 17 languages. Search data: 6 clicks in English, 8 across translations (expertise-review-hubs.md). Low risk.

## What changed

1. **Old WordPress sales section removed** in all 17 languages. It held Title Case headings ("Don't Let ERP and AI Problems Destroy Your Business"), fear copy, three-bullet lists, links to unrelated articles, and unsupported figures ($50K, $100K, 20+ hours) flagged in the hub review. The page is now a routing hub: three areas and their cards. The contents rail drops from 16 entries to 3.
2. **Oracle card** rewritten from client-list.md: the Oracle E-Business Suite to Fusion Cloud move, migration strategy, target architecture, programme oversight, the Digital Executive Advisor role at the UAE Department of Government Enablement, 84 entities, and the SAP and Oracle landscape around it.
3. **Microsoft card** rewritten from client-list.md and Adam Boukadida's recommendation: Dynamics delivery with Sure Step, Microsoft reporting and RPA alongside SAP at Etihad, and the DXC Managing Partner role across the Middle East and Africa (SAP, Oracle and Microsoft practices). "Dynamics 365" changed to "Dynamics", because client-list.md names Dynamics without the version.
4. **ServiceNow card** text unchanged (Noel's own wording, 8 October 2026).
5. **Proof line** added to SAP, Oracle and Microsoft: a small muted line under a hairline at the card foot, naming client and scale. This replaces the circled "84 government entities", whose hand-drawn circle had been removed and left 6 px gaps on each side.
6. Cards are flex columns, so the link sits under the text and the proof line pins to the foot.

## Frontmatter log

| Field | Old | New | Reason |
|---|---|---|---|
| metaDescription (en) | ERP and AI services: AI strategy and use cases, small business ERP, SAP implementation support, business case tools, consulting careers and AI governance. | My ERP and AI work in one place: SAP, Oracle, Microsoft and ServiceNow, data on Databricks, Snowflake and SAP, and enterprise AI. | The old text described the removed sections. It also shows as the on-page lede. |
| metaDescription (16 languages) | translation of the old text | translation of the new text | Same |
| updated | 2026-12-04 (en) | 2026-12-10 | Content changed |
| title, h1 | unchanged | unchanged | |

No URL, anchor, menu link, canonical, hreflang or sitemap change. The `#oracle`, `#microsoft` and `#servicenow` anchors still exist.

## Sources

| Claim | Source |
|---|---|
| Digital Executive Advisor, Department of Government Enablement, 84 entities, EBS to Fusion Cloud strategy, SAP and Oracle landscape | client-list.md, section 5 |
| Managing Partner, DXC, MEA, SAP, Oracle and Microsoft practices | client-list.md, section 4 |
| Microsoft Dynamics with Sure Step | client-list.md, platforms and methodologies |
| Etihad finance roadmap with Microsoft reporting and RPA | Adam Boukadida recommendation |
| Etihad SAP Finance Transformation, 18 months | Andrew MacFarlane recommendation |

## Questions for Noel

1. client-list.md marks the Department of Government Enablement period and modules "TODO verify". Is "advised on this move across 84 government entities" still the right wording?
2. Should the Microsoft card link anywhere? There is no Microsoft page; the nearest are the data migration estimator and "Databricks vs Microsoft Fabric". I left it without a link.
3. ServiceNow has no sourced client. Is there one you can name?

## Checks

1. Translations: the six new strings (meta description, two card texts, three proof lines) were translated into 16 languages by one helper agent and applied to `src/i18n/locales/*.json` and the page frontmatter. The three old strings were removed from the locale files and from `src/i18n/vocabulary.json`, and the five new card strings were added there. The department name is translated in es, ar, zh and zh-TW and kept in English elsewhere.
2. `check-translation.mjs`: all 16 languages OK. `check-i18n.mjs`: 976 of 976 strings in every language; the remaining warnings were there before this batch.
3. `eslint` on ExpertiseAreas.tsx: clean. `npm run build`: passed, twice. The second build followed one change: the proof line moved from the mono font to the body font, because the mono font has no Arabic or CJK glyphs.
4. Local production server: the page in all 17 languages at 1440 px, plus English and Arabic at 390 px (19 loads). All 200, no page errors, no sideways scroll, the `#sap`, `#oracle`, `#microsoft` and `#servicenow` anchors present, 3 proof lines, 3 contents entries, no old prose, Arabic `dir="rtl"`. Checked by screenshot: English desktop and Arabic phone.
5. Not tested: screen reader, page speed. No native-speaker review of the translations.

## Follow-up: Noel's answers (10 December 2026)

1. Department of Government Enablement wording: confirmed correct. Recorded in client-list.md, section 5.
2. Microsoft card link: Noel wants a Microsoft services page like the SAP one. That page needs a new URL and sourced content, so it is a separate batch and needs his decisions first. No link added yet.
3. ServiceNow client: an oil company in Nigeria with SAP and ServiceNow integration. Added to client-list.md (client unnamed) and to the ServiceNow card as a proof line, "Oil company in Nigeria: SAP and ServiceNow integration", in all 17 languages (translations written by Claude, not reviewed by native speakers).
