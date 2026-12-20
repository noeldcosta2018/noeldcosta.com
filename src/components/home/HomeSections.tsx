import Link from "next/link";
import HeroRibbon from "./HeroRibbon";
import SignupForm from "@/components/site/SignupForm";
import { signupCopy } from "@/components/site/signup-copy";
import { translator } from "@/i18n";
import { getPost, type Locale } from "@/lib/content";
import { localizeHref } from "@/lib/link-repair";
import { publicPrefixFromContentLocale } from "@/lib/locale-url";
import AiProjects from "@/components/pages/AiProjects";
import { heroAvailable, libraryThumb } from "@/components/pages/ArticlesLibrary";
import Doodle, { HandNote } from "@/components/doodles/Doodle";
import { TESTIMONIALS } from "@/components/article/testimonials/data";
import References, { type Reference } from "./References";
import {
  ABOUT,
  ACADEMY,
  ARTICLES_INDEX,
  CLIENT_WORK,
  CONTACT,
  ERPCV,
  ERPCV_ADVISORY,
  EXPERTISE,
  SAPOPEDIA,
} from "@/data/site-menu";

// Homepage sections. Structure and style follow the MDLBeast reference
// (HomeHero, Section header, Card grid with meaningful bands, DataTable, phase
// cards, "Why" list, closing band). Copy is Noel's, from the approved prototype.
// Every section takes the page locale: interface text goes through the i18n
// dictionary, links point at the translated page when one is published.
// Testimonials stay verbatim in English (lang="en").

type L = { locale?: Locale };

const PIXEL = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

function tools(locale: Locale | undefined) {
  const tr = translator(locale);
  const prefix = publicPrefixFromContentLocale(locale ?? "en");
  const href = (h: string) => localizeHref(prefix, h);
  return { tr, href, en: locale && locale !== "en" ? "en" : undefined };
}

function SectionHead({
  eyebrow,
  id,
  title,
  highlight,
  lede,
  link,
}: {
  /** Section label. The homepage uses none (6 Dec 2026): a label above every
   *  heading read as a template habit, and the headings already say it. */
  eyebrow?: string;
  id: string;
  title: string;
  /** Optional second phrase in the accent colour. Homepage section heads no
   *  longer use one (Hallmark audit, 8 Nov 2026): every head written as a
   *  "statement. punchline." pair had become a formula. */
  highlight?: string;
  lede?: string;
  link?: { label: string; href: string };
}) {
  return (
    <div className="nd-header-row">
      <div>
        {eyebrow && <div className="nd-eyebrow">{eyebrow}</div>}
        <h2 id={id} className="nd-display nd-h2">
          {title}
          {highlight && (
            <>
              {" "}
              <span className="nd-hl">{highlight}</span>
            </>
          )}
        </h2>
        {lede && <p className="nd-lede">{lede}</p>}
      </div>
      {link && (
        <Link className="nd-textlink" href={link.href}>
          {link.label} <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}

/** " / " in a translated headline marks where the highlighted second line starts. */
function splitHeadline(text: string): [string, string] {
  const at = text.indexOf(" / ");
  return at < 0 ? [text, ""] : [text.slice(0, at).trim(), text.slice(at + 3).trim()];
}

/** A photograph that heads a module. Decorative: the words beside it say what it is about. */
function Shot({ name, widths, size, sizes, className = "shot" }: {
  name: string;
  widths: [number, number];
  /** Intrinsic size of the larger file. */
  size: [number, number];
  sizes: string;
  className?: string;
}) {
  const file = (w: number) => `/media/home/${name}-${w}.webp`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={className}
      src={file(widths[1])}
      srcSet={widths.map((w) => `${file(w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt=""
      width={size[0]}
      height={size[1]}
      loading="lazy"
      decoding="async"
    />
  );
}

export function HomeHero({ locale }: L) {
  const { tr, href } = tools(locale);
  const [heroLead, heroHighlight] = splitHeadline(tr("I help you build systems / and then make them smart"));
  return (
    <section className="nd-hero" aria-labelledby="hero-title">
      {/* One flat field behind the hero (Hallmark audit, 7 Nov 2026): the skyline
          loop, grid wash and cursor spotlight read as blurred particles. */}
      <div className="bg" aria-hidden="true" />
      <HeroRibbon />
      <div className="scrim" aria-hidden="true" />
      <div className="nd-hero-inner">
        {/* Desktop portrait: Noel in a grey suit, on the right of the content
            column, placed against the headline so the top of the head sits just
            above its first line (nd-theme.css). Phones get a 1px placeholder from
            <source>, so the 39 to 68 KB image only downloads where it is shown.
            Desktop LCP. The desktop copies have extra plain wall above the head
            so every edge can fade. */}
        <picture>
          <source media="(max-width: 1023px)" srcSet={PIXEL} />
          <img
            className="media hero-photo"
            src="/media/noel-office-tall-1100.webp"
            srcSet="/media/noel-office-tall-760.webp 760w, /media/noel-office-tall-1100.webp 1100w"
            sizes="(min-width: 1024px) 600px, 1px"
            alt="Noel D'Costa"
            aria-hidden="true"
            width={1100}
            height={1522}
            fetchPriority="high"
          />
        </picture>
        <div className="nd-reveal nd-hero-copy">
          <h1 id="hero-title" className="nd-display">
            <span className="l1">{heroLead}</span> <span className="nd-hl">{heroHighlight}</span>
          </h1>
          <p className="sub">
            {tr(
              "I help your leadership team pick the right platforms, deliver programmes, fix reporting and use AI where it pays back.",
            )}
          </p>
          <div className="nd-actions">
            <Link className="nd-btn nd-btn-primary magnetic" href={href(CONTACT)}>
              {tr("Discuss your project")} <span aria-hidden="true">→</span>
            </Link>
            <a className="nd-btn nd-btn-secondary" href="#expertise">
              {tr("Explore my expertise")}
            </a>
          </div>
          <HandNote text={tr("Hi, I'm Noel.")} className="nd-hero-note">
            <Doodle name="arrow-swoop" />
          </HandNote>
        </div>
        <div className="nd-hero-side">
          <HandNote text={tr("Hi, I'm Noel.")} className="nd-hero-note-m">
            <Doodle name="arrow-swoop" />
          </HandNote>
          {/* Phones and tablets: a framed photo beside the numbers instead of the cut-out portrait. */}
          <picture>
            <source media="(min-width: 1024px)" srcSet={PIXEL} />
            {/* Phones show it about 170 px wide: 360/560 px copies (11 and 23 KB). It is the phone LCP, so it loads first. */}
            <img
              className="nd-hero-photo-m"
              src="/media/noel-office-560.webp"
              srcSet="/media/noel-office-360.webp 360w, /media/noel-office-560.webp 560w"
              sizes="(min-width: 640px) 280px, 46vw"
              alt="Noel D'Costa"
              width={560}
              height={700}
              fetchPriority="high"
            />
          </picture>
          <aside className="nd-stats nd-reveal-side" aria-label={tr("Experience in numbers")}>
            <div className="nd-stat">
              <span className="k">{tr("Years in enterprise applications")}</span>
              <span className="v" data-count>25</span>
            </div>
            <div className="nd-stat">
              <span className="k">{tr("Government entities advised on the move to Oracle Fusion")}</span>
              {/* The circle sits beside the figure, not inside it: the count-up rewrites the figure's text. */}
              <span className="nd-stat-ring">
                <span className="v" data-count>84</span>
              </span>
            </div>
            <div className="nd-stat">
              <span className="k">{tr("SAP, Oracle and Microsoft consultants led")}</span>
              <span className="v" data-count>800+</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

/**
 * One interview straight after the hero (Noel, 19 Dec 2026): MIT Sloan Middle
 * East's AI Research Forum. The title is the video's own English title.
 */
const INTERVIEW = {
  id: "Hj8otCwqE3A",
  title: "Where Should AI Agents Stop Making Decisions?",
  source: "MIT Sloan Middle East · AI Research Forum",
};

export function FeaturedInterview({ locale }: L) {
  const { tr, en } = tools(locale);
  const url = `https://www.youtube.com/watch?v=${INTERVIEW.id}`;
  const base = `https://i.ytimg.com/vi/${INTERVIEW.id}`;
  return (
    <section className="nd-interview" aria-labelledby="interview-title">
      <div className="nd-container nd-interview-grid">
        <a
          className="nd-interview-media"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${base}/sddefault.jpg`}
            srcSet={`${base}/sddefault.jpg 640w, ${base}/hq720.jpg 1280w`}
            sizes="(min-width: 1024px) 520px, 100vw"
            alt=""
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
          />
          <span className="play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M7 4v16l13-8z" />
            </svg>
          </span>
        </a>
        <div className="nd-interview-copy">
          <p className="nd-interview-source">
            <bdi>{INTERVIEW.source}</bdi>
          </p>
          <h2 id="interview-title" lang={en}>
            {INTERVIEW.title}
          </h2>
          <a className="nd-interview-link" href={url} target="_blank" rel="noopener noreferrer">
            {tr("Watch on YouTube")} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function HowIHelp({ locale }: L) {
  const { tr, href, en } = tools(locale);
  return (
    <section data-tone="light" className="nd-section" aria-labelledby="how-title">
      <div className="nd-container">
        <div className="nd-split">
          <div>
            <h2 id="how-title" className="nd-display nd-h2">
              {tr("Will it work for your business?")}
            </h2>
            <p className="nd-lede">
              {tr(
                "Enterprise applications, data and AI are connected parts of the same problem. Whichever one brings you here, the question is the same: will this work for your business, and what does it take to get there?",
              )}
            </p>
          </div>
          <div className="nd-quote-col">
            <blockquote className="nd-punchline" lang={en}>
              &ldquo;Noel led the technical delivery of the SAP Finance Transformation project at Etihad &hellip; the
              programme has delivered on time (18 months), on budget and with no major issues.&rdquo;
              <cite>
                Andrew MacFarlane, Managing Partner, Cumbrae Partners LLP. Previously Chief Investment Officer, Etihad
                Airways
              </cite>
            </blockquote>
            <div style={{ marginTop: 24, paddingLeft: 18 }}>
              <Link className="nd-textlink" href={`${href(ABOUT)}#recommendations`}>
                {tr("Read the recommendations")} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="nd-band" style={{ marginTop: 48 }}>
          <span className="star" aria-hidden="true">
            ★
          </span>
          <p>
            {tr(
              "I start with the business process and the numbers behind it, then decide which system, data or AI work earns its place. Not the other way round.",
            )}
          </p>
        </div>
      </div>
    </section>
  );
}

// "What I work on" (7 Dec 2026, from Noel's mockup): for each area a headline
// and one sentence beside a picture, four short lines under the picture, then
// the platforms. Plain English for an international audience.
const AREAS = [
  {
    id: "area-apps",
    name: "Enterprise applications",
    stance: "Bring your hardest process to the demo",
    lede: "I help you test the shortlist, plan the move and keep the implementation partner accountable.",
    points: [
      ["Platform selection", "Test each vendor against the same business process."],
      ["Migration planning", "Decide what moves first and what can wait."],
      ["Programme oversight", "Check progress before signing off the next milestone."],
      ["Programme recovery", "Find the blocker and agree who owns the fix."],
    ],
    products: "SAP S/4HANA · Oracle Fusion · Microsoft Dynamics 365 · ServiceNow",
    shot: "client-work-apps",
    link: {
      label: "Explore enterprise applications",
      href: "/erp-ai-services/#enterprise-applications",
    },
  },
  {
    id: "area-data",
    name: "Data and analytics",
    stance: "Make every report match the accounts.",
    lede: "I help you agree the numbers, connect the systems behind them and clean the data before it moves.",
    points: [
      ["Finance reporting", "Match the reports to the accounts at month-end."],
      ["Planning", "Use one set of numbers across all your systems."],
      ["Data platform", "Join ERP data with the rest of the business."],
      ["Data migration", "Clean the data before the new system goes live."],
    ],
    products: "Databricks · Microsoft reporting · SAP Analytics Cloud",
    shot: "client-work-data",
    link: {
      label: "Explore data and analytics",
      href: "/erp-ai-services/#data-and-analytics",
    },
  },
  {
    id: "area-ai",
    name: "AI",
    stance: "Fund the few AI ideas that pay back.",
    lede: "I help you choose what to build, protect your company data and keep people in charge of key decisions.",
    points: [
      ["Choosing what to build", "Pick the two or three ideas worth funding first."],
      ["Private AI", "Keep company data inside your own systems."],
      ["AI in daily processes", "Have a person approve the important steps."],
      ["SAP Joule", "Check what your licence already includes."],
    ],
    products: "Enterprise AI · Private AI · SAP Joule",
    shot: "client-work-ai",
    link: {
      label: "Explore enterprise and private AI",
      href: "/erp-ai-services/#enterprise-ai",
    },
  },
];

/** Headings carry no closing full stop (Noel's rule); some translated stances still end in one. */
function stripStop(text: string) {
  return text.replace(/[.\u3002\u0964]\s*$/, "");
}

/** Rows the homepage leaves to the expertise pages, so each area shows three. */
const HOME_SKIP = new Set(["Migration planning", "Data migration", "SAP Joule"]);

export function Expertise({ locale }: L) {
  const { tr, href } = tools(locale);
  return (
    <>
      <section data-tone="light" className="nd-section" id="expertise" aria-labelledby="expertise-title">
        <div className="nd-container">
          <SectionHead
            id="expertise-title"
            title={tr("What I work on")}
            lede={tr("Most programmes I work on cover two or more of these areas.")}
            link={{ label: tr("All expertise"), href: href(EXPERTISE) }}
          />
          <div className="nd-practice">
            {AREAS.map((a) => (
              <article key={a.id} className="nd-practice-row" aria-labelledby={a.id}>
                <div className="nd-practice-head">
                  {/* The stance is the heading; the area name is read out first and shown by the platforms line. */}
                  <h3 id={a.id} className="nd-practice-stance">
                    <span className="sr-only">{tr(a.name)}: </span>
                    {stripStop(tr(a.stance))}
                  </h3>
                  <p className="nd-practice-lede">{tr(a.lede)}</p>
                  <Link className="nd-practice-link" href={href(a.link.href)}>
                    <span>{tr(a.link.label)}</span>
                    <span className="arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
                <div className="nd-practice-body">
                  <dl>
                    {a.points
                      .filter(([lead]) => !HOME_SKIP.has(lead))
                      .map(([lead, rest]) => (
                        <div key={lead}>
                          <dt>{tr(lead)}</dt>
                          <dd>{tr(rest)}</dd>
                        </div>
                      ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="nd-section nd-aip-home" aria-label={tr("AI projects")}>
        <div className="nd-container">
          <AiProjects locale={locale} limit={3} />
        </div>
      </section>
    </>
  );
}

/** Nine LinkedIn recommendations, quoted verbatim, as their own section (19 Dec 2026). */
export function Recommendations({ locale }: L) {
  const { tr, href } = tools(locale);
  return (
    <section data-tone="light" className="nd-section nd-refs-section" aria-label={tr("Recommendations")}>
      <div className="nd-container">
        <References
          references={REFERENCES}
          first="Adam Boukadida"
          title={tr("Recommendations")}
          link={{
            label: tr("Read the recommendations"),
            href: `${href(ABOUT)}#recommendations`,
          }}
          readLabel={tr("Read the full recommendation")}
          closeLabel={tr("Close")}
          quoteLang={locale && locale !== "en" ? "en" : undefined}
        />
      </div>
    </section>
  );
}

// One verbatim passage per recommendation (src/components/article/testimonials/data.ts),
// the passage that says the most on its own. "…" marks words left out.
const PASSAGE: Record<string, number | string> = {
  "Tareq Ashmawy":
    "Noel is … a go-getter with an unprecedented focus on cost optimisation and over-delivering objectives.",
  "Adam Boukadida": 1,
  "Andrew Stotter Brooks": 0,
  "Andrew MacFarlane": 1,
  "Ruchira Dasanayake": 0,
  "Farouq Al Kabarity": 0,
  "Mike Papamichael": 1,
  "Anubhav Agarwal": 1,
  "Takhliq Hanif": 1,
};

const REFERENCES: Reference[] = TESTIMONIALS.map((t) => {
  const pick = PASSAGE[t.name] ?? 0;
  return {
    name: t.name,
    title: t.title,
    avatarUrl: t.avatarUrl,
    quote: typeof pick === "string" ? pick : t.quote[pick],
    full: t.quote,
  };
});

// Three programmes side by side (6 Dec 2026, replaces the boxed table). Same
// facts and the same order: what changed leads, then the role and the platforms.
// The pictures are ones the site already publishes on its aviation, public sector
// and case study pages. They show the kind of place, never the client.
const PROGRAMMES = [
  {
    shot: "airline",
    widths: [640, 1600] as [number, number],
    size: [1600, 900] as [number, number],
    name: "National airline",
    figure: "$36M",
    change:
      "I built and ran the SAP centre of excellence for 8 years: $36M in direct benefits. I led technical delivery of the SAP finance transformation: 18 months, on time, on budget.",
    role: "In-house, IT leadership team",
    platforms: "SAP, Microsoft reporting, RPA",
  },
  {
    shot: "government",
    widths: [640, 1100] as [number, number],
    size: [1100, 619] as [number, number],
    name: "Government department",
    figure: "84",
    change: "I advised on the move to Oracle Fusion across 84 government entities.",
    role: "Adviser",
    platforms: "Oracle E-Business Suite to Oracle Fusion",
  },
  {
    shot: "gulf",
    widths: [640, 1100] as [number, number],
    size: [1100, 619] as [number, number],
    name: "Global IT services firm",
    figure: "$300M",
    change:
      "I led SAP, Oracle and Microsoft practices across the Middle East and Africa: 800+ consultants and a $300M pipeline.",
    role: "CTO",
    platforms: "SAP, Oracle, Microsoft",
  },
];

export function ClientWork({ locale }: L) {
  const { tr, href } = tools(locale);
  return (
    <section data-tone="light" className="nd-section" id="client-work" aria-labelledby="work-title">
      <div className="nd-container">
        <SectionHead
          id="work-title"
          title={tr("Programmes I've worked on")}
          lede={tr("Some of this work was as an employee, some as an adviser.")}
          link={{ label: tr("All case studies"), href: href(CLIENT_WORK) }}
        />
        <ul className="nd-progs">
          {PROGRAMMES.map((p, i) => (
            <li key={p.name}>
              <Shot
                name={p.shot}
                widths={p.widths}
                size={p.size}
                sizes={i === 0 ? "(min-width: 1024px) 680px, 100vw" : "(min-width: 1024px) 570px, 100vw"}
              />
              <div className="body">
                {/* The figure is the one named in the sentence below it. */}
                <p className="fig" aria-hidden="true">
                  <bdi>{p.figure}</bdi>
                </p>
                <h3>{tr(p.name)}</h3>
                <p>{tr(p.change)}</p>
                <dl>
                  <div>
                    <dt>{tr("My role")}</dt>
                    <dd>{tr(p.role)}</dd>
                  </div>
                  <div>
                    <dt>{tr("Platforms")}</dt>
                    <dd>{tr(p.platforms)}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export const JOURNEY = [
  { n: "01", t: "Learn", d: "One technique at a time" },
  { n: "02", t: "Build", d: "On your own work" },
  { n: "03", t: "Submit", d: "A working automation" },
  { n: "04", t: "Feedback", d: "What works, what doesn't", loop: true },
  { n: "05", t: "Fix", d: "Revise until it works", loop: true },
  { n: "06", t: "Complete", d: "Three accepted" },
  { n: "07", t: "Certify", d: "Your certificate" },
];

/**
 * The programme as one rail: seven stops on a quiet line, with a dashed loop
 * from Fix back to Feedback. Vertical on phones and tablets.
 */
export function JourneyRail({ locale }: L) {
  const { tr } = tools(locale);
  return (
    <ol className="nd-jrail">
      {JOURNEY.map((s, i) => (
        <li
          key={s.n}
          className={`nd-rail-step nd-in${s.loop ? " loop" : ""}${s.n === "04" ? " loop-start" : ""}`}
          style={{ ["--d" as string]: i + 1 }}
        >
          <span className="node" aria-hidden="true" />
          {s.n === "04" && <span className="loop-arc" aria-hidden="true" />}
          <h3>{tr(s.t)}</h3>
          <p>{tr(s.d)}</p>
        </li>
      ))}
    </ol>
  );
}

export function AcademyChapter({ locale }: L) {
  const { tr, href } = tools(locale);
  return (
    <section className="nd-section" id="ai-academy" aria-labelledby="academy-title">
      <div className="nd-container">
        <SectionHead
          id="academy-title"
          title={tr("An AI academy for consultants")}
          lede={tr(
            "I'm building an academy for consultants who want to use AI in their work, automate the repetitive parts and build practical tools. The first programme is AI Automation Practitioner.",
          )}
          link={{ label: tr("See the programme"), href: href(ACADEMY) }}
        />
        <div className="nd-academy" data-inview>
          <div className="nd-academy-goal nd-in">
            {/* The big 3 / 30 figures were removed (Hallmark audit, 8 Nov 2026):
                they restated this sentence as number theatre. */}
            <div className="nd-academy-goal-text">
              <p>{tr("The goal: build and deploy three working business automations in 30 days.")}</p>
            </div>
          </div>
          <JourneyRail locale={locale} />
        </div>
      </div>
    </section>
  );
}

const READS = [
  {
    slug: "sap-clean-core-strategy-what-it-means-for-your-business",
    shot: "clean-core",
    label: "Enterprise applications",
    title: "SAP clean core strategy: what it means and how to apply it",
    text: "SAP's five principles, the A to D extension levels and where to start.",
  },
  {
    slug: "sap-analytics-cloud",
    shot: "analytics",
    label: "Data & analytics",
    title: "SAP Analytics Cloud: strategy, pricing, when it works",
    text: "Why SAC only works when the data feeding it is trusted.",
  },
  {
    slug: "ai-governance-in-sap-implementations-compliance-security",
    shot: "governance",
    label: "AI",
    title: "AI governance in SAP: compliance, security, accountability",
    text: "Controls to settle before AI touches your ERP.",
  },
];

// Covers on the homepage shelf: 440 px WebP copies (about 15 KB each) of the
// covers in public/books/covers/. Titles are the books' own (English) titles.
const BOOK_COVERS = [
  { slug: "sap-careers-200k-ai-era", title: "SAP Careers in the $200K AI Era", cover: "/books/covers/sap-careers-200k-ai-era-440.webp" },
  { slug: "enterprise-ai-what-works", title: "10 Areas That Burn Costs in Enterprise AI with SAP", cover: "/books/covers/enterprise-ai-what-works-440.webp" },
  { slug: "autonomous-agents-enterprise", title: "Autonomous Agents in the SAP Enterprise", cover: "/books/covers/autonomous-agents-enterprise-440.webp" },
];

export function ArticlesAndTools({ locale }: L) {
  const { tr, href } = tools(locale);
  // On translated homepages, show the translated article title when one is published.
  const reads = READS.map((r) => {
    const path = `/${r.slug}/`;
    const target = href(path);
    const localized = target !== path && locale && locale !== "en" ? getPost(r.slug, locale) : null;
    const title = localized && !localized.isFallback ? localized.frontmatter.h1 || localized.frontmatter.title : tr(r.title);
    // The same original still life the articles library shows for this article.
    const hero = getPost(r.slug, "en")?.frontmatter.hero;
    const pic = libraryThumb(r.slug) ?? (heroAvailable(hero) && hero ? { src: hero, srcSmall: hero } : undefined);
    return { ...r, href: target, title, pic };
  });
  return (
    <section data-tone="light" className="nd-section" id="articles" aria-labelledby="read-title">
      <div className="nd-container">
        <SectionHead
          id="read-title"
          title={tr("Articles, tools and books")}
          lede={tr("Articles, calculators and books I wrote for people making these decisions.")}
          link={{ label: tr("All articles"), href: href(ARTICLES_INDEX) }}
        />
        {/* Each article with its library picture (19 Dec 2026). */}
        <ul className="nd-reads">
          {reads.map((r) => (
            <li key={r.slug}>
              <Link href={r.href}>
                {r.pic && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className="shot"
                    src={r.pic.srcSmall}
                    srcSet={r.pic.src === r.pic.srcSmall ? undefined : `${r.pic.srcSmall} 640w, ${r.pic.src} 1280w`}
                    sizes="(min-width: 900px) 380px, 92vw"
                    alt=""
                    width={640}
                    height={360}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="body">
                  <h3>{r.title}</h3>
                  <p>{tr(r.text)}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="nd-books" data-inview>
          <div className="nd-books-copy nd-in">
            <h3 className="nd-display">{tr("Books by Noel")}</h3>
            <p>{tr("Short, practical books on SAP careers and enterprise AI, published by SAPopedia Press.")}</p>
            <Link className="nd-btn nd-btn-primary" href={href("/books/")}>
              {tr("See the books")} <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="nd-books-shelf">
            {BOOK_COVERS.map((b, i) => (
              <li key={b.slug} className="nd-in" style={{ ["--d" as string]: i + 1 }}>
                <Link href={`${href("/books/")}#book-card-${b.slug}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.cover} alt={b.title} width={440} height={622} loading="lazy" decoding="async" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="nd-tools">
          <span className="nd-label">{tr("Free tools")}</span>
          <Link href={href("/sap-implementation-cost-calculator/")}>{tr("SAP cost calculator")}</Link>
          <Link href={href("/free-data-migration-estimator-sap-oracle-microsoft/")}>{tr("Data migration estimator")}</Link>
          <Link href={href("/sap-s4hana-migration-strategy-greenfield-vs-brownfield/")}>{tr("S/4HANA migration assessment")}</Link>
          <Link href={href("/simplify-your-business-with-erp-ai-tools/")}>
            {tr("All tools")} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function WorkingWithMe({ locale }: L) {
  const { tr, href } = tools(locale);
  const points = [
    "I work with your leadership team myself. No junior team learning on your budget.",
    "I start with what the business needs to achieve, then decide what technology gets you there.",
    "If your current system needs adjusting rather than replacing, I'll tell you.",
    "I came to ERP through finance and internal audit (CIMA, AICPA, Masters in Accounting), so I look at the close, the controls and the numbers first.",
  ];
  return (
    <section data-tone="light" className="nd-section nd-why-section" aria-labelledby="why-title">
      <div className="nd-why">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="nd-why-photo"
          src="/media/home/noel-desk-1122.webp"
          srcSet="/media/home/noel-desk-640.webp 640w, /media/home/noel-desk-1122.webp 1122w"
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt="Noel D'Costa"
          width={1122}
          height={1402}
          loading="lazy"
          decoding="async"
        />
        <div className="nd-why-copy">
          <h2 id="why-title" className="nd-display nd-h2">
            {tr("How I work")}
          </h2>
          {/* No numbers: these are four habits, in no order. */}
          <ul>
            {points.map((p) => (
              <li key={p}>{tr(p)}</li>
            ))}
          </ul>
          <Link className="nd-textlink nd-why-cta" href={href(CONTACT)}>
            {tr("Discuss your project")} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function CloseBand({
  locale,
  eyebrow,
  title = "Tell me what",
  highlight = "you're working on",
  lede = "A 30-minute call. You describe the programme, the decision or the problem. I'll tell you whether I can help, and if I can't, who might.",
}: L & {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  lede?: string;
}) {
  const { tr, href } = tools(locale);
  return (
    <section className="nd-section nd-close" aria-labelledby="cta-title">
      <div className="band-scrim" aria-hidden="true" />
      <div className="nd-container nd-cta-row">
        <div>
          {eyebrow && <div className="nd-eyebrow">{tr(eyebrow)}</div>}
          <h2 id="cta-title" className="nd-display nd-h2">
            {tr(title)} <span className="nd-hl">{tr(highlight)}</span>
          </h2>
          <p className="nd-lede">{tr(lede)}</p>
        </div>
        <div className="nd-hook-row" style={{ flex: "none" }}>
          <Link className="nd-btn nd-btn-primary" href={href(CONTACT)}>
            {tr("Discuss your project")} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Ecosystem({ locale }: L) {
  const { tr, href } = tools(locale);
  return (
    <section data-tone="light" className="nd-section" id="also-by-noel" aria-labelledby="eco-title">
      <div className="nd-container">
        <SectionHead
          id="eco-title"
          title={tr("Two more places for consultants")}
          lede={tr(
            "If you are a consultant rather than a buyer, these two are for you: one for your CV and career, one for learning and my books.",
          )}
        />
        <ul className="nd-eco-pair">
          <li>
            <article className="nd-eco" aria-labelledby="eco-erpcv">
              <Shot name="erpcv" widths={[640, 1100]} size={[1100, 619]} sizes="(min-width: 900px) 570px, 100vw" />
              <div className="body">
              <p className="name" translate="no">ERPCV</p>
              <h3 id="eco-erpcv" className="job">
                {tr("Careers for ERP consultants")}
              </h3>
              <p className="text">
                {tr(
                  "Recruiter-ready career documents for SAP, Oracle and Microsoft consultants: CV, project portfolio, interview preparation and LinkedIn outreach. Start with a free CV diagnosis.",
                )}
              </p>
              <ul className="offers">
                <li>{tr("Free CV diagnosis")}</li>
                <li>{tr("Career Evidence Pack")}</li>
                <li>{tr("One-to-one career advice with me (paid)")}</li>
              </ul>
              <div className="nd-eco-links">
                <a className="nd-btn nd-btn-secondary" href={ERPCV} target="_blank" rel="noopener">
                  {tr("Visit ERPCV")} <span aria-hidden="true">↗</span>
                </a>
                <a className="nd-textlink" href={ERPCV_ADVISORY} target="_blank" rel="noopener">
                  {tr("Book career advice")} <span aria-hidden="true">↗</span>
                </a>
              </div>
              </div>
            </article>
          </li>
          <li>
            <article className="nd-eco" aria-labelledby="eco-sapopedia">
              <Shot name="sapopedia" widths={[640, 1100]} size={[1100, 619]} sizes="(min-width: 900px) 570px, 100vw" />
              <div className="body">
              <p className="name" translate="no">SAPopedia</p>
              <h3 id="eco-sapopedia" className="job">
                {tr("Career paths, skills and books")}
              </h3>
              <p className="text">
                {tr(
                  "Career navigation and professional skills for enterprise technology people: SAP career paths, courses, The Authority Code, and my books.",
                )}
              </p>
              <ul className="offers">
                <li>{tr("SAP career paths")}</li>
                <li>{tr("Professional skills courses")}</li>
                <li>{tr("Books by Noel")}</li>
              </ul>
              <div className="nd-eco-links">
                <a className="nd-btn nd-btn-secondary" href={SAPOPEDIA} target="_blank" rel="noopener">
                  {tr("Visit SAPopedia")} <span aria-hidden="true">↗</span>
                </a>
                {/* Same label as the books band above, so it goes to the same page. */}
                <Link className="nd-textlink" href={href("/books/")}>
                  {tr("See the books")} <span aria-hidden="true">→</span>
                </Link>
              </div>
              </div>
            </article>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function SignupBand({ locale }: L) {
  const { tr, href } = tools(locale);
  return (
    <section data-tone="light" className="nd-section" id="newsletter" aria-labelledby="signup-title">
      <div className="nd-container nd-split">
        <div>
          <h2 id="signup-title" className="nd-display nd-h2">
            {tr("Get new articles by email")}
          </h2>
          <p className="nd-lede">
            {tr("When I publish a new article or video, you get it by email. No spam, and you can leave any time.")}
          </p>
        </div>
        <div className="nd-signup-col">
          <SignupForm source="newsletter" copy={signupCopy(locale, undefined, false)} privacyHref={href("/privacy-policy-noeldcosta/")} />
        </div>
      </div>
    </section>
  );
}
