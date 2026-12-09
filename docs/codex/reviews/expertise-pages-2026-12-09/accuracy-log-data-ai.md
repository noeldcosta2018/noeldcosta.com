# Accuracy log: data and AI pages

Batch 1 (accuracy only), 9 Dec 2026, per `accuracy-batch-rules.md` and `expertise-review-data-ai.md`. Every change below was made in `en` and in all 16 translations (ar de el es fr hi hr it ja ko nl pt ru tr zh zh-TW), with replacement sentences written in each language. `*.raw.mdx`, frontmatter, dates, URLs and slugs were not touched.

Check: `node scripts/check-translation.mjs <locale> --pages erp-for-small-business-ai-automation ai-governance-services` and `node scripts/check-translation.mjs <locale> sap-analytics-cloud` pass for all 16 locales. (The `zh` SAC run shows a pre-existing warning about 50000/200000/10000, because zh writes those amounts in 万. It still passes.)

---

## 1. content/posts/sap-analytics-cloud

1. **Before:** "It combines Datasphere, SAC, BW private cloud edition and SAP Databricks in one offering ([SAP Learning](…))."
   **After:** "It combines Datasphere, SAC and BW private cloud edition in one offering ([SAP Learning](…)). SAP Databricks followed later in 2025."
   **Reason:** Wrong product fact. SAP Databricks was not in the first Business Data Cloud release (review, citing Capgemini 2025). The replacement text is the one the review suggests.
2. **Before:** "**Procurement and supply chain.** In one example, a global distribution company used SAC to consolidate procurement data from over 40 suppliers. Within one quarter it flagged two vendors with recurring delays, renegotiated terms and saved over $180,000 in penalties. The data had always existed. SAC put it in one place."
   **After:** deleted (whole paragraph).
   **Reason:** Unconfirmed client example and figure ($180k). Not in client-list.md.
3. **Before:** "SAP's pricing is a starting point, not a ceiling. I had a conversation with a client, a mid-size company in the automotive space, that expected a flat rate per user. After a call with SAP they found the same licence name meant different things depending on how it was deployed. That kind of detail tends to surface late."
   **After:** "SAP's pricing is a starting point, not a ceiling."
   **Reason:** Unconfirmed automotive client anecdote. The remaining sentence is a slop item for a later batch.
4. **Before:** licence table with three columns, including "Negotiated range" ($30 to $34, $120 to $135, $18 to $20).
   **After:** the "Negotiated range" column removed. Reference prices kept.
   **Reason:** Negotiated ranges were presented as Noel's experience with no source.
5. **Before:** "Look at what you already own, too. One client brought its SAC cost down significantly just by changing how it used existing entitlements under its enterprise agreement."
   **After:** "Look at what you already own, too, including existing entitlements under your enterprise agreement."
   **Reason:** Unconfirmed client anecdote (listed as unsupported in the review). The advice is kept without the story.

## 2. content/pages/erp-for-small-business-ai-automation

1. **Before:** "…Cloud-based systems are affordable and powerful. Most small businesses can get everything they need for under $200 per month. The real issue is implementation."
   **After:** "…Cloud-based systems are affordable and powerful. The real issue is implementation."
   **Reason:** Unsourced cost figure (cost version 1 of 4).
2. **Before:** "The difference between a $15,000 success story and a $15,000 disaster usually comes down to one thing."
   **After:** "The difference between a success story and a disaster usually comes down to one thing."
   **Reason:** Unsourced cost figure.
3. **Before:** "I've seen companies spend $20,000 on systems that can't handle their basic workflow, while others get exactly what they need for $3,000 because they knew what to look for. The difference is preparation and knowing how to evaluate systems properly, not luck."
   **After:** deleted (whole paragraph).
   **Reason:** Unsupported "I've seen" anecdote with invented figures.
4. **Before:** "You're looking at $50,000 just to get started, plus ongoing maintenance costs."
   **After:** "You're looking at a large upfront cost just to get started, plus ongoing maintenance costs."
   **Reason:** Unsourced on-premise cost (conflicts with $30k–$100k and $25k elsewhere).
5. **Before:** "Traditional systems: $30,000 to $100,000 upfront plus ongoing maintenance"
   **After:** "Traditional systems: a large upfront cost plus ongoing maintenance"
   **Reason:** Unsourced, conflicting on-premise cost.
6. **Before:** "Cloud ERP: $50 to $200 per month per user with no upfront hardware costs" (the word "ERP" also linked to /sap-btp-cockpit-issues/)
   **After:** "Cloud ERP: a monthly fee per user with no upfront hardware costs" (no link)
   **Reason:** Unsourced cost figure (cost version 2 of 4); unrelated link.
7. **Before:** H2 "Thinking About Switching to SAP from Oracle or Microsoft?", the intro "These are real stories… I've changed the names, but the numbers and results are exactly what happened…", and the three H3 case stories: "Manufacturing Company Cuts Inventory Costs by 40%" (Sarah, $85,000 to $51,000, "I remember visiting her shop"), "Wholesale Distributor Increases Sales 60% Without Adding Staff" (Mike, 200 to 320 orders, $2.1M to $3.4M), "Service Company Improves Cash Flow by 35%" (Lisa, 45 to 29 days, 35%).
   **After:** deleted, heading included (the section was empty once the stories went). Removed in all 17 files.
   **Reason:** Invented case stories and numbers, not in client-list.md. The heading had nothing to do with them.
8. **Before:** "After helping dozens of small businesses through ERP implementations, I've noticed the same worries keep coming up."
   **After:** deleted.
   **Reason:** Unsupported experience claim. client-list.md marks small-business and NetSuite work as "TODO confirm".
9. **Before (FAQ 1):** "Most small businesses spend between $50 to $200 per month per user for cloud-based ERP systems." / "For small businesses earning $1-5 million annually, ERP software typically costs around $1,750 per month on average, with total implementation costs ranging from $10,000 to $150,000." / "However, the real cost depends on…" / "I always tell clients to budget about 1-2% of their annual revenue for the entire project, not just the software subscription."
   **After:** first two sentences deleted; "The real cost depends on…" (no "However"); "Budget for the entire project, not just the software subscription."
   **Reason:** Cost versions 3 and 4, all unsourced. The review supports none of the four cost figures, so all were removed and the sentences kept readable.
10. **Before (FAQ 2 and its duplicate in the trailing FAQ text):** "Absolutely not. Over 75% of small companies use ERP systems to manage their operations. The misconception…"
    **After:** "Absolutely not. The misconception…"
    **Reason:** Unsourced 75% statistic.
11. **Before (FAQ 4 and its duplicate):** "On-premises systems start at around $25,000, while cloud-based systems start at $75 per month per user."
    **After:** deleted.
    **Reason:** Unsourced, conflicting cost figures.
12. **Before (FAQ 5 and its duplicate):** "I've seen small manufacturers cut inventory costs by 30-40% just by having better visibility…"
    **After:** deleted.
    **Reason:** Unsupported anecdote and figure (named in the review).
13. **Before (FAQ 9):** "Companies typically spend between 1-3% of their annual revenue on ERP implementations, and 95% report improved business processes after deployment."
    **After:** deleted.
    **Reason:** Unsourced 95% statistic and a fifth conflicting cost figure.
14. **Before:** six links to `/sap-btp-cockpit-issues/` with anchors "together", "problems ERP actually solves", "ERP system", "understanding your specific business processes", "true timeline and costs", "ERP".
    **After:** links removed, words kept.
    **Reason:** Link text unrelated to the target.

## 3. content/pages/ai-governance-services

1. **Before:** 23 inline links whose text has nothing to do with the target, for example "AI governance services", "AI", "AI into ERP" and "SAP" → SAP Ariba guide; "Risk and Accountability", "Failures of Unregulated AI", "governance is baked", "AI models need governance", "predictive analytics in SAP" → SAP testing tools comparison; "AI compliance frameworks", "AI governance services", "ERP systems", "SAP Implementation" → job description generator; "Compliance tracking linked to ERP", "AI governance services" → what-consultants-actually-do; "ERP and SAP environments", "data should never influence model", "Governance programs include formal" → BTP cockpit issues; "AI" (in "EU AI Act") → SAP CPI; "Defined roles across" → ERP modernization ServiceNow; "AI governance services" → customer information solutions (defense); "Bias in AI" → simplify-your-business-with-erp-ai-tools.
   **After:** links removed, words kept.
   **Reason:** Link text unrelated to the target.
2. **Regulation facts:** the page states no EU AI Act dates (only "the EU AI Act", "NIST frameworks", "NIST's AI Risk Management Framework"). Nothing to correct. No dates were added.

Links kept because the text matches the target: "Start Your Implementation Assessment" → contact page; "SAP module" → SAP modules; "SAP implementation" → S/4HANA implementation; the image-only tool cards at the end.

---

## Left for Noel

1. **SAC prices:** the $36 / $147 / $22 reference prices, the monthly budget table, "Implementation typically runs $50,000 to $200,000", training and integration figures, "25 to 40 percent" for private cloud, and "I have seen projects double their original budget" are still on the page. The frontmatter says the prices need confirming. Confirm them, or let a later batch label them as estimates or remove them.
2. **SAC experienceSource frontmatter** still lists "the 40-supplier procurement example" and "the automotive licensing conversation". The examples are gone from the body. Frontmatter was not edited in this batch.
3. **SAC $180k example:** if it is a real engagement, confirm the client and figure, and it can come back.
4. **SAC dates:** "Updated Oct 7, 2026" and "Reviewed May 21, 2026" still show together. Not changed (dates are out of scope).
5. **SAC Joule licensing caveat** (Joule Base or AI Units) and **SAP Enterprise Planning** (Sapphire, May 2026): not added. They belong to the later rewrite.
6. **Small business timelines still conflict:** "Running in weeks, sometimes days", "6-12 weeks", "6 to 18 months" and "benefits within 3-6 months". None are sourced. Not changed because they are not cost figures. Decide in the rewrite.
7. **Small business "I've watched / I've seen" lines without numbers** (for example "Here's what I've learned after watching dozens of these projects", "I've seen companies save enough time… to avoid hiring") were left. Confirm whether Noel has done small-business ERP work, or remove them in the rewrite.
8. **Small business page:** the stray "Here's how to Master Your SAP Implementation" link was kept because its text matches its target. The FAQ answers still appear twice (once under each question, then again as plain text at the end), which is a template defect, not an accuracy fix.
9. **Governance page:** no client proof and no dated regulation detail. Any rewrite must use the post-Omnibus EU AI Act dates (in force 1 Aug 2024; prohibitions 2 Feb 2025; GPAI 2 Aug 2025; Annex III high-risk 2 Dec 2027; Annex I product high-risk 2 Aug 2028).

## Correction by the main session (9 Dec 2026)

The SAC change "SAP Databricks followed later in 2025" was wrong and is reverted in all 17 locales. SAP Databricks was part of the Business Data Cloud launch on 13 Feb 2025 and became generally available on AWS on 30 Apr 2025 (databricks.com GA blog, 30 Apr 2025; SAP News, Apr 2025). The original line, which lists SAP Databricks in the offering, is correct.
