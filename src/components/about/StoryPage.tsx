import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { TESTIMONIALS } from "@/components/article/testimonials/data";
import { CAPABILITIES } from "@/components/article/capabilities/data";
import { getPage } from "@/lib/content";
import { buildLanguageAlternates } from "@/lib/seo-graph";
import {
  SITE_URL,
  breadcrumbJsonLd,
  extractFaqItems,
  faqPageJsonLd,
  pageArticleJsonLd,
  pageWebPageJsonLd,
} from "@/lib/seo";

export const STORY_SLUG = "sap-erp-consultant-my-story-noel-dcosta";

const BOOK = "/book-a-call/";
const EMAIL = "solutions@noeldcosta.com";
const LINKEDIN = "https://www.linkedin.com/in/noeldcosta/";

/**
 * English story page (/about/ redirects here), rebuilt for a CEO or CFO
 * deciding whether I am the senior person they want (Noel, 19 December 2026).
 *
 *   hero, independence, proof (three verbatim recommendations), what I do,
 *   what I believe, four programme stories, track record, how I run a
 *   programme, products, featured on, work with me, questions.
 *
 * Every sentence comes from the story MDX (content/pages/<slug>/en.mdx) or
 * the data files it already renders; some are shortened, none are added.
 * Translated story pages keep the MDX layout. The FAQ answers and JSON-LD
 * are read from the MDX so search data stays as it was.
 */

/** Four of the six programme stories, edited down from programmes/data.ts. */
const STORIES = [
  {
    where: "Supply chain, Dubai",
    title: "The 2am call from Dubai",
    text: [
      "A Supply Chain Manager I'd worked with before phoned me at 2am. His SAP system had crashed and his warehouse team were writing orders on paper, in 2023.",
      "The consultant before me had set it up wrong. Two weeks of effectively starting over. The system works now. The lesson was about who you let near your core build.",
    ],
  },
  {
    where: "Public sector telecom",
    title: "The S/4HANA telecom programme",
    text: [
      "They needed better financial reporting. Every small decision required a committee meeting. What takes two weeks in private sector took three months here.",
      "But when we finished, they had a real reporting platform that worked properly. Government programmes test your patience and pay you back in durability.",
    ],
  },
  {
    where: "Retail, Riyadh",
    title: "The Riyadh retail AI inventory project",
    text: [
      "Their inventory was a mess. We built something that learns from sales patterns and adjusts stock automatically. Still has quirks. Beats having a buyer guess what to reorder every week.",
      "This is what I mean about AI on ERP: it earns its keep when the underlying master data is clean enough to trust.",
    ],
  },
  {
    where: "Government, citizen services",
    title: "The government chatbot that actually helped",
    text: [
      "A government agency drowning in citizen complaints. We built triage that handles the simple cases and routes the complicated ones to real people.",
      "The staff could solve actual problems instead of answering the same five questions for the hundredth time that morning.",
    ],
  },
];

/** Opinions from BELIEFS (BRAND.md), cut to their three strongest sentences. */
const LEAD_BELIEF = {
  title: "The cheapest consultant is the most expensive one",
  body: "Day rate is the smallest variable in total programme cost. A senior advisor at $2,500/day who saves you a six-month overrun is cheaper than a $900/day team that doesn't. Most CFOs work this out only after the second post-mortem.",
};
const BELIEFS = [
  {
    title: "Start with processes, not systems",
    body: "Most ERP failures begin in the wrong order: buy the system, then try to fit your business into it. Map your processes first and decide what's broken, what's worth keeping and what needs to change. Then talk about systems.",
  },
  {
    title: "Your SI shouldn't be the one writing your business case",
    body: "That's how $40M programmes become $90M without anyone noticing. The SI's incentive is to start. Yours is to finish.",
  },
  {
    title: "Walk if a vendor proposes a three-year roadmap before understanding your close",
    body: "The finance close is where the real complexity lives. Vendors who skip it are selling a roadmap. Anyone serious wants to see your close cycle, your reconciliations and your manual workarounds first.",
  },
  {
    title: "AI comes after the foundation",
    body: "AI on broken data is worse than no AI. Clean masters, reconciled ledgers and documented processes come first. The clients who let me run that order get to the agentic workflows.",
  },
];

const ALSO = [
  "EDGE Group programme work across multiple entities",
  "ADNOC Group transformation and learning workstreams",
  "Digital DEWA in Dubai: SAP-led digital initiatives that held up under audit and operations",
  "A public-sector aviation data warehouse rebuild",
];

/** FAQ answers from the MDX, with its markdown links turned into anchors. */
function Answer({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    parts.push(text.slice(last, m.index));
    const href = m[2].replace(/^https:\/\/noeldcosta\.com/, "");
    parts.push(
      <a key={m.index} href={href}>
        {m[1]}
      </a>,
    );
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return <p>{parts}</p>;
}

function Quote({ name, lead = false }: { name: string; lead?: boolean }) {
  const t = TESTIMONIALS.find((x) => x.name === name);
  if (!t) return null;
  return (
    <figure className={lead ? "stx-quote stx-quote-lead" : "stx-quote"}>
      <blockquote>
        {t.quote.map((q, i) => (
          <p key={q}>
            {i === 0 && "\u201c"}
            {q}
            {i === t.quote.length - 1 && "\u201d"}
          </p>
        ))}
      </blockquote>
      <figcaption>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={t.avatarUrl} alt="" width={48} height={48} loading="lazy" />
        <span>
          <b>{t.name}</b>
          <span>{t.title}</span>
          <span className="stx-src">Recommendation on LinkedIn</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function StoryPage() {
  const page = getPage(STORY_SLUG, "en");
  if (!page) notFound();
  const languages = buildLanguageAlternates("page", page);
  const pageUrl = `${SITE_URL}/${STORY_SLUG}/`;
  const faq = extractFaqItems(page.body);
  // Raw answers keep their markdown links for the page; the JSON-LD gets the plain text.
  const rawAnswers = [...page.body.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)].map(
    (m) => ({ q: m[1].trim(), a: m[2].replace(/\s+/g, " ").trim() }),
  );

  return (
    <>
      <Nav languages={languages} />
      <main id="main-content" className="nd-main stx">
        <section className="stx-hero" aria-labelledby="stx-title">
          <div className="stx-wrap stx-hero-grid">
            <div className="stx-hero-copy">
              <h1 id="stx-title" className="stx-h1">
                I came to ERP <span className="nd-hl">through the finance close</span>
              </h1>
              <p className="stx-lede">
                I&apos;m Noel D&apos;Costa, an independent ERP and AI consultant, CIMA and AICPA qualified, with 25 years
                in this work. $700M+ in transformations delivered across EDGE Group, Etihad Airways, ADNOC, PIF
                entities, DXC and the UAE Government.
              </p>
              <div className="stx-actions">
                <Link href={BOOK} className="nd-btn nd-btn-primary">
                  Book a 30-minute call <span aria-hidden="true">→</span>
                </Link>
                <a href={`mailto:${EMAIL}`} className="nd-textlink">
                  {EMAIL}
                </a>
              </div>
            </div>
            <div className="stx-portrait">
              <Image
                src="/media/noel-navy-720.webp"
                alt="Noel D'Costa"
                width={720}
                height={900}
                priority
                sizes="(min-width: 1024px) 420px, 80vw"
              />
            </div>
          </div>
        </section>

        <section className="stx-section" aria-labelledby="stx-proof">
          <div className="stx-wrap">
            <h2 id="stx-proof" className="stx-h2">
              What clients say
            </h2>
            <div className="stx-proof stx-proof-pair">
              <Quote name="Andrew MacFarlane" />
              <Quote name="Adam Boukadida" />
            </div>
            <a className="nd-textlink stx-more" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              More recommendations on LinkedIn <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="stx-section stx-arc" aria-labelledby="stx-arc">
          <div className="stx-wrap stx-split">
            <div className="stx-arc-side">
              <h2 id="stx-arc" className="stx-h2">
                How I got here
              </h2>
              <p className="stx-facts-line">CIMA, AICPA, Masters in Accounting · Big Four internal audit · Buyer and implementer</p>
            </div>
            <div className="stx-arc-text">
              <p>
                I trained as an accountant: CIMA, AICPA, a Masters in Accounting and internal audit at a Big Four
                firm. So I read a programme through its controls, its reconciliations and its finance close. Since
                then I&apos;ve been on both sides of the contract, buying these systems and implementing them.
              </p>
              <p>
                I write about ERP and AI for SAP Press, MSN, IPS, Techbullion and The Next Disruption, and I publish
                videos on{" "}
                <a href="https://www.youtube.com/@NoelDCostaERPAI" target="_blank" rel="noopener noreferrer">
                  YouTube
                </a>
                .
              </p>
              <p>
                I also built{" "}
                <a href="https://capexo.co" target="_blank" rel="noopener noreferrer">
                  Capexo
                </a>
                , programme control for SAP, Oracle, Workday, Salesforce, Microsoft Dynamics 365 and ServiceNow
                rollouts, because I got tired of patching plans, RAID, budget and sign-off together in spreadsheets.
              </p>
            </div>
          </div>
        </section>

        <section className="stx-section" aria-labelledby="stx-record">
          <div className="stx-wrap">
            <div className="stx-record-head">
              <h2 id="stx-record" className="stx-h2">
                Twenty-five years, across industries and regions
              </h2>
            </div>
            <div className="stx-record-cols">
              <div className="stx-record-prose">
                <p>Aviation, banking and finance, government, manufacturing, retail, telecom and utilities.</p>
                <p>SAP S/4HANA and ECC, Oracle E-Business Suite and Cloud, Microsoft Dynamics, IFS and Navision.</p>
                <p>The United Arab Emirates, Saudi Arabia, the United Kingdom, Canada and the United States.</p>
              </div>
              <div>
                <h3 className="stx-also-title">The work I&apos;m proudest of, after Etihad</h3>
                <ul className="stx-also">
                  {ALSO.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="stx-band" aria-label="Independence">
          <div className="stx-wrap">
            <p className="stx-statement">
              I don&apos;t sell licences. I don&apos;t resell implementation services. My pay doesn&apos;t depend on
              Activate hours or BTP subscriptions. <span className="nd-hl">That independence is the whole point.</span>
            </p>
          </div>
        </section>

        <section className="stx-section stx-tint" aria-labelledby="stx-do">
          <div className="stx-wrap stx-split">
            <div>
              <h2 id="stx-do" className="stx-h2">
                Where I help
              </h2>
              <p className="stx-intro">
                Three kinds of work, all on the hard side of a programme.
              </p>
            </div>
            <dl className="stx-areas">
              {CAPABILITIES.map((c) => (
                <div key={c.title}>
                  <dt>{c.title}</dt>
                  <dd>{c.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="stx-section" aria-labelledby="stx-believe">
          <div className="stx-wrap">
            <h2 id="stx-believe" className="stx-h2">
              What I believe
            </h2>
                        <ul className="stx-beliefs stx-belief-wide">
              {[LEAD_BELIEF, ...BELIEFS].map((b) => (
                <li key={b.title}>
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="stx-section stx-tint" aria-labelledby="stx-stories">
          <div className="stx-wrap">
            <h2 id="stx-stories" className="stx-h2">
              Programmes that taught me how this actually goes
            </h2>
            <ul className="stx-stories">
              {STORIES.map((s) => (
                <li key={s.title}>
                  <div className="stx-story-head">
                    <h3>{s.title}</h3>
                    <span>{s.where}</span>
                  </div>
                  <div className="stx-story-body">
                    {s.text.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {rawAnswers.length > 0 && (
          <section className="stx-section stx-faq-section" aria-labelledby="stx-faq">
            <div className="stx-wrap stx-split">
              <h2 id="stx-faq" className="stx-h2">
                Frequently asked questions
              </h2>
              <div className="stx-faq">
                {rawAnswers.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <Answer text={f.a} />
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}
        <section className="stx-close" aria-labelledby="stx-work">
          <div className="stx-wrap stx-split">
            <div>
              <h2 id="stx-work" className="stx-h2">
                Work with me
              </h2>
              <p className="stx-intro">
                I take a small number of engagements at any one time and I&apos;m direct about whether I&apos;m the
                right fit. If a programme is in trouble, or you want a second opinion before signing with a vendor,
                get in touch.
              </p>
            </div>
            <div className="stx-close-actions">
              <Link href={BOOK} className="nd-btn nd-btn-primary">
                Book a 30-minute call <span aria-hidden="true">→</span>
              </Link>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href="tel:+971559545609">+971 55 954 5609</a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageWebPageJsonLd(page)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageArticleJsonLd(page)) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", url: `${SITE_URL}/` },
              { name: page.frontmatter.title, url: pageUrl },
            ]),
          ),
        }}
      />
      {faq.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd(faq)) }} />
      )}
    </>
  );
}
