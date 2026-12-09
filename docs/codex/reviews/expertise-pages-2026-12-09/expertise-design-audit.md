# Expertise pages: unslop design audit (9 Dec 2026)

Live captures at 1440 px, light theme. 17 unique pages (`/ai-governance-framework/` and `/s4hana/` redirect to pages already in the list). All render through `src/components/MdxPageLayout.tsx` with the MDX body styled by `.prose-noel`.

## Two tiers

| Tier | Pages | State |
|---|---|---|
| A, rewritten in 2026 | `/sap-implementation/`, `/system-implementation-sap/`, `/sap-implementation/rise-with-sap/`, `/sap-implementation/sap-modules/`, `/supporting-your-business/`, `/erp-ai-tech-consulting-advisory/`, top half of `/erp-ai-services/` | No images, few bullets, real phase stepper and topic table. Light slop. |
| B, raw WordPress import | `/sap-implementation/s4hana/`, `grow-with-sap/`, `business-one/`, `sap-integration-platforms/`, `sap-for-aviation/`, `for-manufacturing/`, `for-retail/`, `/erp-for-small-business-ai-automation/`, `/ai-governance-services/`, bottom half of `/erp-ai-services/` | 3,000-5,500 words, 9-10 images each, 90-190 bullets, 15-40 headings. Heavy slop. |

## Signs found (shared layout)

1. Banner title forced to capitals (`nd-theme.css:1112`, `.nd-banner h1.nd-display { text-transform: uppercase }`). Left on purpose to hide Title Case titles. Fix the titles, then drop the rule.
2. Banner: short band with a radial peach wash top left and nothing on the right half. The title sits in a 22ch column with 60% of the band empty. No lede, no visual.
3. Contents rail on Tier B pages lists 15-40 entries, many duplicated ("What is SAP for Manufacturing?" twice) and Title Case.
4. Rail items move 3 px on hover (`transform: translateX(3px)`). Decorative motion.
5. Buttons inside the body repeat pressure copy: "I need immediate assistance", "I'm ready to get started", "I want to stop the problems I have".

## Signs found (Tier B content blocks)

1. Generated stock images in the brand orange: laptops with shields, binders with chip logos, tablets in empty factories, refineries at sunset. 9-10 per page. They show nothing true about the work.
2. Images with text baked in: "Building your SAP journey", "AI Use Cases & Governance", the tool-card thumbnails named `Strategies-for-Expanding-Your-Business-...`.
3. One image file `Noel-Local-SEO-...webp` on `/ai-governance-services/` shows a man resembling Noel in front of a blurred crowd. Needs Noel to confirm it is a real photo; the brand rule is real photos of Noel only.
4. Every section is a numbered H3 followed by one line and three parallel bullets ("1. Policy design and oversight structures" + 3 bullets), repeated 6 times per H2.
5. Title Case and question headings everywhere ("Why AI Governance Services Matter?", "How Can I Help You?").
6. Fear blocks: "Don't let ERP and AI problems destroy your business", "The cost of waiting gets worse every day", "Lost productivity: $50K+ every month".
7. Italic "→ Why? ..." lines under each step on `/erp-ai-services/`.
8. Duplicate sections and stray plain-text section labels ("Policy Design and Oversight Structures" as body text above the same H3).

## Verdict

Heavy slop on Tier B, light slop on Tier A. The layout chrome is mostly fine (rail, banner, closing band, footer match the rest of the site). The slop is in the MDX bodies and the banner. A design pass alone cannot fix Tier B: the content itself has to be rewritten shorter, and that has to be repeated in 16 other languages.
