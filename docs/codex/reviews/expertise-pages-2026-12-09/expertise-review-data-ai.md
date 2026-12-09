# Expertise review: data and AI pages (read only)

Reviewed 9 Dec 2026. Nothing in the repo was edited.

**Search evidence:** `_docs/references/priority-urls.md` and `search-console-findings.md` cover Search Console for the 16 months ending May 2026 (export dated 2026-05-24). The figures below are clicks and impressions added up across all language versions.

| URL | Rank | Clicks | Impr. | Langs |
|---|---|---|---|---|
| /sap-analytics-cloud/ | 28 | 369 | 90,338 | 9 |
| /erp-for-small-business-ai-automation/ | 80 | 34 | 18,193 | 7 |
| /ai-governance-services/ | 108 | 10 | 3,734 | 5 |
| /ai-governance-framework/ (redirects to services) | 118 | 4 | 1,270 | 2 |
| /erp-ai-services/ | 109 | 8 | 960 | 3 |
| Neighbours: /ai-risk-management-framework-a-step-by-step-guide-for-2025/ | 25 | 398 | 80,518 | 14 |
| /ai-governance-framework-guide-building-a-responsible-ai-plan/ | 49 | 218 | 49,409 | 12 |
| /ai-governance-in-sap-implementations-compliance-security/ | 68 | 82 | 19,429 | 9 |
| /best-erp-software-small-business-a-real-world-guide-for-2025/ | 42 | 254 | 82,761 | 12 |
| /best-erp-for-small-business-operations/ | 79 | 36 | 15,000 | 6 |
| /sap-bpc-features-deployment-best-practice-guide/ | 34 | 315 | 66,887 | 10 |

All URLs stay. Translations exist, so any rewrite has to be carried into every locale or held back.

---

## 1. /sap-analytics-cloud/ (post)

**Job:** help a CFO or CIO who runs SAP decide whether SAC fits, what it costs and how to avoid drifting back to Excel. **It mostly does this job.** It is the best of the three pages: it has a clear answer first, an honest "wrong choice if" line, a stack diagram, a comparison table and an implementation order.

**Verdict:** keep and polish.

**Accuracy**
- "SAP launched Business Data Cloud in February 2025. It combines Datasphere, SAC, BW private cloud edition and SAP Databricks." This is broadly right. BDC was announced 13 Feb 2025 ([SAP News, Feb 2025](https://news.sap.com/2025/02/sap-databricks-open-bold-new-era-data-ai/)). SAP's product page also lists HANA Cloud and Master Data Governance. SAP Databricks was not in the first controlled release ([Capgemini analysis, 2025](https://www.capgemini.com/gb-en/insights/expert-perspectives/sap-business-data-cloud-rebrand-or-game-changer/)). Suggested text: "SAP Databricks followed later in 2025."
- "Just Ask feature became generally available in early 2024". This is correct (Q1 2024, [SAP generative AI for SAC page](https://www.sap.com/uk/products/data-cloud/cloud-analytics/features/generative-ai.html)).
- "Joule now answers analytical questions inside SAC". The capability is real: Joule analytical insights builds on Just Ask. The page leaves out the condition that it needs Joule Base or AI Units, and SAP's regional pages disagree on whether it costs extra ([SAP Joule analytical insights](https://www.sap.com/products/technology-platform/joule-analytical-insights-feature.html)). Add a licensing caveat.
- **Missing, and stale for an "Updated Oct 2026" page:** SAP announced **SAP Enterprise Planning** at Sapphire in May 2026. It is built on BDC data products and SAC, embeds Joule Agents, and general availability is expected in Q3 2026 ([Constellation Research, May 2026](https://www.constellationr.com/insights/news/sap-sapphire-2026-sap-makes-its-case-it-should-your-autonomous-enterprise-platform)). A CFO reading about SAC planning needs this. Confirm the GA status before you add it.
- "Datasphere replaced Data Warehouse Cloud in March 2023". This is correct.
- Prices ($36 for BI, $147 for planning, $22 for viewer, plus the "negotiated range") are Noel's figures from 2025. The frontmatter already says they "need confirming". The negotiated ranges and the $50k–200k implementation band have no source. Label them as Noel's estimates, or drop the negotiated column.
- Date mismatch: the page shows "Updated Oct 7, 2026" and "Reviewed May 21, 2026" together.

**Unsupported claims (none of these are in client-list.md):**
- The "global distribution company … 40 suppliers … saved over $180,000 in penalties" example.
- "a mid-size company in the automotive space".
- "One client brought its SAC cost down significantly".

The experienceSource says these come from Noel's WordPress article, so they are his own anecdotes. Ask Noel to confirm the $180k figure, or remove it.

**Slop: the worst lines, with rewrites**
1. "SAP's pricing is a starting point, not a ceiling." This is the banned "X, not Y" shape. Rewrite: "Expect the quote to come in above SAP's reference price."
2. "Dashboards become debate points instead of decision tools." Rewrite: "Meetings get spent arguing about which number is right."
3. "The system had not failed. Trust in the data had." This is a not-X-but-Y line, and the pull quote repeats it. Rewrite: "The system worked. Nobody trusted the numbers in it." Use it once only.
4. "That combination is what separates it from Power BI or Tableau". Rewrite: "Power BI and Tableau have no built-in planning, so you would buy that separately."
5. "That kind of detail tends to surface late." Rewrite: "They found out after budget sign-off."

Structural: the slop here is light. Headings are sentence case. The "What has changed" section does well because it is uneven.

**Overlap:** it overlaps the SAP BPC guide (planning) and the FMCG SAC case (/erp-recovery-fmcg-sap-analytics-cloud/). Both are linked already, which is fine. It has no overlap with the other two pages.

**Outline**
1. When SAC is right, and when it is too much.
2. Where it sits in 2026: Datasphere, BDC, SAP Enterprise Planning, Joule (with a released or roadmap tag on each).
3. What it really costs: licence route (standalone, BDC or RISE), implementation, AI Units.
4. SAC compared with Power BI and Tableau for an SAP shop.
5. The order I would implement it in (keep the current list).
6. FAQ.

---

## 2. /erp-for-small-business-ai-automation/ (page)

**Job:** help the owner of a 10–200 person firm choose and implement an affordable ERP with AI automation. **It does not do this job.** The title promises AI automation, but the body says almost nothing about AI: no tools, no use cases, no costs. It is a generic 2023-style ERP primer with a sales pitch.

**Verdict:** rewrite, or merge into /best-erp-software-small-business-a-real-world-guide-for-2025/, which has 254 clicks against this page's 34. If you merge, 301 this URL and its locales and keep the strongest locale content. If you keep it, rebuild it around the AI angle so it stops cannibalising the guide.

**Accuracy: internal contradictions and unsourced statistics**
- Cost appears four different ways on one page: "everything they need for under $200 per month", "$50 to $200 per month per user", "$1,750 per month on average… $10,000 to $150,000", and "budget about 1-2% of their annual revenue" (the FAQ later says "1-3%").
- On-premise appears three ways: "$50,000 just to get started", "$30,000 to $100,000 upfront", and "On-premises systems start at around $25,000".
- Timeline: "Running in weeks, sometimes days" against "6-12 weeks".
- "Over 75% of small companies use ERP systems" and "95% report improved business processes" have no source. These look like vendor-roundup statistics. Cut them or cite a dated primary survey.
- The page makes no AI tool claims to check. That gap is the core failure. If AI is added, use only released features with dates, such as Copilot in Dynamics 365 Business Central or the AI features in Odoo and NetSuite, and verify each one against the vendor's release notes before publishing.

**Invented figures (not in client-list.md):** "Sarah" (a cabinet shop, $85k cut to $51k), "Mike" (sales from $2.1M to $3.4M, orders from 200 to 320 a week) and "Lisa" (collection time from 45 to 29 days, cash flow up 35%). The page says "I've changed the names, but the numbers… are exactly what happened". Nothing supports this, and client-list.md records small-business and NetSuite work only as "TODO confirm". The same goes for "I remember visiting her shop", "after helping dozens of small businesses" and "small manufacturers cut inventory costs by 30-40%". **Remove all of them unless Noel confirms them.**

**Defects**
- The heading "Thinking About Switching to SAP from Oracle or Microsoft?" sits above the case stories and has nothing to do with them.
- A stray "Here's how to Master Your SAP Implementation" link appears in the middle of the text.
- Five or more anchors point to /sap-btp-cockpit-issues/ with unrelated anchor text.
- The FAQ answers show twice in the rendered text. Check whether the accordion renders the content twice.

**Slop: the worst lines, with rewrites**
1. "Think of it as the brain that connects all the different parts of your business." Rewrite: "When a customer orders, stock, invoicing and the books update from that one entry."
2. "Cloud ERP changes everything." Rewrite: "With cloud ERP you pay monthly and the vendor runs the servers."
3. "where most small businesses either succeed brilliantly or fail spectacularly." Rewrite: "Most of the money is lost at implementation."
4. "Look, I get it… I'm different because I actually implement these systems". Rewrite: "I help you pick the system, set it up and stay through the first month-end close."
5. "Manufacturing ERP is essential for staying competitive and profitable." Delete it, or replace it with one concrete BOM or lot-tracking example.

Structural: the headings are Title Case. Every section follows the "3 items × 3 parallel bullets" pattern. "Here's the thing" appears twice. The Contents list contains a full sentence as an entry.

**Overlap:** heavy overlap with /best-erp-software-small-business…/, /best-erp-for-small-business-operations/ and /simplify-your-business-with-erp-ai-tools/. /erp-ai-services/ has a "Small Business ERP Support" block that duplicates this page's pitch. There is no overlap with the governance page.

**Outline (if kept)**
1. Do you need ERP yet? Signs at 10, 50 and 200 people.
2. Three realistic stacks and their real monthly cost: one dated price table with sources.
3. AI automation that works today in small-business ERP: released features only, each with a date.
4. A 10-week implementation plan for a small firm.
5. What I do, and what to do yourself.
6. FAQ, with one cost answer and no duplicates.

---

## 3. /ai-governance-services/ (page; /ai-governance-framework/ redirects here)

**Job:** convince a CIO or CFO with AI inside SAP that Noel can set up AI governance that will hold up under audit and regulation. **It does not do this job.** About 4,300 words of generic governance checklists, with no dates, no regulation detail, no GCC angle, no Noel experience and no engagement shape.

**Verdict:** rewrite. It is low on traffic, but it is the services URL for a strategic pillar, and the redirect target means the URL is protected. Move the checklist depth into the governance articles that already rank (/ai-governance-framework-guide…, /ai-risk-management-framework…, /ai-governance-in-sap-implementations…), and make this a short services page that links out to them.

**Accuracy: mostly accurate by omission, which is the problem**
- "Compliance is tightening. Between the EU AI Act…" gives no dates. The current EU AI Act timeline:
  - Entry into force: 1 Aug 2024.
  - Prohibitions and AI literacy: 2 Feb 2025.
  - General-purpose AI (GPAI) obligations: 2 Aug 2025.
  - The **Digital Omnibus on AI**, Regulation (EU) 2026/1744, was published in the Official Journal on 24 Jul 2026 and took effect on 27 Jul 2026. It moves Annex III high-risk obligations to **2 Dec 2027** and Annex I product-embedded high-risk obligations to **2 Aug 2028**. Article 50(2) marking for systems already on the market moves to 2 Dec 2026 ([White & Case, Jul 2026](https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act); [FPF timeline](https://fpf.org/blog/the-ai-act-implementation-timeline-what-changes-under-the-ai-omnibus); [Cuatrecasas](https://www.cuatrecasas.com/en/global/intellectual-property/art/digital-omnibus-ai-has-been-published)).
  - Any rewrite must use the post-Omnibus dates. The old "Aug 2026" date is now wrong.
- "NIST's AI Risk Management Framework" is correct, but the page gives no version. AI RMF 1.0 dates from Jan 2023, and the Generative AI Profile (NIST AI 600-1) from Jul 2024. My knowledge; check on nist.gov.
- **ISO/IEC 42001** is the certifiable AI management system standard (Dec 2023) and is missing entirely. My knowledge; verify on iso.org.
- **GCC is missing**, even though GCC is the core market:
  - The UAE Charter for the Development and Use of AI, launched 30 Jul 2024, has 12 principles ([UAE Government portal](https://u.ae/en/about-the-uae/strategies-initiatives-and-awards/policies/Ai/The-UAE-Charter-for-the-Development-and-Use-of-Artificial-Intelligence); [WAM](https://www.wam.ae/en/article/b4f7n7s-artificial-intelligence-office-launches-‘uae)).
  - SDAIA's AI Ethics Principles (v2.0, Sept 2023), the KSA PDPL and the UAE PDPL also apply. These come from my knowledge; my search did not confirm the SDAIA date, so check it on sdaia.gov.sa.
- "Run tests across gender, ethnicity" and "Use demographic filters": under the GDPR and the UAE and KSA PDPLs, ethnicity and health are special-category data. Testing them needs a lawful basis. Add that caveat.
- "obtain valid consent": consent is one of several lawful bases. Do not imply it is required.
- SAP AI Core and AI Launchpad roles are real products. Say "SAP Business AI" rather than the vague "Business AI tools", and mention Joule agents, which is where governance questions now arise.

**Defects**
- Internal links have nothing to do with their anchors. "AI governance services" points to the SAP Ariba guide (three times), and other anchors point to the SAP testing tools, job description generator, BTP cockpit and CPI pages. This reads as link spam.
- The FAQ intro talks about "an SAP implementation".
- A "Tools to Simplify Your SAP Implementation Journey" block, an empty "AI Governance Services Blog" heading, and "Content developed by Noel D'Costa | https://noeldcosta.com".
- The Contents list does not match the body: the section "AI Model Accountability…" appears twice.

**Unsupported claims:** none are numeric. The "25 years in SAP" bio is supported. The page offers no client proof. Client-list.md supports a credible line on the DGE (UAE) digital advisor role, but check its public status before using it.

**Slop: the worst lines, with rewrites**
1. "Processes that do not just exist on paper but are used day to day." This uses the banned "doesn't just". Rewrite: "Processes people follow on a Tuesday, without being asked."
2. "These are more than just guiding principles." Rewrite: "Each policy names who approves a model and who can switch it off."
3. "It is not overengineering. It is just preparation." Delete it.
4. "Audit readiness with AI is not just about storing logs or ticking compliance boxes." Rewrite: "An auditor will ask why the model rejected that invoice last quarter. You need the input, the version and the approver."
5. "AI governance services are becoming less of an optional investment and more of a necessary part…" This is a banned-style opener. Rewrite: "If an AI model touches approvals, credit or hiring in your SAP system, someone has to own it. Usually no one does."

Structural: there are about 36 numbered sub-blocks, each with exactly three parallel bullets. The tone hedges throughout ("Maybe", "a bit", "Most of the time"). Headings are Title Case. Nothing is in Noel's first-person experience.

**Overlap:** this page duplicates the three governance articles listed above. It also overlaps the "Create governance frameworks" line on /erp-ai-services/. It does not overlap the SAC page, apart from the shared "trusted definitions" theme.

**Outline**
1. Where AI already sits in your SAP estate: Joule, embedded ML, third-party extensions.
2. What the rules require and when: the EU AI Act after the Omnibus, ISO/IEC 42001, NIST AI RMF, the UAE Charter and SDAIA principles, and the PDPLs, in one dated table.
3. The minimum governance set: model inventory, owner, risk tier, approval gate, log, kill switch.
4. How it fits SAP: GRC, AI Launchpad roles, change and release.
5. How I run it: a 6–8 week engagement and its deliverables, with links to the governance articles.
6. FAQ: five questions, no SAP-implementation boilerplate.

---

## Group summary
1. SAC: keep and polish. Fix the "X, not Y" lines, add SAP Enterprise Planning (2026), caveat the Joule licensing, and confirm the $180k example and the prices.
2. Small business: the AI promise goes unmet, the costs contradict each other, and the Sarah, Mike and Lisa case stories are unsupported. Rewrite it around AI or merge it into the best-erp-software small-business guide (254 clicks).
3. Governance: generic checklist slop with no dates, no ISO 42001 and no GCC rules. The Omnibus moved high-risk obligations to 2 Dec 2027 and 2 Aug 2028, so any rewrite must use those dates.
4. Both service pages have spam-pattern internal links (anchors pointing to Ariba, BTP cockpit and similar). Fix them before any rewrite ships.
5. /erp-ai-services/ duplicates the small-business and governance pitches. Make it the hub and keep the detail on the child pages.
