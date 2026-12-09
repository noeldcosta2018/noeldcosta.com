# Batch review: expertise accuracy fixes

Date: 9 December 2026. Branch: `fix/expertise-accuracy` from `origin/master` at `206697fb`. Approved by Noel in chat: "Accuracy fixes first". Rules: `accuracy-batch-rules.md`.

## What changed

16 pages, 272 MDX files (English plus 16 translations each). No code, URL, slug, frontmatter, image or `*.raw.mdx` change. `/sap-implementation/rise-with-sap/` needed nothing in scope.

| Page | Changes | Main fixes |
|---|---:|---|
| /erp-ai-services/ | 14 | Invented money and time figures deleted ($50K+ a month, $100K+, 20+ hours, $10K to $100K); 9 links to unrelated posts unlinked |
| /erp-ai-tech-consulting-advisory/ | 1 | Licensing line: SAP cloud ERP measured in FUE; Oracle Fusion priced per user |
| /supporting-your-business/ | 1 | FAQ: Success by Design is Microsoft's current guidance; the six phases are SAP Activate's |
| /sap-implementation/ | 2 | FAQ: ASAP five phases named as the older method, Activate's six phases given; "40 percent" marked as an example |
| /system-implementation-sap/ | 1 | SAP Cloud ERP and SAP Cloud ERP Private naming |
| /sap-implementation/s4hana/ | 10 | RISE described as a commercial offer, not a deployment option; 8 unrelated links unlinked |
| /sap-implementation/grow-with-sap/ | 40 | Two releases a year (Feb and Aug); three headings that said RISE now say GROW; two invented client stories deleted; 33 unrelated links unlinked |
| /sap-implementation/sap-modules/ | 2 | ECC transition option to 2033 added; IS-U story deleted |
| /sap-implementation/business-one/ | 4 | Unrelated links unlinked |
| /sap-implementation/sap-integration-platforms/ | 20 | PI/PO maintenance ends 31 Dec 2027 (paid extended to 2030); Digital Access counts document creation only; DAAP ended; unsourced prices deleted; Boomi naming; Data Intelligence no new sales |
| /sap-implementation/sap-for-aviation/ | 15 | Etihad claims limited to the sourced FI/CO scope; invented quotes deleted; SAP TM and HCM no longer shown running flight ops; iMRO/4, Engagement Cloud naming |
| /sap-implementation/for-manufacturing/ | 14 | SAP Digital Manufacturing naming; ME/MII 2027 date; SAP IoT marked retired; anecdotes deleted |
| /sap-implementation/for-retail/ | 26 | Fabricated case-study block deleted; invented stories and brand claims deleted; POS, F&R, warranty, Engagement Cloud corrected |
| /sap-analytics-cloud/ | 4 | $180k and automotive examples deleted; "negotiated range" column removed |
| /erp-for-small-business-ai-automation/ | about 20 | Sarah, Mike, Lisa stories deleted; 75% and 95% deleted; conflicting cost figures deleted; 6 unrelated links unlinked |
| /ai-governance-services/ | 23 | Unrelated links unlinked; the page states no regulation dates, so none changed |

Full before and after for every change: `accuracy-log-hubs.md`, `accuracy-log-sap-products.md`, `accuracy-log-industry.md`, `accuracy-log-data-ai.md`.

## One correction during review

An agent replaced "Business Data Cloud combines Datasphere, SAC, BW private cloud edition and SAP Databricks" with "SAP Databricks followed later in 2025". That was wrong: SAP Databricks was part of the 13 Feb 2025 launch and became generally available on AWS on 30 Apr 2025. The original line is restored in all 17 locales.

## Checks

1. `check-translation.mjs`: 16/16 pages and the SAC post pass in all 16 locales. Remaining warnings existed before the batch.
2. Grep across all locales: none of the deleted figures, names or stories remain.
3. No em dashes added. No `*.raw.mdx` touched.
4. `npm run build`: passed.
5. Local production server, 1440 px: all 16 pages in English, Arabic and Japanese (48 loads) return 200 with no page errors, no sideways scroll, no raw Markdown, and none of the deleted strings in the HTML. Arabic renders `lang="ar" dir="rtl"`.
6. Viewed /erp-ai-services/ and /sap-implementation/for-retail/ screenshots: sections close up cleanly where text was removed.
7. Not tested: phone size, screen reader, page speed. The change is text only.

## Not done in this batch

Voice, slop, length, Title Case headings, stock images and the page design. Those are the next batches.

Translations of the new sentences were written by Claude. No native speaker has reviewed them.

## Questions for Noel

These are claims about Noel's own work. They were left on the pages.

1. "Most of my AI work has been for public sector, aviation, defence and retail": is retail right? The line is on the homepage, the expertise hub and the AI projects page.
2. Deloitte, IBM, Accenture, Dell, Covansys on the advisory page: did you work for or with each?
3. "Fortune 500 clients": P&G and Pepsi are marked "confirm" in client-list.md.
4. Are the 90-minute session, the four-week advisory and the monthly retainer current offers?
5. Andrew MacFarlane: Chief Investment Officer or CIO at Etihad?
6. The press list on /system-implementation-sap/: please send links.
7. "I started in manufacturing" versus EY Internal Audit.
8. "You'll have my mobile number": keep?
9. "I've helped teams move from Oracle or Microsoft to SAP": which programmes?
10. "21 SAP programmes I have led or rescued" on the RISE page.
11. "25 years in SAP" on several pages versus "25+ years in ERP" in client-list.md.
12. GROW timeline: 4 to 12 weeks (GROW page) or 6 to 9 months (RISE page)?
13. SAC reference prices and "projects double": keep?
