# Accuracy log: SAP product pages

Batch 1 (accuracy only), 9 Dec 2026. Rules: `accuracy-batch-rules.md`. Findings and dated facts: `expertise-review-sap-products.md`. Anecdote check against `client-list.md`.

Every change below was made in `en.mdx` and in the same place in all 16 translations (ar, de, el, es, fr, hi, hr, it, ja, ko, nl, pt, ru, tr, zh, zh-TW). Replacement sentences were written in each language by the agent. No native speaker has reviewed them. No `*.raw.mdx` file, heading count, FAQ, table, custom tag, URL, slug or frontmatter value was changed.

Link removals keep the words and drop only the link. They follow rule 4 (link text has nothing to do with the target). Links that are loosely related were left alone (listed at the end).

Check: `node scripts/check-translation.mjs <locale> --pages s4hana rise-with-sap grow-with-sap sap-modules business-one` passes 5/5 for all 16 locales. There are three warnings, all on FAQ headings this batch did not touch: it, nl and tr `grow-with-sap` "possible English left" on "### 2. ... GROW with SAP ... RISE with SAP?" (product names).

## 1. /sap-implementation/s4hana/ (10 changes)

1. Before: "Then there's **RISE with SAP**. It's a cloud model, but bundled with tools and services."
   After: "Then there's **RISE with SAP**. It's a commercial offer that bundles the cloud ERP, private or public edition, with tools and services."
   Reason: RISE is a commercial offer that can sit on either edition. It is not a fourth deployment option. Source: review §1; SAP RISE pages cited on the RISE page.
2. Before (FAQ 3): "HANA stands for **High-Performance Analytic Appliance**."
   After: "HANA originally stood for **High-Performance Analytic Appliance**. SAP no longer uses that expansion."
   Reason: this is the historical backronym, so the page now marks it as history. Source: review §1.
3. Link removed: "cloud is fast and managed by SAP" → `/sap-implementation/grow-with-sap/`. Reason: the link mixes up the edition (public cloud) with the GROW offer (review §1).
4. Link removed: "changes mean for the business" → `/sap-implementation/grow-with-sap/`. Reason: the text has nothing to do with the target.
5. Link removed: "data migration plan" → `/sap-job-description-generator/`. Reason: broken link named in review §1.
6. Link removed: "Selective data transition" → `/sap-clean-core-strategy-what-it-means-for-your-business/`. Reason: broken link named in review §1. The bold is kept.
7. Link removed: "SAP implementation" (FAQ intro) → `/sap-job-description-generator/`. Reason: the text has nothing to do with the target.
8. Link removed: "real-time analytics" (FAQ 6) → `/sap-ariba-your-2025-guide-to-sourcing-supplier-management/`. Reason: the text has nothing to do with the target.
9. Link removed: "ERP system" (FAQ 7) → `/sap-job-description-generator/`. Reason: the text has nothing to do with the target.
10. Link removed: FAQ 8, where the whole answer was one link to `/ecc-to-s4hana-migration/`. Reason: named in review §1. The answer text and bold are unchanged.

## 2. /sap-implementation/rise-with-sap/ (0 changes)

The review found no wrong statement that the batch rules allow me to fix here. All open items are questions for Noel (below).

## 3. /sap-implementation/grow-with-sap/ (40 changes)

1. Before (card 6 bullet): "Quarterly feature updates"
   After: "Two major releases a year, in February and August"
   Reason: Public Edition has had two major releases a year since 2022. Source: SAP Learning and the SAP Community upgrade FAQ (review §3).
2. Heading before: "Implementation Methodology Under RISE with SAP"
   After: "Implementation Methodology Under GROW with SAP"
   Reason: the heading names the wrong offer. The section describes GROW. Changed in all 17 files.
3. Heading before: "Handling Integrations with RISE with SAP"
   After: "Handling Integrations with GROW with SAP"
   Reason: same as item 2.
4. Heading before: "Post-Go-Live Support and Optimization for RISE with SAP"
   After: "Post-Go-Live Support and Optimization for GROW with SAP"
   Reason: same as item 2.
5. Before (FAQ 2 bullet): "**RISE** = customizable, strategic, broader transformation"
   After: "**RISE** = strategic, broader transformation"
   Reason: RISE can run on the public edition, so "customizable" is wrong as a property of RISE (review §3).
6. Deleted (hosting paragraph): "But from what I've seen, companies still care who's hosting. One client preferred Azure just because their IT team was already familiar with it. Another leaned toward SAP's own infrastructure to avoid third-party complexity. Neither choice was wrong. Just different priorities."
   Kept: "The experience is meant to be consistent no matter the provider, since SAP handles operations across the board."
   Reason: an unnamed client story that client-list.md does not support. It also implies that Public Edition customers choose the hyperscaler, which the review doubts.
7. Deleted (post-go-live section): the whole "**For example**, one client went live on time but kept getting internal tickets ... A targeted refresher fixed it within days." paragraph.
   Reason: an unnamed client story that client-list.md does not support.
8. to 40. Links removed (text kept). In each case the link text has nothing to do with the target:
   1. "growing" → `/sap-cpi/`
   2. "SAP handles operations" → `/sap-ariba-your-2025-guide-to-sourcing-supplier-management/`
   3. "SAP's own infrastructure" → Ariba guide (this sentence was then deleted with item 6)
   4. "subscription model makes costs" → `/sap-testing-validation-tools-comparison/`
   5. "preconfigured best-practice processes" → `/erp-modernization-sap-servicenow/`
   6. "SAP" (in "SAP BTP") → Ariba guide
   7. "AI to reduce manual tasks" → testing tools comparison
   8. "GROW with SAP" (card 1) → `/my-journey-with-customer-information-solutions-defense/`
   9. "Simplified budgeting and planning" → testing tools comparison
   10. "low-code tools" → `/write-for-us-lets-share-our-experiences/`
   11. "ERP system" → `/ai-governance-services/`
   12. "SAP S/4HANA Cloud" → `/sap-implementation/sap-integration-platforms/`
   13. "SAP Activate" → `/sap-project-scope-template-management-and-control/`
   14. "SAP" (in "SAP BTP") → Ariba guide
   15. "SAP Business Technology Platform" (credits bullet) → testing tools comparison
   16. "thrive with standardized" → Ariba guide
   17. "GROW with SAP" → `/what-consultants-actually-do-beyond-using-buzzwords/`
   18. "processes may not cover niche industries" → `/contributions-sap-experts-industry-professionals/`
   19. "teams will need time to adapt" → `/top-skills-engineers-need-to-succeed-in-consulting/`
   20. "SAP S/4HANA" (licence card) → `/sap-sd-sales-and-distribution/`
   21. "SAP Activate is included for structured project" → `/structured-thinking-problem-solving/`
   22. "SAP implementation" → `/sap-job-description-generator/`
   23. "structured framework" → `/simple-consulting-frameworks-explained/`
   24. "data migration" → `/simplify-your-business-with-erp-ai-tools/`
   25. "SAP and digital transformation" → `/sap-implementation/sap-for-aviation/`
   26. "project without really planning" → `/sap-implementation/business-one/`
   27. "SAP Integration" → `/sap-implementation/rise-with-sap/`
   28. "data" → `/sap-implementation/s4hana/`
   29. "SAP implementation" (FAQ intro) → `/sap-implementation/for-manufacturing/`
   30. "ERP system" (FAQ 1) → `/sap-job-description-generator/`
   31. "SAP Activate Project Manager" (FAQ 5) → `/sap-implementation/for-manufacturing/`
   32. "SAP Implementation" (cost calculator text) → `/sap-job-description-generator/`
   33. "SAP solution" (solution builder text) → `/sap-implementation/for-retail/`

## 4. /sap-implementation/sap-modules/ (2 changes)

1. Added after the February 2020 paragraph in "Why the ECC dates matter for module planning":
   "In February 2025, SAP added a transition option: customers who move their ECC system to SAP ERP, private edition by the end of 2030 can keep it maintained until the end of 2033 (SAP News, 4 February 2025)."
   Reason: the section gave only the 2020 dates (2027 and 2030). Source: SAP News, 4 Feb 2025, news.sap.com/2025/02/sap-erp-private-edition-transition-option/. I did not add the reported extension to 2035 (Oct 2026), because there is no SAP primary source for it.
2. Deleted (Industry modules): "I remember a utilities project where the client assumed SD would handle their billing. It didn't. Not even close." and "We had to pivot fast to IS-U, which, honestly, should've been part of the discussion from day one."
   Reason: an unnamed client story that client-list.md does not support.

## 5. /sap-implementation/business-one/ (4 changes)

Links removed (text kept). In each case the link text has nothing to do with the target:

1. "benefits that show why SAP Business One" → `/simplify-your-business-with-erp-ai-tools/`
2. "SAP implementation" (FAQ intro) → `/sap-job-description-generator/`
3. "ERP system" (FAQ 1) → `/ai-governance-services/`
4. "SAP S/4HANA" (FAQ 2) → `/sap-sd-sales-and-distribution/`

No wrong product facts were found. "Over 170 countries" is correct (SAP News, Dec 2025).

## Grep check after the batch

1. "IS-U": now appears only in the `experienceSource` frontmatter of sap-modules (all 17 files). See question 8.
2. "Azure": now appears only in the GROW hosting list bullet, in all 17 files.
3. "Quarterly" and its translations: gone from GROW in all 17 files.
4. `## ... RISE with SAP` headings: none left on GROW.
5. `/sap-job-description-generator/` and the Ariba guide: these remain only in the "Tools" cards on s4hana, GROW and B1. There the generator link points at the generator itself.

## Left for Noel (questions, not changed)

1. RISE page: "Across the 21 SAP programmes I have led or rescued". This is not in client-list.md. Is the number right, and can it be published?
2. s4hana, GROW and B1: "With 25 years in SAP and digital transformation". client-list.md says "25+ years in ERP". Keep it, or change it to "25+ years in ERP"?
3. s4hana, GROW, B1 and RISE: "Sometimes I lead from the start. Other times, I'm brought in to steady the ship when things go sideways." This is a career claim, so I left it. The review suggests naming EDGE Group and TII instead.
4. GROW timeline conflict. The GROW page says "4 to 12 weeks". The RISE page (body and FAQ) says GROW programmes "usually take 6 to 9 months". SAP's own launch claim is go-live "in four weeks", which does not contradict the GROW page, so I changed neither. Which figure do you stand behind? The same figure should go on both pages.
5. RISE page: "SAP GROW (still widely called GROW with SAP)". I found no SAP News item on the rename. The SAP Learning course slug linked on the same page does use "sap-grow". Keep it?
6. RISE page: is the quote "a proven methodology, expert guidance, and an agent-led toolchain" still on sap.com (it returned 403 to the reviewer)? Which of the "AI assistants for migration" are released, and which are previews?
7. GROW hosting list (SAP data centres, AWS, Azure, GCP). Public Edition customers do not normally choose the hyperscaler. I left the list and deleted only the story about clients choosing one. Should I verify it against SAP's data centre list, or reword it?
8. sap-modules frontmatter: `experienceSource` still says "Noel's published text on this page (the utilities IS-U project ...)". The rules said not to touch frontmatter in this batch. The IS-U text is now gone, so this field needs updating or confirming. If the IS-U project is real and you can name it, the paragraph can come back.
9. s4hana and RISE: neither page gives ECC dates ("nearing end of support" on s4hana is vague but not wrong). Should the content batch add one dated line: 2027, 2030, and the transition option to 2033?
10. GROW image caption "Created by Noel DCosta". Keep or drop it?

## Noted for later batches (not accuracy, not changed)

1. B1 FAQ 9 "What is the function of SAP S/4HANA?" was pasted from the S/4HANA page. B1 also repeats the "discontinued?" answer after FAQ 11. GROW repeats the career paragraph after FAQ 10.
2. s4hana still has the leftover `.sap-card` CSS line and a duplicated orphan line in Tools.
3. Some links were kept because they are loosely related, but they are weak targets. They should be reviewed in the SEO or link batch:
   1. s4hana: "S/4HANA implementation" and "business processes" → sap-modules.
   2. GROW: "SAP" → implementation guide, "SAP Business Technology Platform" → sap-modules, "workshops" → implementation strategies, "GROW with SAP" → /sap-implementation/, "procurement" → Ariba UAE public sector.
   3. B1: "business processes" and "SAP" → sap-modules, "Project Management" → scope template, "digital transformation" → Noel's story.
