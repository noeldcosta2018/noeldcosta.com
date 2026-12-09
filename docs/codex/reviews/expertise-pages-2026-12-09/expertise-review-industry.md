# Expertise review: integration, aviation, manufacturing, retail pages

Reviewed 9 December 2026. Read only. Sources: English MDX in `worktrees/unslop/content/pages/<slug>/en.mdx` (all four `updated: 2026-10-08`), live text extracts, house rules (VOICE.md, BRAND.md, BUYER-CEO.md, CLAUDE.md, blog-editor.md, client-list.md).

## Search evidence (dated)

Search Console export `https___noeldcosta.com_-Performance-on-Search-2026-05-24.xlsx`, Pages sheet, 16 months, 22 Jan 2025 to 21 May 2026. English URL only, then all languages summed from `priority-urls.md` (same export).

| URL | EN clicks / impr / avg pos | All languages (rank in priority list) |
|---|---|---|
| /sap-implementation/sap-for-aviation/ | 164 / 19,168 / 21.5 | 279 / 31,186, 11 langs (#38) |
| /sap-implementation/for-retail/ | 37 / 21,016 / 31.6 | 104 / 48,705, 9 langs (#62) |
| /sap-implementation/for-manufacturing/ | 22 / 10,145 / 35.4 | 100 / 35,110, 11 langs (#63) |
| /sap-implementation/sap-integration-platforms/ | 33 / 15,889 / 29.8 | 91 / 42,416, 9 langs (#66) |

Aviation is the only page with real traction, and its translations rank better than the English (ko 6.8, es 10.1, ru 10.1, ja 11.7). All four have high impressions and CTR under 1%, which is a page-quality and title problem more than a discovery problem. Every URL and locale stays (protected). Neighbouring pages that compete for the same queries: `/sap-cpi/` (554 clicks, #16), `/sap-integration-suite-delivery-delays/` (#99), `/best-erp-for-manufacturing/` (394, #26), `/sap-manufacturing-industry-secrets/` (319, #33), `/sap-pp-production-planning/` (1,536, #5).

## Fact checks used across pages (official or dated sources)

1. PI/PO 7.5 mainstream maintenance ends 31 Dec 2027. Extended maintenance to 31 Dec 2030 is optional and paid (+2 points). Sources: SAP NetWeaver 7.5 maintenance strategy blog (blogs.sap.com); learning.sap.com "Understanding the rationale for a migration"; SAPinsider "Why 2027 must be the baseline" (2026).
2. "CPI" is the old name (SAP Cloud Platform Integration). The current name is the Cloud Integration capability of SAP Integration Suite (SAP Cloud Platform became SAP BTP in January 2021).
3. Edge Integration Cell is a released, optional hybrid runtime of Integration Suite for on-premise-only flows and the SAP-recommended PI/PO landing option (architecture.learning.sap.com ref-arch 8566b4).
4. Event messaging: SAP Event Mesh, the Event Mesh capability in Integration Suite, and SAP Integration Suite, advanced event mesh (Solace based) are separate offerings (sap.com advanced-event-mesh page; learning.sap.com).
5. Integration Suite is sold in Starter/Standard/Premium plans with included monthly messages. A message over 250 KB is billed as one more message per 250 KB (sap.com integration-suite/pricing). The included message counts differ across regional pages, so link the page and do not quote a number.
6. SAP Data Intelligence Cloud: no new subscriptions (SAP Note 3423165). Datasphere inside SAP Business Data Cloud is the direction (sap.com Business Data Cloud, 2025).
7. Digital Access counts only the initial creation of documents in nine types. Read, update and delete do not count (SAP Digital Access webinar 2019; SAP KBA 3004348). The DAAP incentive ran to 31 Dec 2021 (SAP News, May 2020), with a reported extension to end 2022 (ASUG/Anglepoint). It is not a current offer.
8. SAP ME and SAP MII 15.5: mainstream maintenance ends 31 Dec 2027, extended to 2030. SAP Digital Manufacturing is the successor but has no upgrade path (Infosys; SAP Community EA knowledge base; confirm in the SAP PAM).
9. SAP IoT (BTP) is retired. Predictive Asset Insights customers are being moved to SAP Asset Performance Management (SAP Community blog, 2022). "SAP Predictive Maintenance" (PdMS) is an older, superseded product.
10. The HCL MRO add-on is HCLTech iMRO/4 / iMRO Digital Core, an SAP-certified add-on for S/4HANA, resold by SAP from 2020 as "SAP EAM, add-on for MRO by HCL" (ITPro 2020; sap.com partner listing). Check the current SAP price list before naming it as SAP-resold.
11. SAP Emarsys was renamed SAP Engagement Cloud on 19 Feb 2026 (news.sap.com, 19 Feb 2026). SAP Customer Data Platform still appears as an integration on that page.
12. F&R 5.2 general maintenance ends 31 Dec 2027 (SAP Notes 1648480 and 2240592, via a secondary mirror; confirm in the PAM). The S/4HANA path is Unified Demand Forecast in CAR plus SAP Replenishment Planning or Predictive Replenishment (SAP Community EA article).
13. SAP's current POS offers are SAP Customer Checkout, cloud edition, and SAP Omnichannel Point-of-Sale by GK (help.sap.com, 2023; sap.com). "SAP POS" as a standalone product is dated.

---

## 1. /sap-implementation/sap-integration-platforms/ (5,769 words in MDX)

**Job.** Help a CIO pick integration tooling for S/4HANA and avoid licence surprises. It names the right topics (tools, indirect access, cost) and then answers none of them with a decision. The page never mentions the PI/PO 2027 deadline, which is the reason most buyers search this topic.

**Verdict.** Rewrite and cut to about 1,800 words. Move the CPI explanation to `/sap-cpi/`, which carries six times the traffic.

**Accuracy**
1. "PI/PO is still supported... there is no forced switch". Mainstream maintenance ends 31 Dec 2027 and paid extended maintenance runs to 2030 (fact 1).
2. "SAP CPI, or Cloud Platform Integration". This is the dated name. Use Cloud Integration, a capability of SAP Integration Suite (fact 2).
3. "SAP BTP Integration Services". No such product exists.
4. Edge Integration Cell is never mentioned (fact 3). "Event mesh capabilities" is too vague (fact 4).
5. "Open Connectors" is listed as core. Its lifecycle is unclear (SAP KBA 3170197 mentions a removal date), so verify before naming it.
6. "SAP Data Intelligence" is presented as current. It has no new sales (fact 6).
7. "Starting tiers typically begin around €1,000 to €2,000/month", "MuleSoft ~$18K+/year" and "15 to 30% annual change cost" have no source. Replace them with the edition and message model (fact 5) or cut them.
8. "A mobile app checking stock levels", "CRM pulling pricing" and "BI tool pulls reports" are wrong as licence examples: Digital Access counts document creation only (fact 7). "DAAP incentives" ended in 2021/2022. "SAP Passport" is a trace tool, not a licence monitor. The SAP tool is the Digital Access Evaluation service.
9. "Dell Boomi" has been Boomi since its 2021 divestment.

**Unsupported claims.** "I have seen teams stuck for days..." and "I have seen projects get stuck..." have no source. client-list.md gives no integration programme, so none of this is supported.

**Slop (worst 5)**
1. "can feel like solving a puzzle where some pieces just do not seem to fit" → "PI/PO leaves mainstream maintenance on 31 December 2027. If you run it, you have about a year to choose a target."
2. "Not perfectly clear, maybe, but clear enough... At least, that's the hope." → cut.
3. "It can either hold the entire landscape together or quietly cause friction" → "Integration is where S/4HANA timelines slip, because interfaces get tested last."
4. "No jargon. No fluff. What you'll find here isn't theory." → cut.
5. "These steps are rarely urgent. But later, they save hours. Sometimes days." → cut.

**Structural tells.** Five H2s each open a 1-6 numbered set of three-bullet cards. "What is indirect licensing?" duplicates section 7. Headings are numbered Title Case. The FAQ intro talks about "how long it really takes, what it might cost", which is about implementation, not integration. Anchor text is mismatched, for example "SAP Integration Suite" links to sap-vs-oracle and "SAP Integration Suite, CPI, PI, and BTP" links to business-one.

**Overlap.** This page overlaps `/sap-cpi/` and `/sap-integration-suite-delivery-delays/`. The parent page's "Phase 3: data and integration" section should link here.

**Outline**
1. The 2027 PI/PO deadline and your three options (Integration Suite cloud, Edge Integration Cell, third-party).
2. What sits inside Integration Suite today, with released and preview items marked.
3. When MuleSoft, Boomi or Informatica beats SAP's tools.
4. Digital Access: what is counted and what is not.
5. How to cost it: editions, messages, the 250 KB rule, change effort.
6. FAQ (max 8).

---

## 2. /sap-implementation/sap-for-aviation/ (5,510 words)

**Job.** Show an airline or MRO CIO/CFO that I understand airline finance and maintenance in SAP. This should be the strongest page, because Etihad is real (client-list Tier 1) and three ex-Etihad referees are on file. As written it is generic, and it misstates what I did at Etihad.

**Verdict.** Keep the URL. Rewrite around sourced Etihad finance work and cut to about 2,000 words. It has the best traction of the four, so protect the title intent ("SAP for aviation").

**Accuracy**
1. "I have spent 25 years inside this industry, from day-to-day operations at Etihad". The source says 25 years in ERP, with Etihad SAP Finance and CoE from 2017.
2. "At Etihad, we leaned on PM to cut down AOG events" and "With SAP S/4HANA and modules like MM, PM, and FI, we started linking the silos". client-list scope is FI/CO, route profitability, reporting, analytics and RPA. PM/MM and S/4HANA at Etihad are not supported.
3. "SAP TM and BTP help simulate and recover" flight ops. SAP TM is freight transportation management, not airline ops recovery. Crew and ops control run on dedicated airline systems, not SAP HCM.
4. "SAP MRO Extension by HCL". The correct name is HCLTech iMRO/4 / iMRO Digital Core, an SAP-certified add-on (fact 10). "SAP Predictive Maintenance" and "IoT Integration" are superseded (fact 9). "SAP Event Management" for turnaround is a legacy component, so verify or cut.
5. "SAP CDP and Emarsys": Emarsys is SAP Engagement Cloud since Feb 2026 (fact 11). "Lufthansa... Singapore Airlines are known examples" has no source. Use Lufthansa Technik only if an SAP customer story can be cited.

**Invented anecdotes.** Cut "A fleet manager once told me, 'We stopped reacting...'", "I once sat through a fleet review where the AI model flagged wear patterns", and "Reconciliations that used to take days were resolved in a few hours". None has a source.

**Slop.** "The aviation industry moves fast." → "Etihad flies 100+ aircraft. I built flight-level P&L across 1,000+ weekly flights in SAP." "digital aviation transformation" is used three times in bold → cut. "Not because it solves everything, but because it gives structure" is an X-not-Y sentence → "SAP gives finance, maintenance and procurement one record." "No spin. Just what works." → cut. The page has two module sections ("Key SAP modules relevant to aviation" and "SAP modules that matter most in aviation") and stray inline CSS blocks rendered as text (lines 60, 170, 239, 337, 401).

**Outline**
1. What I built at Etihad: route profitability and flight-level P&L in FI/CO, the CoE, and the $400M+ / $36M figures with a MacFarlane quote.
2. Where SAP fits in an airline and where it does not (finance, MRO, procurement vs crew/ops/revenue systems).
3. MRO on S/4HANA Asset Management plus iMRO.
4. Route and fleet cost: CO-PA design choices.
5. AI that is released today (Joule, embedded S/4HANA AI), with previews marked.
6. FAQ.

---

## 3. /sap-implementation/for-manufacturing/ (5,440 words)

**Job.** Help a manufacturing CIO plan PP/QM/PM/EWM and the shop-floor layer. It reads as a module glossary, it uses product names that are going out of date, and it has no planning (PP/DS, IBP) depth. client-list.md says Manufacturing is "Multiple via earlier career // TODO confirm named clients". No named support.

**Verdict.** Cut to about 1,500 words. Make it a decision page that links to `/sap-pp-production-planning/` and `/best-erp-for-manufacturing/`.

**Accuracy**
1. "SAP MES" is not a product name. "SAP DMC: Digital Manufacturing Cloud" is now SAP Digital Manufacturing.
2. SAP ME and MII are presented as current choices. Their mainstream maintenance ends 31 Dec 2027 (fact 8).
3. "SAP IoT for manufacturing" is retired (fact 9).
4. "SAP PM" is Maintenance Management in S/4HANA Asset Management.
5. PP/DS (embedded in S/4HANA) is missing.
6. "Built-in AI recommendations" in DMC needs a released-feature source.
7. The 7Ms list is a fishbone teaching aid and adds nothing.

**Invented anecdotes.** Cut "I remember walking through a facility where everyone was relying on spreadsheets", "I've heard engineers say, 'We thought it was just a few minutes'", and "I have seen plants shift from reactive firefighting... by introducing one or two well-placed AI tools".

**Slop.** "Manufacturing doesn't get talked about much in the context of innovation." → cut. "Not just as software, but as the system..." is an X-not-Y sentence. "in practice, it changes everything. Or at least, it can." → cut. "honestly, it works better than expected" → cut. "we've pulled together" breaks first person. Structural tells: the H2 "What is SAP for manufacturing?" appears twice, the H2 "Digital manufacturing capabilities with SAP" appears twice with the same six cards, and there are seven 1-6 card sets.

**Outline**
1. Pick your production model first (discrete, process, repetitive, ETO) and what it means for PP vs PP-PI.
2. Planning depth: MRP Live, PP/DS, IBP.
3. The shop-floor decision before 2027: SAP Digital Manufacturing vs staying on ME/MII vs a third-party MES.
4. Quality, maintenance and EWM: what to phase.
5. FAQ.

---

## 4. /sap-implementation/for-retail/ (5,314 words)

**Job.** Help a retail CIO scope S/4HANA retail, CAR, forecasting and omnichannel. This is the riskiest page of the four, because it contains fabricated case studies.

**Verdict.** Cut to about 1,500 words and remove all case numbers now. Etoile Group (retail/luxury) is on the client list but marked "TODO confirm scope", so it cannot be used yet.

**Fabricated content (must remove)**
1. "Forecast accuracy improved by 28%", "Markdown frequency dropped 19%", "Shrinkage reduced 14%", "Restocking time dropped 35%", "Spoilage... decreased 20%", "from 12 minutes to under 3 seconds", "Cancelled online orders decreased by 42%", "94% on-time".
2. "inventory accuracy by as much as 25%" and "one client saw a double-digit boost in email conversion".
3. "a regional food retailer in the UAE used SAP EWM and F&R" and "I once worked with a planner who rebuilt a whole range in two weeks".
4. The "We start by listening" / "we've seen cases" voice. The "How can I help" block says "manufacturing-led transformations", a copy-paste from the manufacturing page.

**Accuracy**
1. "SAP F&R" is shown as an S/4HANA module. It runs on SCM, with maintenance to 2027 (fact 12).
2. "SAP POS is a register" is dated (fact 13).
3. "SAP PP-PI" for grocery retail is a manufacturing module. Retail uses batch/shelf-life and FEFO in EWM.
4. "SAP Asset Intelligence Network" and "EAM handles warranty claims" are wrong. Warranty is LO-WTY / SAP Service.
5. "order orchestration engine in SAP S/4HANA Retail" should be SAP Order Management foundation or Commerce Cloud order management. Verify the current name.
6. "SAP S/4HANA for fashion and vertical business" is correct and should be kept.
7. "ESG reports are formatted automatically... CSRD" overclaims. Name SAP Sustainability Footprint Management or Green Ledger, or cut.
8. The Adidas / Carrefour / M&S / Al-Futtaim usage claims each need an SAP customer story or must go. "Emarsys" is now Engagement Cloud.

**Slop.** "Retail moves fast." → cut. "SAP is one of the few that is." → cut. "It adds up faster than you think." → cut. "Let's talk. No pressure. Just clarity." → cut. The page also has "SAP for specific retail sectors" as both an H2 and an H4, and repeats the sector cards under an AI heading.

**Outline**
1. S/4HANA retail and fashion: what the industry solution covers.
2. CAR and Unified Demand Forecast: your data and forecast layer.
3. Replenishment after F&R.
4. Omnichannel: POS (GK / Customer Checkout), Commerce Cloud, order management.
5. FAQ.

---

## Group summary

1. None of the four pages does its job for a CIO/CFO. They are 5,300-5,800-word module glossaries with stacked three-bullet card sets, Title Case numbered headings and boilerplate "How can I help" and FAQ intros. Two pages repeat an H2 word for word.
2. Retail has fabricated case-study metrics and aviation has invented Etihad scope (PM, AOG, S/4HANA) plus made-up quotes. Fix both before any other edit, because they contradict CLAUDE.md "no invented clients, numbers or outcomes".
3. Product facts are stale on every page: PI/PO 2027/2030, the CPI and Event Mesh naming, Edge Integration Cell, ME/MII 2027, DMC naming, SAP IoT, F&R, SAP POS, Emarsys to Engagement Cloud, Digital Access read-only rules and DAAP.
4. Search data (22 Jan 2025 to 21 May 2026) shows that aviation is worth a proper rewrite (279 clicks, translations ranking 7-12). The other three have high impressions and CTR under 0.5% in English, so cutting them to about 1,500 words and sharpening the titles carries little risk. All URLs and locales stay.
5. Order: retail (remove fabrications) → aviation (Etihad facts and testimonials) → integration (2027 angle; send CPI depth to /sap-cpi/) → manufacturing (link to PP and best-ERP pages). Each needs Noel to confirm the facts first: Etihad module scope, any manufacturing/retail client he can name, and the hero image source (the `/images/heroes/*.webp` factory, store and hangar scenes look generated).
