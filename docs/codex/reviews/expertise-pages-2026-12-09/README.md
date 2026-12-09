# Expertise pages: expert review and unslop plan

Date: 9 December 2026. Scope: every page the site classes as Expertise (`src/data/page-sections.json`), 17 unique URLs, each live in 17 languages. Read-only review; nothing on the site has changed.

Detail files in this folder:

- `expertise-review-hubs.md`: /erp-ai-services/, /erp-ai-tech-consulting-advisory/, /supporting-your-business/, /sap-implementation/, /system-implementation-sap/
- `expertise-review-sap-products.md`: S/4HANA, RISE, GROW, SAP modules, Business One
- `expertise-review-industry.md`: integration platforms, aviation, manufacturing, retail
- `expertise-review-data-ai.md`: SAP Analytics Cloud, ERP for small business, AI governance services
- `expertise-design-audit.md`: the unslop design audit

Search figures are Search Console clicks across all languages, 22 Jan 2025 to 21 May 2026.

## Verdict per page

| Page | Clicks | Verdict | Worst problem |
|---|---:|---|---|
| /sap-implementation/sap-modules/ | 418 | Keep, polish | ECC dates stop at 2020; unsourced IS-U anecdote |
| /sap-analytics-cloud/ | 369 | Keep, polish | Missing 2026 planning news; three unconfirmed examples |
| /sap-implementation/sap-for-aviation/ | 279 | Rewrite, about 2,000 words | Etihad maintenance and S/4HANA claims not in client-list.md; two invented quotes |
| /sap-implementation/for-retail/ | 104 | Cut to about 1,500 words | Fabricated case numbers (28%, 42%, "12 minutes to 3 seconds"); invented UAE grocer |
| /sap-implementation/for-manufacturing/ | 100 | Cut to about 1,500 words | Duplicate sections; SAP ME/MII presented as current; "SAP MES" is not a product |
| /sap-implementation/sap-integration-platforms/ | 91 | Rewrite, about 1,800 words | Says there is "no forced switch" from PI/PO (maintenance ends 31 Dec 2027); indirect access wrong |
| /sap-implementation/rise-with-sap/ | 70 | Keep, polish | "21 programmes" unsourced; old RISE naming |
| /sap-implementation/business-one/ | 65 | Rewrite as short decision page | No versions or database facts; FAQ pasted from S/4HANA |
| /erp-for-small-business-ai-automation/ | 34 | Rewrite or merge candidate | Almost no AI; four different cost figures; invented "Sarah, Mike, Lisa" stories |
| /sap-implementation/ | 27 | Keep, polish | Title in capitals; "X, not Y" lines; FAQ says 5 phases (Activate has 6) |
| /sap-implementation/grow-with-sap/ | 24 | Rewrite, shorter | "Quarterly updates" wrong (two releases a year); headings say RISE |
| /system-implementation-sap/ | 20 | Keep, retitle | Competes with /sap-implementation/ |
| /sap-implementation/s4hana/ | 10 | Rewrite | No ECC 2027/2030/2033 dates; RISE listed as a deployment option |
| /erp-ai-services/ | 8 | Rewrite lower half | Invented money figures ($50K+ a month, $100K+); fear sections; links to an unrelated BTP post |
| /erp-ai-tech-consulting-advisory/ | 4 | Keep, polish | Names Deloitte, IBM, Accenture, Dell, Covansys without client-list.md support |
| /ai-governance-services/ | n/a | Rewrite | No ISO 42001, no GCC rules, EU AI Act dates out of date (Digital Omnibus moved high-risk to 2 Dec 2027) |
| /supporting-your-business/ | 0 | Merge candidate into advisory page | Repeats advisory FAQ almost word for word |

## Fix first, before any redesign

These are accuracy and trust problems on live pages in 17 languages.

1. Remove fabricated numbers and stories: retail case results, the UAE grocer, "Sarah, Mike, Lisa", the money figures on /erp-ai-services/.
2. Remove or confirm the Etihad claims on the aviation page.
3. Fix wrong facts: PI/PO end of maintenance, indirect access, GROW release cadence, ECC dates, EU AI Act dates.
4. Fix broken internal links (anchors pointing to /sap-btp-cockpit-issues/ and the Ariba guide).

## Design direction (unslop)

- **Product.** Noel's advisory pages: what he does on each platform or industry, written for a CIO or CFO deciding whether to call him.
- **Character.** Plain, exact, senior.
- **World.** Programme paperwork: steering-committee packs, phase plans, decision logs, the finance close calendar.
- **Moments.** One per page, built in code: a dated timeline or a decision table that a CIO would keep (ECC maintenance dates, PI/PO 2027, EU AI Act dates, the six Activate phases). Real photos of Noel only.
- **Signature.** A small mono line under product facts: "Checked 9 Dec 2026, source: SAP News". Shows the facts are current.

Template changes, shared by all 17 pages:

1. Sentence-case titles, then remove the forced capitals on the banner (`nd-theme.css:1112`).
2. Banner gets a lede and the page's moment, so the right half is not empty.
3. Remove the 9-10 generated stock images per Tier B page and the images with text baked in.
4. Remove the 3 px hover nudge on the contents rail.
5. One body pattern: short intro, what I do here, the moment, sourced proof, related guides, FAQ.

## Questions for Noel

1. Which SAP modules were in scope at Etihad? Was there plant maintenance or S/4HANA work?
2. Any manufacturing or retail client you can name? (Etoile is marked "confirm scope".)
3. Did you work for or with Deloitte, IBM, Accenture, Dell and Covansys? In what role?
4. The image `Noel-Local-SEO-...webp` on /ai-governance-services/ shows a man like you before a crowd. Real photo or generated?
5. "I started in manufacturing": client-list.md says EY Internal Audit. Which is right?
6. "21 SAP programmes I have led or rescued": keep, change or remove?
7. The IS-U utilities project, the client who preferred Azure, the $180k supplier example, the automotive client: real?

## Proposed batches

One page or one concern per batch, as AGENTS.md requires. Each English change is carried into the 16 translations.

1. Accuracy batch: the "fix first" list, all languages. No design change.
2. Template batch: banner, rail, image removal, shared body styles.
3. Page rewrites, one per batch, highest traffic first: aviation, retail, manufacturing, integration, then the rest.
