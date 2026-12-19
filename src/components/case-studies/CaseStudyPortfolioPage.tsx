import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { CloseBand } from "@/components/home/HomeSections";
import {
  type CaseStudy,
  REGION_LABEL,
  getAnchorCaseStudies,
  getArchiveCaseStudies,
  getFeaturedCaseStudy,
} from "@/lib/case-studies";
import { TESTIMONIALS } from "@/components/article/testimonials/data";
import { getPage } from "@/lib/content";
import { buildLanguageAlternates } from "@/lib/seo-graph";

/**
 * /case-studies/ portfolio page, written for a CEO or CFO deciding in a few
 * minutes whether my experience matches their programme (redesign, Noel,
 * 19 December 2026).
 *
 *   1. Hero       the claim and who it is for
 *   2. Featured   the largest programme and its signed-off figures
 *   3. Ledger     every other programme, result first, with my role
 *   4. Reference  one LinkedIn recommendation, quoted verbatim
 *   5. Close band shared call to action
 *
 * Everything renders on the server, so the first HTML carries every link.
 * Figures come from src/lib/case-studies.ts, which takes them from the case
 * study articles. Nothing here is invented or rounded up.
 */

/** Sub-line under a title: who, where, how long and what I did. */
function subline(c: CaseStudy) {
  const region = REGION_LABEL[c.region];
  // Skip the region when the client label already names it ("UK, Africa, Asia").
  const parts = c.client.label.includes(region) ? [c.client.label] : [c.client.label, region];
  return [...parts, c.duration, c.role].join(" · ");
}

function LedgerRow({ c }: { c: CaseStudy }) {
  return (
    <li>
      <Link href={`/${c.slug}/`} className="csx-row">
        <span className="csx-row-stat">
          <strong>{c.headlineStat.value}</strong>
          <span>{c.headlineStat.label}</span>
        </span>
        <span className="csx-row-body">
          <h3>
            {c.headline.primary} <span className="nd-hl">{c.headline.italic}</span>
          </h3>
          <span className="csx-sub">{subline(c)}</span>
        </span>
        <span className="csx-row-go" aria-hidden="true">
          →
        </span>
      </Link>
    </li>
  );
}

export default function CaseStudyPortfolioPage() {
  const featured = getFeaturedCaseStudy();
  const others = [...getAnchorCaseStudies(), ...getArchiveCaseStudies()];

  // The flat /case-studies/ URL has translated versions (/de/case-studies/ ...),
  // so the nav offers the language menu.
  const casePage = getPage("case-studies", "en");
  const languages = casePage ? buildLanguageAlternates("page", casePage) : undefined;

  // The featured programme: two sentences and three figures, all from its article.
  const isMigration = featured.slug === "sap-ecc-to-s4hana-migration-case-study";
  const featuredSummary = isMigration
    ? "A decade of custom ECC code had become a liability. Brownfield S/4HANA with selective redesign, and finance close went from weekends to before lunch."
    : featured.outcome;
  const featuredStats = isMigration
    ? [
        { value: "44%", label: "custom code cut to near zero" },
        { value: "1,200+", label: "outlets migrated across 7 countries" },
      ]
    : [{ value: featured.headlineStat.value, label: featured.headlineStat.label }];

  // Andrew MacFarlane's LinkedIn recommendation, verbatim (see testimonials/data.ts).
  const reference = TESTIMONIALS.find((t) => t.name === "Andrew MacFarlane");

  return (
    <>
      <Nav languages={languages} />
      <main id="main-content" className="nd-main csx">
        <section className="csx-hero" aria-labelledby="csx-title">
          <div className="csx-wrap csx-hero-grid">
            <h1 id="csx-title" className="csx-h1">
              Programmes <span className="nd-hl">I&apos;ve worked on</span>
            </h1>
            <div className="csx-hero-side">
              <p className="csx-lede">
                What each programme needed, what I did and what changed. Public sector, manufacturing, finance, retail
                and defence, across the GCC, the UK, Europe and South Asia.
              </p>
              <Link href="/contact-noel-erp-support/" className="nd-btn nd-btn-primary">
                Discuss your programme <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="csx-featured" aria-labelledby="csx-featured-title">
          <div className="csx-wrap csx-featured-grid">
            <Link href={`/${featured.slug}/`} className="csx-featured-media" tabIndex={-1} aria-hidden="true">
              <Image src={featured.cover.src} alt="" fill priority quality={80} sizes="(min-width: 1024px) 580px, 100vw" />
            </Link>
            <div className="csx-featured-body">
              <h2 id="csx-featured-title">
                {featured.headline.primary} <span className="nd-hl">{featured.headline.italic}</span>
              </h2>
              <p className="csx-sub">{subline(featured)}</p>
              <p className="csx-outcome">{featuredSummary}</p>
              <dl className="csx-stats">
                {featuredStats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={`/${featured.slug}/`} className="csx-link">
                Read the full case study <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="programmes" className="csx-ledger" aria-labelledby="csx-ledger-title">
          <div className="csx-wrap">
            <div className="csx-ledger-head">
              <h2 id="csx-ledger-title" className="csx-h2">
                Every programme, <span className="nd-hl">result first</span>
              </h2>
              <p>Clients stay anonymous under NDA. Industry, scale and timeline stay in, and every figure is the one the client signed off.</p>
            </div>
            <ol className="csx-list">
              {others.map((c) => (
                <LedgerRow key={c.slug} c={c} />
              ))}
            </ol>
          </div>
        </section>

        {reference && (
          <section className="csx-ref" aria-label="Recommendation">
            <div className="csx-wrap csx-ref-grid">
              <blockquote>
                {reference.quote.map((q) => (
                  <p key={q}>{q}</p>
                ))}
              </blockquote>
              <div className="csx-ref-who">
                <Image src={reference.avatarUrl} alt="" width={56} height={56} />
                <p>
                  <strong>{reference.name}</strong>
                  <span>{reference.title}</span>
                  <span>LinkedIn recommendation</span>
                </p>
              </div>
            </div>
          </section>
        )}

        <CloseBand />
      </main>
      <Footer />
    </>
  );
}
