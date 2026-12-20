import Image from "next/image";
import Link from "next/link";
import { readingTime, type PostRecord } from "@/lib/content";
import { CASE_STUDIES, INDUSTRY_LABEL, REGION_LABEL, type CaseStudy } from "@/lib/case-studies";
import { TESTIMONIALS } from "@/components/article/testimonials/data";
import { canonicalTag, tagDisplayName } from "@/components/tagMeta";
import { CLIENT_WORK, CONTACT } from "@/data/site-menu";

/**
 * English /category/sap-case-studies/ (premium redesign, Noel, 20 December 2026).
 * The same eight case-study articles as /case-studies/, but laid out as a
 * reading list: the newest case first with its figures, then every case as a
 * row with its picture, its signed-off result and the article it leads to.
 * /case-studies/ stays the result-first portfolio; this page is the archive of
 * the write-ups.
 *
 * Figures, client labels and covers come from src/lib/case-studies.ts, which
 * takes them from the articles. Translated archives keep the shared category
 * layout in CategoryPage.
 */

const BY_SLUG = new Map(CASE_STUDIES.map((c) => [c.slug, c]));

/** "Government / Public Sector" -> "Government / public sector"; acronyms stay. */
function industry(c: CaseStudy) {
  return INDUSTRY_LABEL[c.industry]
    .split(" ")
    .map((w, i) => (i === 0 || w === w.toUpperCase() ? w : w.toLowerCase()))
    .join(" ");
}

function formatDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

function isoDate(iso?: string) {
  if (!iso) return undefined;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
}

/** "Middle Eastern retailer · GCC · 18 months", skipping a region the label already names. */
function scope(c: CaseStudy) {
  const region = REGION_LABEL[c.region];
  const parts = c.client.label.includes(region) ? [c.client.label] : [c.client.label, region];
  return [...parts, c.duration].join(" · ");
}

function CaseRow({ post, c }: { post: PostRecord; c?: CaseStudy }) {
  const fm = post.frontmatter;
  return (
    <li>
      <Link href={`/${fm.slug}/`} className="ccx-row">
        <span className="ccx-row-media">
          {c ? (
            <Image src={c.cover.src} alt="" fill sizes="(min-width: 1024px) 220px, (min-width: 640px) 160px, 100vw" />
          ) : null}
        </span>
        {c && (
          <span className="ccx-row-stat">
            <strong>{c.headlineStat.value}</strong>
            <span>{c.headlineStat.label}</span>
          </span>
        )}
        <span className="ccx-row-body">
          {c && <span className="ccx-kicker">{industry(c)}</span>}
          <h3>{fm.title}</h3>
          {fm.excerpt && <span className="ccx-excerpt">{fm.excerpt}</span>}
          <span className="ccx-meta">
            {c ? `${scope(c)} · ` : ""}
            {readingTime(post.body)} min read
          </span>
        </span>
        <span className="ccx-row-go" aria-hidden="true">
          →
        </span>
      </Link>
    </li>
  );
}

export default function CaseStudyCategory({
  posts,
  description,
}: {
  posts: PostRecord[];
  description: string;
}) {
  const [first, ...rest] = posts;
  const featured = first ? BY_SLUG.get(first.frontmatter.slug) : undefined;
  const latest = first?.frontmatter.date;

  // Topic chips: the tags these articles use most.
  const tagCounts: Record<string, number> = {};
  for (const post of posts) {
    for (const tag of post.frontmatter.tags ?? []) {
      const key = canonicalTag(tag);
      tagCounts[key] = (tagCounts[key] ?? 0) + 1;
    }
  }
  const topics = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  // Mike Papamichael's LinkedIn recommendation, verbatim (testimonials/data.ts):
  // finance, audit and process depth, the thread through these cases.
  const reference = TESTIMONIALS.find((t) => t.name === "Mike Papamichael");

  return (
    <div className="ccx">
      <section className="ccx-hero" aria-labelledby="ccx-title">
        <div className="ccx-wrap ccx-hero-grid">
          <div>
            <p className="ccx-eyebrow">
              <Link href="/best-sap-articles-for-implementation-noel-dcosta/">Articles</Link>
              <span aria-hidden="true">/</span>
              Client work
            </p>
            <h1 id="ccx-title" className="ccx-h1">
              SAP case studies. <span className="nd-hl">Real programmes, real outcomes</span>
            </h1>
          </div>
          <div className="ccx-hero-side">
            <p className="ccx-lede">{description}</p>
            <p className="ccx-hero-meta">
              <span>{posts.length} case studies</span>
              {latest && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    Latest <time dateTime={isoDate(latest)}>{formatDate(latest)}</time>
                  </span>
                </>
              )}
            </p>
            <Link href={CLIENT_WORK} className="ccx-link">
              Every programme, result first <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {first && (
        <section className="ccx-featured" aria-labelledby="ccx-featured-title">
          <div className="ccx-wrap ccx-featured-grid">
            {featured && (
              <Link href={`/${first.frontmatter.slug}/`} className="ccx-featured-media" tabIndex={-1} aria-hidden="true">
                <Image src={featured.cover.src} alt="" fill priority quality={80} sizes="(min-width: 1024px) 600px, 100vw" />
              </Link>
            )}
            <div className="ccx-featured-body">
              <p className="ccx-kicker">Newest case study{featured ? ` · ${industry(featured)}` : ""}</p>
              <h2 id="ccx-featured-title">
                <Link href={`/${first.frontmatter.slug}/`}>{first.frontmatter.title}</Link>
              </h2>
              {featured && (
                <p className="ccx-meta">
                  {scope(featured)} · {featured.role} · {readingTime(first.body)} min read
                </p>
              )}
              {first.frontmatter.excerpt && <p className="ccx-outcome">{first.frontmatter.excerpt}</p>}
              {featured && (
                <dl className="ccx-stats">
                  <div>
                    <dt>{featured.headlineStat.label}</dt>
                    <dd>{featured.headlineStat.value}</dd>
                  </div>
                  {/* Second figure only where the article gives one (as on /case-studies/). */}
                  {featured.slug === "sap-ecc-to-s4hana-migration-case-study" && (
                    <div>
                      <dt>outlets migrated across 7 countries</dt>
                      <dd>1,200+</dd>
                    </div>
                  )}
                </dl>
              )}
              <Link href={`/${first.frontmatter.slug}/`} className="ccx-link">
                Read the case study <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section className="ccx-list-section" aria-labelledby="ccx-list-title">
          <div className="ccx-wrap">
            <div className="ccx-list-head">
              <h2 id="ccx-list-title" className="ccx-h2">
                Every case study, <span className="nd-hl">newest first</span>
              </h2>
              <p>Clients stay anonymous under NDA. The industry, the scale and the timeline stay in, and each figure is the one the client signed off.</p>
            </div>
            <ol className="ccx-list">
              {rest.map((p) => (
                <CaseRow key={p.frontmatter.slug} post={p} c={BY_SLUG.get(p.frontmatter.slug)} />
              ))}
            </ol>
            {topics.length > 0 && (
              <nav className="ccx-topics" aria-label="Browse by topic">
                <span>Browse by topic</span>
                {topics.map(([tag, n]) => (
                  <Link key={tag} href={`/tag/${tag}/`}>
                    {tagDisplayName(tag)} <span className="c">{n}</span>
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </section>
      )}

      {reference && (
        <section className="ccx-ref" aria-label="Recommendation">
          <div className="ccx-wrap ccx-ref-grid">
            <blockquote>
              {reference.quote.map((q) => (
                <p key={q}>{q}</p>
              ))}
            </blockquote>
            <div className="ccx-ref-foot">
              <div className="ccx-ref-who">
                <Image src={reference.avatarUrl} alt="" width={56} height={56} />
                <p>
                  <strong>{reference.name}</strong>
                  <span>{reference.title}</span>
                </p>
              </div>
              <Link href={CONTACT} className="nd-btn nd-btn-primary">
                Discuss your programme <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
