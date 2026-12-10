import Link from "next/link";
import { translator } from "@/i18n";
import type { Locale } from "@/lib/locales";
import { localizeHref } from "@/lib/link-repair";

// Anchored expertise sections on /erp-ai-services/ in every published
// language. The English strings are keys into src/i18n/locales/<locale>.json;
// anchors (ids) stay English so menu links work in every locale. Each anchor is a
// destination in the Expertise menu. Copy comes from the approved revamp plan
// (section 4.3), plus ServiceNow (added by Noel, 8 October 2026). Proof lines and
// the Oracle and Microsoft detail come from client-list.md and published
// recommendations (10 December 2026); no claims
// beyond them.

type Item = {
  id: string;
  title: string;
  text: string;
  link?: { label: string; href: string };
  /** A short sourced proof line under the text: client and scale. */
  proof?: string;
};
type Area = { id: string; num: string; name: string; color: string; claim: string; items: Item[] };

const AREAS: Area[] = [
  {
    id: "enterprise-applications",
    num: "01",
    name: "Enterprise applications",
    color: "var(--area-apps)",
    claim: "Choose the right system. Make the implementation work.",
    items: [
      {
        id: "sap",
        title: "SAP",
        text: "Selection and business case, the S/4HANA route (greenfield, brownfield or selective), and oversight of an SI-led programme from blueprint to post-go-live.",
        link: { label: "SAP implementation", href: "/sap-implementation/" },
        proof: "Etihad Airways: SAP Finance Transformation, live in 18 months",
      },
      {
        id: "oracle",
        title: "Oracle",
        text: "The move from Oracle E-Business Suite to Oracle Fusion Cloud: the migration strategy, the target architecture and the oversight of the programme. As Digital Executive Advisor to the UAE Department of Government Enablement, I advised on this move across 84 government entities, and on the SAP and Oracle landscape around it.",
        link: { label: "Oracle ERP vs SAP", href: "/oracle-erp-vs-sap/" },
        proof: "UAE Department of Government Enablement: 84 entities",
      },
      {
        id: "microsoft",
        title: "Microsoft",
        text: "Microsoft Dynamics delivery with the Sure Step method, and finance reporting on Microsoft tools. At Etihad Airways, the finance roadmap I helped define and deliver used Microsoft reporting and robotic process automation alongside SAP. As Managing Partner at DXC for the Middle East and Africa, I led its SAP, Oracle and Microsoft practices.",
        proof: "Etihad Airways and DXC Technology, Middle East and Africa",
      },
      {
        id: "servicenow",
        title: "ServiceNow",
        text: "ServiceNow for the workflows around your ERP. SAP runs the structured transactions, ServiceNow runs the service and approval work around them, and the value comes from connecting the two.",
        link: { label: "ERP modernization with SAP and ServiceNow", href: "/erp-modernization-sap-servicenow/" },
        proof: "Oil company in Nigeria: SAP and ServiceNow integration",
      },
    ],
  },
  {
    id: "data-and-analytics",
    num: "02",
    name: "Data & analytics",
    color: "var(--area-data)",
    claim: "Bring your data into the decisions that matter.",
    items: [
      {
        id: "databricks",
        title: "Databricks",
        text: "A data foundation that joins ERP data with the rest of the business, including Databricks. The starting point is what people need to know, not how many dashboards to build.",
        link: { label: "What Databricks is used for", href: "/what-is-databricks-used-for/" },
      },
      {
        id: "snowflake",
        title: "Snowflake",
        text: "Snowflake for analytics across your ERP and operations data. I connect the ERP through middleware that can serve your other systems too, and size the contract from real usage.",
        link: { label: "Snowflake vs Databricks", href: "/snowflake-vs-databricks/" },
      },
      {
        id: "reporting",
        title: "Reporting and planning",
        text: "Finance and management reporting that holds up at month-end close, on Microsoft or SAP reporting tools, with planning across your ERP and other systems.",
      },
      {
        id: "sap-analytics-cloud",
        title: "SAP Analytics Cloud",
        text: "Planning and reporting on SAP data with SAP Analytics Cloud.",
        link: { label: "SAP Analytics Cloud", href: "/sap-analytics-cloud/" },
      },
    ],
  },
  {
    id: "ai",
    num: "03",
    name: "AI",
    color: "var(--area-ai)",
    claim: "Decide where AI is useful. Then make it work.",
    items: [
      {
        id: "enterprise-ai",
        title: "Enterprise AI",
        text: "Choosing the few use cases worth funding, and dropping the rest. Most of my AI work has been for public sector, aviation, defence and retail organisations.",
        link: { label: "AI governance and risk", href: "/ai-governance-services/" },
      },
      {
        id: "private-ai",
        title: "Private AI",
        text: "Private AI, where company information must stay under your control.",
        link: { label: "AI governance framework", href: "/ai-governance-framework-guide-building-a-responsible-ai-plan/" },
      },
      {
        id: "sap-joule",
        title: "SAP Joule",
        text: "What your licence includes and what Joule needs to be useful in your processes.",
        link: { label: "SAP Joule articles", href: "/tag/sap-joule/" },
      },
      {
        id: "ai-for-small-businesses",
        title: "AI for small businesses",
        text: "Practical automation without an enterprise budget.",
        link: { label: "AI for small businesses", href: "/erp-for-small-business-ai-automation/" },
      },
    ],
  },
];

export default function ExpertiseAreas({ locale = "en", prefix = null }: { locale?: Locale; prefix?: string | null }) {
  const t = translator(locale);
  const href = (h: string) => localizeHref(prefix, h);
  return (
    <div className="nd-areas">
      {AREAS.map((area) => (
        <section key={area.id} id={area.id} className="nd-area" aria-labelledby={`${area.id}-title`}>
          <div className="nd-area-top">
            <span className="nd-card-band" style={{ background: area.color }} aria-hidden="true" />
            <span className="num">{area.num}</span>
            <h2 id={`${area.id}-title`} className="nd-display">
              {t(area.name)}
            </h2>
            <p className="claim">{t(area.claim)}</p>
          </div>
          <ul className="nd-area-items">
            {area.items.map((item) => (
              <li key={item.id} id={item.id} className="nd-card nd-glow">
                <h3>{t(item.title)}</h3>
                <p className="text">{t(item.text)}</p>
                {item.link && (
                  <Link className="nd-textlink" href={href(item.link.href)}>
                    {t(item.link.label)} <span aria-hidden="true">→</span>
                  </Link>
                )}
                {item.proof && <p className="proof">{t(item.proof)}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
