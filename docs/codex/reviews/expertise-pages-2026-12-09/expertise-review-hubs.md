# Expertise hubs review: five pages

Reviewed 9 Dec 2026. Read only. Sources: the live text extracts, `worktrees/unslop/content/pages/<slug>/en.mdx`, Voice.MD, BUYER-CEO.md, client-list.md, and the Search Console export `_docs/references/https___noeldcosta.com_-Performance-on-Search-2026-05-24.xlsx`.

**Search data range:** Google Search Console, web search, last 16 months. Daily data runs from **22 Jan 2025 to 21 May 2026**. The Pages sheet lists the top 1,000 URLs, down to 1 click. The figures in `priority-urls.md` are all locales added together.

| URL | EN clicks / impr / pos | All locales (priority-urls.md) |
|---|---|---|
| /sap-implementation/ | 5 / 20,833 / 56.8 | 27 clicks / 31,053 impr / 6 locales |
| /system-implementation-sap/ | 9 / 5,625 / 51.4 | 20 / 9,796 / 7 locales |
| /erp-ai-services/ | 6 / 102 / 11.5 | 8 / 960 / 3 locales |
| /erp-ai-tech-consulting-advisory/ | 2 / 105 / 8.7 | 4 / 207 / 2 locales |
| /supporting-your-business/ | not in the export (under 1 click) | not listed |

For the query "sap implementation" the site got 29,626 impressions, 10 clicks and an average position of 39. The two SAP pages compete for it. None of these five pages is a traffic asset. The children of /sap-implementation/ are the ones that earn clicks: /sap-modules/ 418 clicks, /sap-for-aviation/ 279, /for-retail/ 104, /for-manufacturing/ 100. Keep the hub URL so those children stay attached.

---

## 1. /erp-ai-services/ (Expertise hub)

**Job:** This is the entry point to Expertise and routes a CIO or CFO to the right capability. The top half does this job: the cards for enterprise apps, data and AI. Then an old WordPress sales page is joined on underneath, so the job fails.

**Verdict:** Rewrite. Keep the card section and delete everything below it.

**Accuracy:**
- The MDX anchors link to unrelated pages. "AI", "Select ERP systems that fit", "Configure systems that match", "ERP" and "Faulty systems create compliance issues" all go to `/sap-btp-cockpit-issues/`. "Break into ERP consulting" and "address stakeholder concerns" go to `/best-sap-technical-change-management-tools-2025/`. "Business cases" goes to a project-charter post.
- "SAP Joule: what your licence includes" is fine, but it needs a date. Joule's base and premium scope changed with the 2025 SAP Cloud ERP packaging.

**Unsupported claims (client-list.md does not support any of these):**
- "20+ hours per week … $50K+ in lost productivity every month"
- "easily add $100K+"
- "$10K to solve today will cost $100K"
- "Some companies never recover"
- "Most of my AI work has been for public sector, aviation, defence and retail": retail AI work is unsupported.
- "84 government entities" (Oracle EBS to Fusion) **is supported**, by DGE Tier 1.

**Slop and voice (worst 5):**
1. "Don't Let ERP and AI Problems Destroy Your Business" → "If a programme is slipping, talk to me before the next change order."
2. "The companies that act fast are the ones that survive and thrive…" → delete.
3. "We set everything up… It fits you, not the other way around." This uses "we" and an X-not-Y sentence. → "I map the design to how your finance and operations teams already close the month."
4. "Build compelling business cases that get executive approval" → "I build the business case your CFO will defend at the board: cost, benefit, payback year."
5. "No jargon, just clarity." → delete.

**Structural tells:** six repeated three-bullet blocks, a two-part fear section ("Don't let…" and "The cost of waiting…"), Title Case H2s, "→ Why?" filler, and two CTAs with panic wording ("I need immediate assistance"). The careers block is aimed at the wrong audience; it belongs on ERPCV.

**Overlap:** The careers, small-business and SAP-support blocks repeat /supporting-your-business/ and /system-implementation-sap/. The 4-step process repeats the advisory page.

**An expert page would have:**
1. A one-line positioning statement and three entry routes: before you commit, mid-flight, after go-live.
2. The capability map: the existing cards, cut to one line each, with each card linked to its proper hub.
3. Two flagship proofs with numbers: EDGE 25→1 and $60M, Etihad on time in 18 months.
4. How I engage: scoping call, 1–2 week diagnostic, then the engagement.
5. A CTA.

---

## 2. /erp-ai-tech-consulting-advisory/

**Job:** Independent advisory for investors, SMEs and enterprises. This is the clearest "why me" page in the group and mostly does its job. It has 105 impressions at position 8.7 and almost no demand.

**Verdict:** Keep and polish. It is a candidate to absorb /supporting-your-business/ (needs Noel's approval).

**Accuracy:**
- "SAP licenses by user type, Oracle often by processor core" is dated.
  - SAP: RISE and SAP Cloud ERP Private are priced on FUE (Full Use Equivalent), with the 1:1 / 1:5 / 1:30 ratios. SAP ended the RISE Private package in April 2025 and replaced it with SAP Cloud ERP Private (SAP News, Apr 2025; The Register, 11 Jul 2025). Named-user types now apply only to legacy on-premise contracts.
  - Oracle: processor-core pricing is for Oracle Database and middleware. Fusion Cloud ERP is a subscription, usually per hosted named user. This came from my own knowledge and I did not check it against a source. Confirm it in Oracle's cloud service descriptions.
- "Andrew MacFarlane … former Chief Investment Officer, Etihad". client-list.md says "ex-CIO Etihad", and other pages treat CIO as the IT role. Check with Noel which one is right.

**Unsupported claims:**
- "Deloitte, IBM, Accenture, Dell and Covansys" are not in client-list.md.
- "Fortune 500 clients": P&G and Pepsi are marked "TODO confirm" in client-list.md.
- "It is often where I save clients the most" has no number behind it.
- The three priced formats (90-min session with a plan in 24h, 4-week advisory, retainer) appear nowhere in PRD or Brand. Confirm they are real offers.
- The testimonials are on file and supported.

**Slop and voice (worst 5):**
1. "You decide with confidence." → "You leave with a written recommendation and the risks listed against it."
2. "So I look at the close, the numbers and the contract, not only the system." This is an X-not-Y sentence. → "I read the close calendar, the contract and the licence schedule before I look at the system."
3. "Something always goes a little sideways. Good planning keeps it small." This is fine. Keep it.
4. "I measure the outcome." → "I measure the outcome in close days, working capital or headcount, agreed in week one."
5. "Industries" list: "Energy… asset management, maintenance and safety" has no named work behind it. → "Energy: ADNOC."

**Structural tells:** the 9-testimonial wall (repeated on three pages), and the 4-step "How we work" that copies the process on /erp-ai-services/.

**Overlap:** Heavy overlap with /supporting-your-business/: the same vs-big-firm rows, the same FAQ answers (choose ERP, licence negotiation, no disruption) and the same testimonials.

**An expert page would have:**
1. Decisions I am brought in for: selection, SI contract, licence renewal, AI funding.
2. Proof by decision type, each tied to a named client.
3. Licence and contract traps, dated 2026: FUE, the Cloud ERP Private package, Fusion subscription metrics.
4. Engagement formats with real scope.
5. Three hand-picked testimonials.
6. FAQ.

---

## 3. /supporting-your-business/

**Job:** A "rescue and truth-check" landing page that also sorts consulting enquiries from career enquiries. It gets no measurable search traffic. The slug says nothing to a buyer.

**Verdict:** Merge into /erp-ai-tech-consulting-advisory/. This is a candidate only; a redirect needs Noel's approval. Note that `MdxPageLayout.tsx` has slug-specific logic for this page.

**Accuracy:**
- FAQ: "Sure Step for Microsoft Dynamics … The phases are similar: discover, prepare, explore, realise, deploy and run." Those six phases are SAP Activate's. Microsoft's current Dynamics 365 guidance is Success by Design (learn.microsoft.com implementation guide), which is methodology-agnostic. Sure Step is legacy. I could not confirm from a source that Success by Design formally "replaced" Sure Step, so the wording should say "current Microsoft guidance".
- "I started in manufacturing": client-list.md marks manufacturing "TODO confirm", and Tier 3 says the career started at EY Internal Audit. Check with Noel.

**Unsupported claims:**
- "When ERP projects go wrong, I'm the person companies call" has no named rescue to back it.
- "Experience from companies your size, in your industry"
- "you'll have my mobile number" needs confirming.
- The testimonials are supported.

**Slop and voice (worst 5):**
1. "I safeguard your investment from the predictable mistakes that turn ERP projects into business disasters." → "I find the three or four decisions that will sink the programme, and I fix them first."
2. "Most of the time, the software didn't fail. What went into it did." This is fine. Keep it.
3. "dashboards look fine but feel off" → "the management pack and the trial balance disagree by month-end."
4. "where we uncover what's really going on inside your systems" → "I review your close timetable, open change requests and data quality report before the call."
5. "No sales pressure, so I tell you the truth even when it costs me" → "I sell no implementation hours, so I have no reason to stretch your programme."

**Structural tells:** the testimonial wall comes before any content, and "we" voice appears in the 3-step process.

**Overlap:** Almost total with page 2 (FAQ, comparison rows, testimonials) and partial with /system-implementation-sap/ (health check, selection).

**If kept, an expert page would have:**
1. The symptoms that a programme is failing: close days, open defects, an SI change-order run-rate.
2. What a 2-week diagnostic produces.
3. One named recovery story.
4. The consulting-or-career router.

---

## 4. /sap-implementation/ (hub)

**Job:** The pillar page for "SAP implementation" and the parent of the high-traffic child URLs. It works well as a link hub through the topic table. It does not rank for its main query: position 39 for "sap implementation", 0.02% CTR on 20.8k impressions.

**Verdict:** Keep and polish. This is the strongest content in the group. Do not move the URL; the children depend on it.

**Accuracy:**
- The FAQ says "The classic five are project preparation, business blueprint, realisation, final preparation, and go-live and support". That is ASAP, which is legacy. The current method is SAP Activate's six phases: Discover, Prepare, Explore, Realize, Deploy, Run. Say that, and call ASAP the old method.
- The phase numbering contradicts itself. The overview cards run 01–06, the headings run "Phase 0" to "Phase 5", and neither matches the Activate phase names. Align them.
- "now runs many of the world's largest organisations" is vague but harmless. The SAP acronym and the 1970s founding date are correct (founded 1972).
- There is no mention of SAP Cloud ERP / Cloud ERP Private naming (2025), of ECC mainstream maintenance ending in 2027, or of the 2030 extended option. A 2026 pillar page needs these.

**Unsupported claims:**
- "Reducing order processing time by 40 percent" is presented as an example. Label it as one.
- "Moving from Oracle or Microsoft? I've helped teams make both moves." client-list.md has no Oracle-to-SAP or Dynamics-to-SAP programme. Verify it.
- "25 years in SAP implementation" is fine (25+ years in ERP).

**Slop and voice (worst 5; there are many X-not-Y sentences):**
1. H1 "SAP Implementation Can Get Messy. That's Why You Plan It Properly" is in Title Case. → "SAP implementation: the phases, the decisions and the traps."
2. "The goal isn't to make it perfect. It's to make it clear." → delete.
3. "The hard part is not installing SAP. It's aligning people, timing and decisions…" → "Most delays I see come from three late decisions: scope, deployment model and who signs off design."
4. "hypercare is a focused response unit, not extended support" → "Hypercare runs 6–8 weeks with a named team, a daily defect call and an exit criterion."
5. "treat SAP implementation as a shift in how you work, not another IT project" → delete.

**Also:** the title tag says "Services | … Best Practices", which promises a services page. "Don't outsource your brain" works. The "SAP job description generator" tool is aimed at the wrong audience here.

**Overlap:** Cannibalises /system-implementation-sap/ for "sap implementation". Both repeat the same tools list.

**An expert page would have:**
1. A 2026 starting point: ECC deadline, Cloud ERP vs Cloud ERP Private, greenfield, brownfield or selective.
2. The Activate phases, with the decisions and exit gates for each.
3. The topic table (keep it).
4. Budget and timeline ranges, linked to the cost post (2,349 clicks).
5. Why programmes fail, with one named example (Etihad 18 months, TII greenfield).
6. FAQ.

---

## 5. /system-implementation-sap/

**Job:** Noel's SAP service page: health check, suitability, licences, integration, delivery oversight. It is clean, specific, written in first person and mostly in house voice. 9 clicks on 5.6k impressions, position 51.

**Verdict:** Keep and polish. Retitle it to target SAP advisory or health-check intent instead of "SAP implementation", and leave that query to the hub.

**Accuracy:**
- "RISE with SAP public vs private cloud" and "before a RISE with SAP contract" use pre-2025 naming. Since April 2025 the packages are SAP Cloud ERP (public) and SAP Cloud ERP Private, priced on FUE (SAP News Apr 2025; The Register 11 Jul 2025; SAP Learning "SAP Cloud ERP Private in the context of SAP Business Suite"). Mention the RISE branding as "formerly".

**Unsupported claims:**
- "Where my writing has appeared": the SAP Press blog, Techronicler, InfoSites, IPS, TechBullion and MSN are not in client-list.md. Ask Noel for the links.
- "Most of the programmes I am asked to look at fit one of three patterns" is plausible but has no figure behind it.
- The testimonials are supported.

**Slop and voice (fewest problems in the group):**
1. "so my advice is about your business, not about selling more work" (X-not-Y) → "I am paid by you only. No SI margin, no licence commission."
2. "sized to what the scoping found, not to a standard package" → "sized to what the scoping found."
3. "faster, clearer and easier to run" is a three-item tell. → "closes faster and needs fewer workarounds."
4. "Five SAP careers set to grow in 2026" sits off-audience on a CIO page. → drop it.
5. The H2 "How I help" is fine. The 9-testimonial wall is not. → three testimonials (MacFarlane, Boukadida, Papamichael).

**Overlap:** "sap implementation" intent and the tools list overlap with the hub. Health check and selection overlap with /supporting-your-business/.

**An expert page would have:**
1. Three entry points (keep).
2. The six services, each with its deliverable and typical duration.
3. A health-check sample output: the categories and how severity is scored.
4. Licence renewal under FUE and Cloud ERP Private.
5. Three testimonials.
6. A CTA.

---

## Summary across the group

1. None of the five earns meaningful clicks: 2–27 clicks per URL across all locales over 16 months, from 22 Jan 2025 to 21 May 2026. Their value is in conversion and internal linking. The traffic sits in the /sap-implementation/ children and the cost and Activate posts.
2. Consolidation: merge /supporting-your-business/ into /erp-ai-tech-consulting-advisory/ (candidate only). Turn /erp-ai-services/ into a pure routing hub. Keep both SAP pages, but split the intent: the hub targets "SAP implementation" and system-implementation-sap targets SAP advisory and health checks.
3. Unsupported claims to remove or verify:
   - the invented cost-of-waiting figures on /erp-ai-services/ ($50K, $100K, 20+ hours)
   - the "worked with" names on the advisory page (Deloitte, IBM, Accenture, Dell, Covansys)
   - the press list on system-implementation-sap
   - "I started in manufacturing" and the Oracle/Microsoft-to-SAP moves
   - the MacFarlane title (Chief Investment Officer vs CIO)
4. Dated facts:
   - the ASAP "5 phases" FAQ should become SAP Activate's six phases
   - RISE naming should become SAP Cloud ERP / Cloud ERP Private (Apr 2025)
   - "SAP licenses by user type" should become FUE
   - "Oracle by processor core" should become a Fusion per-user subscription
   - Sure Step should become Success by Design
5. Voice: the same nine testimonials appear on three pages; use three per page at most. Fix the Title Case H1s and H2s on /erp-ai-services/ and /sap-implementation/, the many X-not-Y sentences on the hub, and the broken anchor links in the erp-ai-services MDX that point to /sap-btp-cockpit-issues/.

Sources checked:
- [SAP News, SAP Cloud ERP Private package (Apr 2025)](https://news.sap.com/2025/04/sap-cloud-erp-private-package-accelerate-transformation)
- [The Register, 11 Jul 2025](https://www.theregister.com/2025/07/11/more_license_upheaval_to_come/)
- [SAP Learning, Cloud ERP Private](https://learning.sap.com/courses/introducing-the-rise-with-sap-methodology-for-sap-partners-and-customers/explaining-the-role-of-sap-cloud-erp-private-in-the-context-of-sap-business-suite)
- [SAP Private Cloud Metering (FUE)](https://support.sap.com/en/my-support/systems-installations/glac/private-cloud-metering.html)
- [Microsoft Learn, Success by Design](https://learn.microsoft.com/dynamics365/guidance/implementation-guide/success-by-design)
