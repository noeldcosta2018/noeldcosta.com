# Expertise review: SAP product pages (read-only)

Reviewed 9 Dec 2026. I worked from the live text in `scratchpad/exp/xp/*.txt` and the English MDX in `worktrees/unslop/content/pages/<slug>/en.mdx`. I did not edit any file.

**Search evidence.** I used the GSC export `_docs/references/https___noeldcosta.com_-Performance-on-Search-2026-05-24.xlsx` (Web, last 16 months to 24 May 2026) and `priority-urls.md`. The totals below are the sum of all language versions, as in `priority-urls.md`. EN is the English URL only.

| URL | Clicks, all langs | EN clicks / impr / pos | Best locale |
|---|---|---|---|
| /sap-implementation/sap-modules/ | 418 (rank 23) | 11 / 29,913 / 51 | ru 197 (pos 11) |
| /sap-implementation/rise-with-sap/ | 70 | 12 / 19,297 / 51 | it 16, ja 16 |
| /sap-implementation/business-one/ | 65 | 4 / 8,735 / 50 | it 18 |
| /sap-implementation/grow-with-sap/ | 24 | 8 / 13,364 / 55 | es 5, ja 5 |
| /sap-implementation/s4hana/ | 10 | 1 / 2,664 / 62 | ru 6 |

English versions of all five rank on page 5 or 6. Most of the clicks come from the translations, so any rewrite must update the translated MDX too (AGENTS.md).

**Sources used for fact checks:**
- SAP News, 4 Feb 2025: SAP ERP, private edition, transition option (2031-2033; systems must move by end of 2030). news.sap.com/2025/02/sap-erp-private-edition-transition-option/
- SAP News, Aug 2025: update to the same offer. news.sap.com/2025/08/rise-with-sap-journey-sap-erp-private-edition-transition-option-updates/
- Secondary sources only (ERP Today, SAPinsider, LeverX) say SAP updated the offer on 13 Oct 2026, with subscriptions possible to end 2035. I did not find the SAP primary source.
- SAP News, Apr 2025: "SAP Cloud ERP Private" package, the name now used for S/4HANA Cloud Private Edition. news.sap.com/2025/04/sap-cloud-erp-private-package-accelerate-transformation
- SAP Community, Oct 2025: SAP S/4HANA 2025 and Cloud Private Edition 2025 released 8 Oct 2025, with Joule for Developers available in private cloud 2025.
- SAP Learning and the SAP Community upgrade FAQ: Public Edition has two major releases a year (February and August) since 2022, plus continuous feature deliveries in between.
- SAP News (FR/DE), 21 Mar 2023: GROW with SAP launched. SAP's own claim is go-live "in four weeks".
- SAP News, Dec 2025: Business One has 83,000+ customers in 170+ countries.
- help.sap.com: Business One 10.0 documentation exists up to SP/FP 2608. The B1 platform matrix change log shows SQL Server 2022 support from 25 Nov 2024.

---

## 1. /sap-implementation/s4hana/ (3,200 words live)

**Job.** This should be the S/4HANA hub for a CIO who must decide on the ECC exit: edition, path, timing and risk. It does not do that job. It reads as a generic "benefits of ERP" page and earned 10 clicks in 16 months.

**Verdict.** Rewrite.

**Accuracy problems.**
- The page says "ECC ... it's nearing end of support" and "staying on ECC means you'll get fewer updates, limited support". It gives no dates. The facts are:
  - Mainstream maintenance ends at the end of 2027.
  - Optional extended maintenance runs to the end of 2030.
  - The SAP ERP private edition transition option covers 2031-2033 for systems moved by the end of 2030 (SAP News, 4 Feb 2025).
  - A reported extension to 2035 (Oct 2026) is not confirmed by an SAP primary source.
- The deployment bullets list "Public / Private / On-premise", then add "Then there's RISE with SAP. It's a cloud model". RISE is a commercial offer that can sit on either edition. The page also uses none of SAP's current names (SAP Cloud ERP, SAP Cloud ERP Private).
- The "Public cloud" link points to the GROW page, which mixes up the edition and the offer.
- There is no release fact anywhere on the page. S/4HANA 2025 (on-premise and private) shipped 8 Oct 2025. Public Edition releases twice a year (2602, 2608).
- Broken internal links:
  - "data migration plan" links to the job description generator.
  - "Selective data transition" links to the clean-core article.
  - FAQ 8 wraps a whole answer in one link.
- The FAQ answer "HANA stands for High-Performance Analytic Appliance" is the historical backronym. SAP no longer uses it, so mark it as history.

**Unsupported claims.** "With 25 years in SAP" is close to client-list.md, which says "25+ years in ERP" (ERP, not SAP only). There are no clients, numbers or proof anywhere on the page, which is the bigger problem.

**Slop and voice. Worst lines and rewrites:**
1. "S/4HANA is more than a system upgrade from SAP ECC." Rewrite: "ECC mainstream support ends in December 2027. S/4HANA is SAP's replacement, and moving is a re-implementation project."
2. "No jargon. No fluff." Rewrite: delete it. The same line appears on 3 of these pages.
3. "Honestly, it can feel a bit uncomfortable in the beginning." Rewrite: "Expect 8-12 weeks of slower finance close after go-live." Only use this if Noel confirms the number.
4. "It's subtle, but helpful. Suggestions, automations, and insights appear in the flow of work, not as popups but as actual guidance." Rewrite: "Joule and embedded AI are released for named scenarios. Check each one against your release before you count on it."
5. "Sometimes I lead from the start. Other times, I'm brought in to steady the ship when things go sideways." Rewrite: "I led EDGE Group's consolidation of 25 entities onto one S/4HANA core, and TII's greenfield build."

**Structural tells:**
- Three blocks of six cards, each card with three parallel bullets.
- Two stock images with stock captions, for example "Consultant writing notes during client workshop".
- Title Case headings throughout.
- The FAQ intro is copied word for word on GROW and B1.
- The "Tools" block ends with a duplicated orphan line.
- Leftover `.sap-card` CSS in the MDX at line 39. It is stripped from the live page.

**Overlap.** Heavy overlap with /ecc-to-s4hana-migration/ (567 clicks), the greenfield vs brownfield article, the RISE page (deployment) and /sap-implementation/ (generic "mistakes").

**Expert outline:**
1. Where ECC support stands in 2026: 2027, 2030, the transition option and its conditions.
2. Choosing the edition: Cloud ERP (public), Cloud ERP Private or on-premise, and the trade-offs.
3. Choosing the path: greenfield, brownfield or selective, with links to the deeper guides.
4. What actually breaks: finance and universal journal, custom code, data. Use EDGE and TII proof here.
5. What is released versus what is roadmap (Joule, release cadence).
6. How I help, and next step.

---

## 2. /sap-implementation/rise-with-sap/ (1,900 words live, rewritten Oct 2026)

**Job.** This page helps an existing SAP customer understand what RISE is and sells three advisory services. It mostly does the job and is the best page in the group.

**Verdict.** Keep and polish.

**Accuracy problems:**
- "SAP GROW (still widely called GROW with SAP)". I found no SAP source for a rename to "SAP GROW". Verify it or drop it.
- The quote "a proven methodology, expert guidance, and an agent-led toolchain" could not be fetched (sap.com returned 403). Re-check it and date it.
- "Agentic AI assistants for migration" are in the toolchain description. Mark which are released and which are previews.
- The page gives no ECC or transition-option dates and only links out. Add one dated line, because the RISE purchase decision depends on the end-2030 gate.
- The timeline says "GROW programmes ... usually take 6 to 9 months". The GROW page says "4 to 12 weeks" and "weeks, not months", and SAP claims four weeks. Pick one position and state it on both pages.

**Unsupported claims.** "Across the 21 SAP programmes I have led or rescued" does not appear in client-list.md. Confirm it with Noel or remove it. "9 to 18 months" is fine as a stated planning rule.

**Slop and voice.** House rules ban "X, not Y" sentences. Rewrites:
1. "Most RISE overspend is decided in the first order form, not at renewal." Rewrite: "Most RISE overspend is decided in the first order form."
2. "...tested against how people will actually use the system, not their job titles." Rewrite: "...tested against how often each person will use the system."
3. "so partners quote against your design rather than theirs." Rewrite: "so every partner quotes against the same design."
4. "It is a commercial and delivery package. It is not a separate ERP product." Rewrite: "It is a commercial and delivery package around the ERP."
5. "steady the ship when things go sideways" (the boilerplate). Rewrite: name EDGE or TII instead.

**Structural tells.** Light. The "What you get" lists are repeated three times, but the format suits a service page.

**Overlap.** Edition content duplicates the S/4HANA page. GROW content duplicates the GROW page. The pricing and Readiness Check guides are linked correctly.

**Expert outline.** Keep the current structure. Add a dated "ECC deadlines and the transition option" box and a "released vs preview" note on the AI tools.

---

## 3. /sap-implementation/grow-with-sap/ (4,300 words live)

**Job.** This should explain GROW to a mid-size company new to SAP and help it compare GROW with Business One. It is padded, partly wrong and partly mislabelled. It earned 24 clicks in 16 months.

**Verdict.** Rewrite to about 1,200 words.

**Accuracy problems:**
- "Quarterly feature updates" is wrong. Public Edition has had two major releases a year (February and August) since 2022, plus continuous feature deliveries (SAP Learning; SAP Community upgrade FAQ).
- The page says GROW is "hosted on SAP data centers, AWS, Azure, GCP" and gives the example "One client preferred Azure". Public Edition customers do not normally choose the hyperscaler. Verify this against SAP's data-centre list before saying it.
- Three headings say "RISE with SAP" on a GROW page: "Implementation Methodology Under RISE with SAP", "Handling Integrations with RISE with SAP" and "Post-Go-Live ... for RISE with SAP".
- "The timeline is usually between 4 to 12 weeks" contradicts the RISE page (6-9 months). SAP's own marketing claim is "four weeks".
- FAQ: "RISE = customizable" is wrong, because RISE can run on the public edition.
- "Launched in March 2023" is correct (21 Mar 2023).
- The page never uses SAP's current product name, SAP Cloud ERP.

**Unsupported claims.** Two client anecdotes have no client named and no support in client-list.md: the Azure preference, and "a targeted refresher fixed it within days". "Created by Noel DCosta" appears as an image caption.

**Slop and voice. Worst lines and rewrites:**
1. "If you've come across GROW with SAP and paused, wondering what exactly it means, you're not the only one." Rewrite: "GROW with SAP is SAP's offer for companies new to SAP, built on the public edition of SAP Cloud ERP."
2. "It's a complete starter kit, really." Rewrite: "Check the order form for which BTP credits and learning are included."
3. "It's not perfect, but it's practical." Rewrite: delete it.
4. "Deployment in weeks, not months." Rewrite: "SAP quotes four weeks. Plan for X with data migration." Noel supplies X.
5. "Consider ... talking to a certified SAP partner." This sends the buyer away. Rewrite: "Before a partner quotes, get an independent view of fit."

**Structural tells.** Four blocks of six cards with three bullets each. Off-topic FAQs ("How to grow a career in SAP?", "How fast is SAP growing?"). A duplicated career paragraph at line 502. Title Case headings throughout.

**Overlap.** Overlaps the RISE page (GROW vs RISE), the B1 page ("B1 or GROW") and the RISE public vs private guide.

**Expert outline:**
1. What GROW is in 2026: offer, edition, what is in the box.
2. GROW vs Business One vs RISE on the public edition: a decision table.
3. What you cannot change in the public edition: extensions, clean core, release cadence.
4. A realistic timeline and where it slips (data, integrations).
5. How I help, and next step.

---

## 4. /sap-implementation/sap-modules/ (1,750 words live, rewritten)

**Job.** This page answers "what are the SAP modules" for practitioners and buyers. It does the job well and earns the most clicks in the group, almost all from translations (ru 197).

**Verdict.** Keep and polish. Protect the translations, because the ru, nl and it versions earn the clicks.

**Accuracy problems:**
- "Why the ECC dates matter" cites only Feb 2020 (2027/2030). It should add the Feb 2025 transition option (2031-2033, move by end 2030) and flag the unconfirmed 2035 report.
- Naming is inconsistent. This page uses "S/4HANA Cloud Public Edition 2608" while the RISE page uses "SAP Cloud ERP". Say both once.
- The PO 7.5 dates (2027/2030) and the universal journal and EWM points are correct.

**Unsupported claims.** "I remember a utilities project ... We had to pivot fast to IS-U". This is not in client-list.md and uses "we". Confirm it or cut it.

**Slop and voice:**
1. "I've seen teams struggle not because the system didn't work, but because..." Rewrite: "Teams struggle when nobody knows which module owns a process."
2. "I've seen projects stall not because Finance wasn't configured properly, but because..." Rewrite: "Projects stall on transports and interface testing."
3. "It didn't. Not even close." Rewrite: delete it.
4. "may need an industry solution, not a core module." Rewrite: "may need an industry solution."
5. "It's the kind of thing you don't notice until it goes wrong. And then, it's all you notice." Rewrite: delete it.

**Structural tells.** Minimal. The tables are good.

**Overlap.** The FICO, SD, PP and EWM guides are linked correctly. There is small overlap with the S/4HANA page.

**Expert outline.** Keep the current structure. Add the dated ECC box and one consistent naming note.

---

## 5. /sap-implementation/business-one/ (3,000 words live)

**Job.** This should help a small company choose between Business One and GROW. It is generic and has no product facts. The real Business One asset is /sap-business-one-price-guide/, with 1,705 clicks against 65 here.

**Verdict.** Rewrite as a short decision page that links to the price guide. The pages could be merged later, but the URL is protected, so treat that only as an option.

**Accuracy problems:**
- The page gives no version or platform facts. Business One is on release 10.0 with feature packs (help.sap.com has docs to FP/SP 2608). It runs on SAP HANA or Microsoft SQL Server, with SQL Server 2022 supported since 25 Nov 2024 (B1 platform matrix change log). That choice drives cost and analytics.
- "Over 170 countries" is correct (SAP News, Dec 2025: 83,000+ customers).
- FAQ 9 ("What is the function of SAP S/4HANA?") is pasted from the S/4HANA page.
- The "discontinued?" answer is duplicated at line 380.

**Unsupported claims.** There are no figures to check, and no proof either.

**Slop and voice:**
1. "It's not trying to be everything. It's trying to be enough..." Rewrite: "Business One suits single-country companies with roughly 10-250 users." Only use this if Noel confirms the range.
2. "Weeks, not quarters." Rewrite: give a realistic range Noel stands behind.
3. "The goal isn't perfect execution. It's progress without chaos." Rewrite: delete it.
4. "Neither is better in a vacuum. It just depends on your pace, your people, and your priorities." Rewrite: delete it and replace it with a decision table.
5. "helps teams work smarter." Rewrite: delete it.

**Structural tells.** Three blocks of six cards with three bullets each. Title Case headings. The boilerplate "How can I help" section and the duplicate FAQ intro.

**Overlap.** Overlaps the GROW page ("B1 or GROW") and the price guide.

**Expert outline:**
1. What Business One is: release, HANA vs SQL Server, partner-led delivery.
2. Business One vs GROW (public edition): entities, countries, extension model, upgrades.
3. Cost drivers, linking to the price guide.
4. Where B1 projects go wrong: add-ons, partner lock-in, data.
5. Next step.

---

## Group summary

1. Only sap-modules earns real traffic, and only through translations. All five English URLs sit at position 50-62.
2. RISE and sap-modules are already rewritten and sound. S/4HANA, GROW and B1 are 2025 WordPress copy: six-card grids, boilerplate and no dated facts.
3. The facts that must be fixed:
   - ECC deadlines missing on the S/4HANA page; the transition option missing everywhere.
   - "Quarterly" releases on GROW.
   - RISE headings on the GROW page.
   - Contradictory GROW timelines (RISE page vs GROW page).
   - Unverified "SAP GROW" rename and "21 programmes" claim.
4. Unsupported anecdotes (the IS-U project, the Azure client, the training refresher) need Noel's confirmation or removal. client-list.md supports none of them.
5. Rewrite priority: S/4HANA (hub, weakest), then GROW, then B1. Polish RISE and sap-modules. Mirror every change in the translated MDX.
