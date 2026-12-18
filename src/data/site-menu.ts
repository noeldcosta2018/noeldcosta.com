// Site menu. One source for the desktop panels, the mobile menu and the footer.
// Classification follows docs/claude/site-inventory.md (every live URL mapped to a
// menu section). All hrefs end with a slash (trailingSlash: true) so no link
// costs a redirect hop.

// icon: a lucide-react icon name drawn beside the link in the desktop panels (Capexo menu style).
export type MenuLink = { label: string; href: string; note?: string; icon?: string; external?: boolean };
export type MenuGroup = { title: string; area?: "apps" | "data" | "ai"; links: MenuLink[] };

export const ARTICLES_INDEX = "/best-sap-articles-for-implementation-noel-dcosta/";
export const CONTACT = "/contact-noel-erp-support/";
export const ABOUT = "/sap-erp-consultant-my-story-noel-dcosta/";
export const ACADEMY = "/ai-academy/";
export const CLIENT_WORK = "/case-studies/";
export const EXPERTISE = "/erp-ai-services/";
export const LINKEDIN = "https://www.linkedin.com/in/noeldcosta/";
export const YOUTUBE = "https://www.youtube.com/@NoelDCostaERPAI";
// Every call is booked through the intake, which sends career advice to the paid ERPCV booking
// and consulting to the free calendar (Noel, 16 November 2026).
export const BOOK_CALL_URL = "https://noeldcosta.com/book-a-call/";

// Noel's other sites.
export const ERPCV = "https://erpcv.com/";
export const ERPCV_ADVISORY = "https://erpcv.com/advisory";
export const ERPCV_DIAGNOSIS = "https://erpcv.com/diagnosis";
export const SAPOPEDIA = "https://ai.sapopedia.com/";
// Books are sold on SAPopedia. Replace with the exact books page when Noel sends it.
export const SAPOPEDIA_BOOKS = "https://ai.sapopedia.com/";

export const EXPERTISE_GROUPS: MenuGroup[] = [
  {
    title: "Enterprise applications",
    area: "apps",
    links: [
      { label: "SAP", href: "/sap-implementation/", note: "Selection, implementation and S/4HANA moves", icon: "Boxes" },
      { label: "Oracle", href: "/erp-ai-services/#oracle", note: "Oracle Fusion and E-Business Suite programmes", icon: "Database" },
      { label: "Microsoft", href: "/erp-ai-services/#microsoft", note: "Dynamics 365 and Power Platform", icon: "LayoutGrid" },
      { label: "ServiceNow", href: "/erp-ai-services/#servicenow", note: "IT and service workflows next to the ERP", icon: "Workflow" },
    ],
  },
  {
    title: "Data & analytics",
    area: "data",
    links: [
      { label: "Databricks", href: "/erp-ai-services/#databricks", note: "One data platform for ERP and the rest", icon: "Layers" },
      { label: "Snowflake", href: "/erp-ai-services/#snowflake", note: "Cloud data warehouse and sharing", icon: "Snowflake" },
      { label: "Reporting and planning", href: "/erp-ai-services/#reporting", note: "Numbers that hold up at month-end", icon: "BarChart3" },
      { label: "Data migration", href: "/why-sap-data-migration-fails-and-how-to-fix-it/", note: "Clean data into the new system", icon: "ArrowRightLeft" },
      { label: "SAP Analytics Cloud", href: "/sap-analytics-cloud/", note: "Planning and dashboards on SAP data", icon: "PieChart" },
    ],
  },
  {
    title: "AI",
    area: "ai",
    links: [
      { label: "Enterprise AI", href: "/erp-ai-services/#enterprise-ai", note: "The few AI use cases worth funding", icon: "Sparkles" },
      { label: "Private AI", href: "/erp-ai-services/#private-ai", note: "AI that keeps your data in your environment", icon: "ShieldCheck" },
      { label: "SAP Joule", href: "/erp-ai-services/#sap-joule", note: "What your licence includes and needs", icon: "MessageSquare" },
      { label: "AI for small businesses", href: "/erp-for-small-business-ai-automation/", note: "Automation sized for a small team", icon: "Store" },
      { label: "AI governance and risk", href: "/ai-governance-services/", note: "Controls before AI touches your ERP", icon: "Scale" },
    ],
  },
];

export const ARTICLE_GROUPS: MenuGroup[] = [
  {
    title: "Articles",
    links: [
      { label: "All articles", href: ARTICLES_INDEX, icon: "Library", note: "The full library, by area" },
      { label: "Enterprise applications", href: `${ARTICLES_INDEX}#enterprise-applications`, note: "SAP, Oracle and Microsoft guides", icon: "Boxes" },
      { label: "Data & analytics", href: "/category/data-and-ai/", note: "Reporting, data platforms and migration", icon: "BarChart3" },
      { label: "AI", href: `${ARTICLES_INDEX}#ai`, note: "Roadmaps, agents and governance", icon: "Sparkles" },
      { label: "Consulting practice", href: `${ARTICLES_INDEX}#consulting-practice`, note: "Methods, careers and frameworks", icon: "Briefcase" },
      { label: "Case studies", href: "/category/sap-case-studies/", note: "Programmes I worked on", icon: "FileText" },
    ],
  },
  {
    title: "Free tools",
    links: [
      { label: "SAP cost calculator", href: "/sap-implementation-cost-calculator/", note: "Estimate an SAP programme budget", icon: "Calculator" },
      { label: "ERP cost calculator", href: "/ai-insights-shiftgearx-noeldcosta/erp-implementation-cost-calculator/", note: "Estimate any ERP programme", icon: "Calculator" },
      { label: "Data migration estimator", href: "/free-data-migration-estimator-sap-oracle-microsoft/", note: "Effort for SAP, Oracle and Dynamics moves", icon: "ArrowRightLeft" },
      { label: "S/4HANA migration assessment", href: "/sap-s4hana-migration-strategy-greenfield-vs-brownfield/", note: "Greenfield, brownfield or selective", icon: "ClipboardCheck" },
      { label: "SAP job description generator", href: "/sap-job-description-generator/", note: "Role descriptions for SAP hires", icon: "UserRound" },
      { label: "SAP solution builder", href: "/sap-solution-builder/", note: "Map your needs to SAP products", icon: "Puzzle" },
    ],
  },
  {
    title: "Library",
    links: [
      { label: "Books", href: "/books/", note: "Short books on SAP careers and AI", icon: "BookOpen" },
      { label: "Consulting career guides", href: "/consulting-career-guides/", note: "Breaking in and moving up", icon: "GraduationCap" },
      { label: "All tools", href: "/simplify-your-business-with-erp-ai-tools/", note: "Every free calculator and generator", icon: "Wrench" },
      { label: "AI insights", href: "/ai-insights-shiftgearx-noeldcosta/", note: "Short notes on AI in the enterprise", icon: "Lightbulb" },
      { label: "YouTube channel", href: YOUTUBE, note: "Talks on SAP, ERP and AI", icon: "CirclePlay", external: true },
      { label: "ERPCV: careers for ERP consultants", href: ERPCV, note: "CVs and career packs for consultants", icon: "IdCard", external: true },
      { label: "SAPopedia: career paths and books", href: SAPOPEDIA, note: "Career paths, courses and books", icon: "Compass", external: true },
    ],
  },
];

export const ABOUT_GROUP: MenuGroup = {
  title: "About Noel",
  links: [
    { label: "My story", href: ABOUT, note: "How I came to ERP and what I do now", icon: "UserRound" },
    { label: "Advisory", href: "/erp-ai-tech-consulting-advisory/", note: "Independent advice before you commit", icon: "Compass" },
    { label: "Partners", href: "/all-our-partners/", note: "Firms I work alongside", icon: "Handshake" },
    { label: "Contributions", href: "/contributions-sap-experts-industry-professionals/", note: "Writing by SAP practitioners", icon: "PenLine" },
    { label: "Write for us", href: "/write-for-us-lets-share-our-experiences/", note: "Share what you learned on a programme", icon: "Send" },
    { label: "Discuss your project", href: CONTACT, note: "A free 30-minute call", icon: "CalendarDays" },
  ],
};

export const LANGUAGE_NAMES: Record<string, string> = {
  en: "English",
  de: "Deutsch",
  es: "Español",
  fr: "Français",
  hi: "हिन्दी",
  it: "Italiano",
  ja: "日本語",
  ko: "한국어",
  nl: "Nederlands",
  pt: "Português",
  ru: "Русский",
  ar: "العربية",
  el: "Ελληνικά",
  hr: "Hrvatski",
  "zh-CN": "简体中文",
  "zh-TW": "繁體中文",
  tr: "Türkçe",
};
