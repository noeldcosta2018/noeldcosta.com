import { translator } from "@/i18n";
import type { Locale } from "@/lib/locales";

// Anonymised AI project outlines (working plan section 4.3a). Noel approved
// publishing them on 7 October 2026. Sector only, no client names, no numbers.
// Images: original Higgsfield stills, no people or text (briefs in
// docs/claude/assets/ai-projects-briefs.md), about 20 KB each.
export const AI_PROJECTS = [
  {
    sector: "Public sector",
    title: "A private assistant for policy and procurement rules",
    text: "A government entity wanted staff to ask questions of its policies, circulars and procurement rules without sending documents to a public AI service. I helped pick the first use cases, set up the deployment so data stayed inside their environment, define who could see what, and build a test set of real questions to check answers before rollout.",
    why: "If your rules sit in circulars and PDFs, this is a safe first AI project. Your documents stay in your environment, and the answers are tested on real questions before staff rely on them.",
    image: "/media/ai-projects/public-sector.webp",
  },
  {
    sector: "Aviation",
    title: "AI on finance exceptions",
    text: "An airline's finance team spent days each month clearing invoice and payment exceptions. I helped design an AI step that reads each exception, suggests the likely cause and routes it to the right person, with a human approving every posting.",
    why: "Exceptions are where a finance team loses its month-end. AI does the reading and the routing, and your controls stay as they are: a person still approves every posting.",
    image: "/media/ai-projects/aviation.webp",
  },
  {
    sector: "Defence",
    title: "AI on a network with no internet access",
    text: "A defence manufacturer needed engineers to search technical documents and change records inside a restricted network. I helped choose a model that runs on their own infrastructure, set access by clearance, and decide what the assistant must never answer.",
    why: "If your data cannot leave your network, you can still use AI. The model runs on your infrastructure, and access follows the clearances you already have.",
    image: "/media/ai-projects/defence.webp",
  },
  {
    sector: "Retail",
    title: "Answers for store teams",
    text: "A retailer's store teams asked the same product, stock and policy questions every day. I helped scope an assistant over approved product and policy content, reading stock from the ERP, with clear limits on what it could change.",
    why: "A good first assistant answers the questions your teams ask every day. It reads from your ERP, and what it may change is agreed before it goes live.",
    image: "/media/ai-projects/retail.webp",
  },
  {
    sector: "SAP Joule",
    title: "Joule readiness",
    text: "An SAP customer wanted to know what Joule would do for them. I worked out what their licence included, what had to be set up, and which processes were standard enough to benefit.",
    why: "Before you pay for more AI, check what your SAP licence already includes. Part of it may already be paid for.",
    image: "/media/ai-projects/sap-joule.webp",
  },
];

/**
 * The AI projects as a ruled list: sector, title, what I did. Used at the end
 * of Expertise on the homepage (h3 heading) and on /case-studies/ (h2).
 * The Higgsfield stills are no longer shown here (Hallmark audit, 7 Nov 2026):
 * five matching night scenes read as a stock gallery and pushed the project
 * text down. The `image` fields stay so the stills can be reused elsewhere.
 */
export default function AiProjects({
  locale,
  level = 3,
  limit,
}: {
  locale?: Locale;
  level?: 2 | 3;
  /** Show only the first few (the homepage shows three). */
  limit?: number;
}) {
  const tr = translator(locale);
  const Heading = level === 2 ? "h2" : "h3";
  const CardHeading = level === 2 ? "h3" : "h4";
  return (
    <div className="nd-ai-projects">
      <Heading id="ai-projects" className={level === 2 ? undefined : "nd-display nd-ai-projects-title"}>
        {tr("AI projects")}
      </Heading>
      <p className="nd-lede">
        {tr("Most of my AI work is for public sector, aviation, defence and retail organisations. Client names stay private.")}
      </p>
      <ul className="nd-aip not-prose" data-inview>
        {AI_PROJECTS.slice(0, limit ?? AI_PROJECTS.length).map((p, i) => (
          <li key={p.title} className="nd-aip-card nd-in" style={{ ["--d" as string]: i }}>
            <div className="nd-aip-body">
              <CardHeading>{tr(p.title)}</CardHeading>
              <span className="nd-aip-sector">{tr(p.sector)}</span>
              <p>{tr(p.text)}</p>
              {/* What the project means for a reader with the same problem. */}
              <p className="nd-aip-why">{tr(p.why)}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
