# Accuracy log: expertise hubs (batch 1)

9 Dec 2026. Rules: `accuracy-batch-rules.md`. Findings: `expertise-review-hubs.md`.

Every change below was made in `en.mdx` and in all 16 translations (ar, de, el, es, fr, hi, hr, it, ja, ko, nl, pt, ru, tr, zh, zh-TW). Replacement sentences were written in each language. No `*.raw.mdx` file was touched. No frontmatter, URL, slug or date changed.

Check: `node scripts/check-translation.mjs <locale> --pages erp-ai-services erp-ai-tech-consulting-advisory supporting-your-business sap-implementation system-implementation-sap` passes 5/5 for all 16 locales. The only warnings were there before this batch: links without a locale prefix on sap-implementation, "1970" missing in ar and it, and short zh and zh-TW meta descriptions. A grep of all 17 locales finds none of the deleted figures and none of the removed link targets.

## 1. /erp-ai-services/

1. **Links removed, words kept** (6 links to `/sap-btp-cockpit-issues/`, 2 to `/best-sap-technical-change-management-tools-2025/`, 1 to `/how-to-create-an-sap-implementation-project-charter/`). Reason: the link text has nothing to do with the target page.
   - "[AI]" (twice), "[Select ERP systems that fit]", "[Configure systems that match]", "[ERP]" (Cash flow block), "[Faulty systems create compliance issues]" → `/sap-btp-cockpit-issues/`
   - "[address stakeholder concerns]", "[break into ERP consulting]" → `/best-sap-technical-change-management-tools-2025/`
   - "[business cases]" → project-charter post
   - Kept: "[Plan SAP projects]" → `/mastering-sap-implementation-a-step-by-step-guide-for-2025/`. That link matches its text.
2. **Before:** "### Lost Productivity:" with "Your team wastes 20+ hours per week working around broken systems. That's $50K+ in lost productivity every month just from people doing manual work that should be automated."
   **After:** deleted, heading included. Reason: invented figures. Both sentences existed only for the figures, and the heading would have been left empty. The H3 was removed in all 17 locales.
3. **Before:** "Every month your project drags on, vendors add more costs. Change orders, extended timelines, and "unforeseen complications" can easily add $100K+ to your original budget."
   **After:** "Every month your project drags on, vendors add more costs." Reason: invented figure.
4. **Before:** "Broken [ERP](…cockpit…) systems create inventory mistakes, billing errors, and accounting nightmares that directly impact your cash flow. Some companies never recover from these financial hits."
   **After:** "Broken ERP systems create inventory mistakes, billing errors, and accounting nightmares that directly impact your cash flow." Reason: unsupported claim and a broken link.
5. **Before:** "The longer you wait to fix these issues, the more expensive they become. Problems that cost $10K to solve today will cost $100K to fix six months from now."
   **After:** "The longer you wait to fix these issues, the more expensive they become." Reason: invented figures.
6. **Not changed here:** "Most of my AI work has been for public sector, aviation, defence and retail". The review marks "retail" as unsupported, but the sentence is not in the MDX. It lives in `src/components/pages/ExpertiseAreas.tsx` (line 99). The same claim is in `src/components/pages/AiProjects.tsx` (line 58) and `src/lib/chat-assistant.ts` (line 58). Those files are outside this batch's folders, so whoever owns those components needs to make the change. "84 government entities" is supported and was left alone.

## 2. /erp-ai-tech-consulting-advisory/

1. **Before:** "SAP licenses by user type, Oracle often by processor core, and Microsoft changes its Dynamics pricing every few years."
   **After:** "SAP's cloud ERP subscriptions are measured in Full Use Equivalents (FUE). Oracle Fusion Cloud ERP is a subscription usually priced per user, and processor pricing applies to Oracle Database and middleware. Microsoft changes its Dynamics pricing every few years."
   Reason: the old statement is out of date. The FUE source is SAP News (Apr 2025) and SAP Private Cloud Metering. The review notes that the Oracle point came from the reviewer's own knowledge, not a source. Confirm it in Oracle's cloud service descriptions.

## 3. /supporting-your-business/

1. **Before (FAQ "Which ERP implementation methodologies do you follow?"):** "SAP Activate for SAP, Oracle Unified Method for Oracle, Sure Step for Microsoft Dynamics and IFS's own framework for IFS. The phases are similar: discover, prepare, explore, realise, deploy and run."
   **After:** "SAP Activate for SAP, Oracle Unified Method for Oracle, Microsoft's current Success by Design guidance for Dynamics 365 and IFS's own framework for IFS. SAP Activate's phases are discover, prepare, explore, realise, deploy and run."
   Reason: the six phases are SAP Activate's. Microsoft's current guidance for Dynamics 365 is Success by Design (Microsoft Learn implementation guide). The text says "current guidance" and does not say "replaced", because no source confirms a formal replacement. The claim that all methods share similar phases was dropped.

## 4. /sap-implementation/

1. **Before (FAQ "What are the 5 phases of SAP implementation?"):** "The classic five are project preparation, [business blueprint](…), realisation, final preparation, and go-live and support. Some companies add steps or loop back, which is common."
   **After:** "The classic five come from ASAP, SAP's older method: project preparation, [business blueprint](…), realisation, final preparation, and go-live and support. SAP's current method, SAP Activate, has six phases: Discover, Prepare, Explore, Realize, Deploy and Run. Some companies add steps or loop back, which is common."
   Reason: the answer presented ASAP's five phases as current. The FAQ question was kept because it matches a search query. The phase headings were not renumbered.
2. **Before:** "“Going live” is not a goal. Reducing order processing time by 40 percent is, and everyone from IT to operations should know why the system matters."
   **After:** "“Going live” is not a goal. A target such as reducing order processing time by 40 percent is, and everyone from IT to operations should know why the system matters."
   Reason: makes clear the 40 percent is an example, not a client result.

## 5. /system-implementation-sap/

1. **Before:** "My guides to [RISE with SAP public vs private cloud](/rise-with-sap-public-vs-private-cloud/) and [S/4HANA migration cost](…) cover the main questions."
   **After:** "My guides to [SAP Cloud ERP versus SAP Cloud ERP Private](/rise-with-sap-public-vs-private-cloud/) (RISE with SAP is the programme name) and [S/4HANA migration cost](…) cover the main questions."
   Reason: since April 2025 the packages have been named SAP Cloud ERP and SAP Cloud ERP Private (SAP News, Apr 2025; The Register, 11 Jul 2025). The URL did not change.
2. **Not changed:** "before a RISE with SAP contract" and "[what to negotiate in a RISE with SAP contract]". Both use RISE with SAP as the programme name, not as a package name, so they are still correct.

## Items left for Noel

1. **erp-ai-services, retail AI work:** "Most of my AI work has been for public sector, aviation, defence and retail" is not supported by client-list.md, where Etoile Group's scope is "TODO confirm". The sentence is in `ExpertiseAreas.tsx`, `AiProjects.tsx` and `chat-assistant.ts`, not in the MDX. Should "retail" stay?
2. **erp-ai-tech-consulting-advisory, employers:** Deloitte, IBM, Accenture, Dell and Covansys (in the "I have worked with teams at…" list) are not in client-list.md. Please confirm each name.
3. **erp-ai-tech-consulting-advisory, "Fortune 500 clients":** P&G and Pepsi are marked "TODO confirm" in client-list.md.
4. **erp-ai-tech-consulting-advisory, offers:** are these current offers? The 90-minute strategy session with a two-page plan within 24 hours, the 4-week advisory and the monthly retainer.
5. **erp-ai-tech-consulting-advisory, Andrew MacFarlane's title:** the page says "former Chief Investment Officer, Etihad". client-list.md says "ex-CIO Etihad". Which is correct?
6. **erp-ai-tech-consulting-advisory, Oracle pricing:** please confirm against Oracle's cloud service descriptions that Fusion Cloud ERP is priced per user and that processor pricing covers Database and middleware.
7. **system-implementation-sap, press list:** "Where my writing has appeared" lists SAP Press blog, Techronicler, InfoSites, Inter Press Service, TechBullion and MSN. None of these is in client-list.md. Please send the links.
8. **supporting-your-business:**
   - "I started in manufacturing" is marked TODO in client-list.md, and Tier 3 says your career started at EY Internal Audit.
   - "you'll have my mobile number": please confirm.
9. **sap-implementation:** "Moving from Oracle or Microsoft? I've helped teams make both moves." client-list.md has no Oracle-to-SAP or Dynamics-to-SAP programme.
