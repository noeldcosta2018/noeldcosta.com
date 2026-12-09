# Batch review: expertise page template

Date: 9 December 2026. Branch: `design/expertise-template`, from `master` at `d6ba079c` (after PR 43).
Approved in chat by Noel: "go ahead" on the template batch listed in `README.md`.

## Scope

The 17 pages classed `Expertise` in `src/data/page-sections.json` (the 16 from the accuracy batch plus `/ai-governance-framework/`), in every language. The legacy short paths that share these pages (for example `/for-retail/`) get the same treatment because they render the same content.

No URL, slug, redirect, canonical, hreflang, sitemap or `title`/`metaTitle`/`metaDescription` change. No new dependency.

## Changes

1. **Titles in sentence case.** The banner H1 on expertise pages now shows as written instead of being forced to capitals (`.nd-banner.plain-case`). Other pages keep the capitals until their titles are fixed.
2. **English H1 fixed for 12 pages.** Only the on-page `h1` frontmatter changed; `title` (used for the browser tab and search) did not. Three pages had no `h1` and now have one. Translated H1s were already in sentence case and are unchanged. The words are unchanged; the page rewrites will change them.
3. **Banner summary.** Expertise banners without an `excerpt` now show the page's own `metaDescription` (already written and translated for every language) as the lede. This fills the empty banner with one plain sentence about the page.
4. **Generated pictures removed.** At render time, every Markdown image in an expertise page body is dropped (1,734 across 289 files; 0 left). These were AI-generated stock scenes in the brand orange, pictures with titles baked in, and a picture of a man who resembles Noel that nobody has confirmed. Where a picture linked to a free tool, the link moves onto the tool's heading, so the tool stays one click away. The `hero` figure at the top of the body is also not shown on these pages. The image files and the MDX stay untouched, so this is fully reversible in one file.
5. **Contents rail.** The 3 px sideways nudge on hover is gone (all pages). Hover now only darkens the text.

## H1 log (English)

| Page | Old | New |
|---|---|---|
| erp-ai-tech-consulting-advisory | none (title "Tech, AI and ERP Consulting across Multiple Industries") | Tech, AI and ERP consulting across multiple industries |
| sap-implementation | SAP Implementation Can Get Messy. That's Why You Plan It Properly | SAP implementation can get messy. That's why you plan it properly |
| s4hana | SAP S/4HANA: What It Brings to the Table | SAP S/4HANA: what it brings to the table |
| grow-with-sap | none (title "GROW with SAP: Guide to Scalable Cloud ERP for SMBs") | GROW with SAP: guide to scalable cloud ERP for SMBs |
| business-one | What Is SAP Business One? | What is SAP Business One? |
| sap-integration-platforms | SAP Integration Suite: Tools, Licensing, and Real-World Scenarios | SAP Integration Suite: tools, licensing and real-world scenarios |
| sap-for-aviation | none (title "SAP Solutions for the Aviation Industry: Efficiency & Innovation") | SAP solutions for the aviation industry: efficiency and innovation |
| for-manufacturing | SAP for Manufacturing: Implementation, Integration & Solutions | SAP for manufacturing: implementation, integration and solutions |
| for-retail | SAP for Retail: Implementation, Optimization & Insights | SAP for retail: implementation, optimization and insights |
| erp-for-small-business-ai-automation | ERP for Small Business: Simple Systems That Actually Work | ERP for small business: simple systems that actually work |
| ai-governance-services | AI Governance Services for ERP, SAP, and Enterprise AI Deployments | AI governance services for ERP, SAP and enterprise AI deployments |
| ai-governance-framework | AI Governance framework: Are You in Control, or Is AI Controlling You? | AI governance framework: are you in control, or is AI controlling you? |

Reason: VOICE.md requires sentence-case headings; the forced capitals were only hiding Title Case.

## Not done in this batch

1. The page's "moment" in the banner (a dated timeline or decision table). It depends on the content of each page, so it belongs to the page rewrites.
2. Body structure (fear sections, 90-190 bullets, bold H3s). Page rewrites, starting with aviation.
3. `hero` and `heroAlt` frontmatter still point to the generated images. They may be used for social previews; replacing them needs real pictures.
4. Some titles still use words VOICE.md avoids ("solutions", "innovation", "journey"). Rewording waits for the rewrites so English and the 16 translations change together.

## Checks

See the end of this file, filled in after the build and browser checks.

### Results

1. `tsc --noEmit` and ESLint on the two changed components: clean.
2. A test of the image filter on all 289 MDX files of the 17 pages: 1,734 images in, 0 out, no empty links left.
3. `npm run build`: passed.
4. Local production server: 18 paths (the 17 pages plus `/for-retail/`) in English at 1440 px, Arabic at 1440 px and English at 390 px, 54 loads. All return 200 with no page errors, no sideways scroll, no raw Markdown, the title not in capitals and a lede in the banner. No body images are left except the referee photos in the testimonial block and one YouTube poster on `/supporting-your-business/`; both are real and stay.
5. Screenshot of `/sap-implementation/sap-for-aviation/`: sentence-case title, summary line under it, body starts with text.
6. `/ai-governance-framework/` redirects to `/ai-governance-services/` today, so its new English H1 is not visible. Harmless; noted.
7. Not tested: screen reader, page speed (removing about 100 images per page should only help).
