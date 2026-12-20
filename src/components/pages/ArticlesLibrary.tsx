import { isRetiredHero } from "@/lib/retired-images";
import TitleCard from "@/components/article/TitleCard";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { getAllPostSlugs, getPost, readingTime, type Locale, type PostRecord } from "@/lib/content";
import { buildLocalizedPath, isPublishedTranslatedLocale } from "@/lib/locale-url";
import { getArticleMessages } from "@/lib/article-localization";
import imageDimensions from "@/data/image-dimensions.json";
import { translator } from "@/i18n";
import sections from "@/data/page-sections.json";
import subgroups from "@/data/library-subgroups.json";
import LibrarySearch from "./LibrarySearch";

type SectionEntry = { section: string; group: string };
const SECTIONS = sections as Record<string, SectionEntry>;
const DIMENSIONS = imageDimensions as Record<string, { width: number; height: number }>;
const SUBGROUPS = subgroups as Record<string, { title: string; slugs: string[] }[]>;

/** Lowercased title and summary, matched by the library search box. */
function searchText(post: PostRecord) {
  const fm = post.frontmatter;
  return [fm.h1 || fm.title, fm.excerpt || fm.deck || ""].join(" ").toLocaleLowerCase();
}

export const LIBRARY_GROUPS = [
  { id: "enterprise-applications", title: "Enterprise applications", area: "var(--area-apps)", match: (s: SectionEntry) => s.section === "Articles" && s.group === "Enterprise Applications" },
  { id: "data-analytics", title: "Data & analytics", area: "var(--area-data)", match: (s: SectionEntry) => s.section === "Articles" && s.group === "Data & Analytics" },
  { id: "ai", title: "AI", area: "var(--area-ai)", match: (s: SectionEntry) => s.section === "Articles" && s.group === "AI" },
  { id: "consulting-practice", title: "Consulting practice", area: "var(--accent2)", match: (s: SectionEntry) => s.section === "Articles" && s.group === "Consulting practice" },
  { id: "case-studies", title: "Case studies", area: "var(--accent)", match: (s: SectionEntry) => s.section === "Client work" },
  { id: "academy", title: "Consulting careers and learning", area: "var(--mut2)", match: (s: SectionEntry) => s.section === "Consulting careers and learning" },
] as const;

/** Local hero images are checked on disk so a missing file never shows as a broken image. */
// Retired generated heroes fall back to the monogram tile (src/lib/retired-images.ts).
export function heroAvailable(src: string | undefined): boolean {
  if (!src || isRetiredHero(src)) return false;
  if (/^https?:\/\//.test(src)) return true;
  return existsSync(join(process.cwd(), "public", decodeURI(src)));
}

type Thumb = { src: string; srcSmall: string; alt: string };

/**
 * Original still-life thumbnails for articles whose hero is retired or
 * missing (src/data/library-thumbs.json, briefs in
 * docs/claude/assets/library-thumbnail-briefs.md). Read once per build;
 * an absent file means every such card keeps its title card.
 */
let thumbs: Record<string, Thumb> | null = null;
export function libraryThumb(slug: string): Thumb | undefined {
  // Cached in production builds only, so the dev server picks up new pictures.
  if (!thumbs || process.env.NODE_ENV !== "production") {
    const file = join(process.cwd(), "src", "data", "library-thumbs.json");
    thumbs = existsSync(file) ? (JSON.parse(readFileSync(file, "utf8")) as Record<string, Thumb>) : {};
  }
  const t = thumbs[slug];
  return t && existsSync(join(process.cwd(), "public", t.srcSmall)) ? t : undefined;
}

type LibraryItem = { post: PostRecord; href: string; localized: boolean };

/** Every article, grouped by the menu areas, in the reader's language where a translation is published. */
export function getLibrary(locale: Locale) {
  const groups = LIBRARY_GROUPS.map((g) => ({ ...g, items: [] as LibraryItem[] }));
  for (const slug of getAllPostSlugs()) {
    const entry = SECTIONS[`/${slug}/`];
    if (!entry) continue;
    const group = groups.find((g) => g.match(entry));
    if (!group) continue;
    const english = getPost(slug, "en");
    if (!english || english.frontmatter.noindex) continue;
    let post = english;
    let localized = false;
    if (locale !== "en" && isPublishedTranslatedLocale(locale)) {
      const translated = getPost(slug, locale);
      if (translated && !translated.isFallback && translated.locale === locale) {
        post = translated;
        localized = true;
      }
    }
    const href = localized ? buildLocalizedPath(locale, `/${slug}/`) : `/${slug}/`;
    group.items.push({ post, href, localized });
  }
  for (const g of groups) {
    g.items.sort(
      (a, b) =>
        new Date(b.post.frontmatter.updated || b.post.frontmatter.date).getTime() -
        new Date(a.post.frontmatter.updated || a.post.frontmatter.date).getTime(),
    );
  }
  return groups.filter((g) => g.items.length > 0);
}

function formatDate(value: string | undefined, dateLocale: string) {
  if (!value) return null;
  const d = new Date(value.replace(" ", "T"));
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(dateLocale, { year: "numeric", month: "short" });
}

export function PostCard({
  item,
  dateLocale,
  readSuffix,
  area,
  showDate = true,
}: {
  item: LibraryItem;
  dateLocale: string;
  readSuffix: string;
  area?: string;
  showDate?: boolean;
}) {
  const fm = item.post.frontmatter;
  const dims = fm.hero ? DIMENSIONS[fm.hero] : undefined;
  const lang = item.localized ? undefined : "en";
  // The library still life wins over the article hero, so the library reads as one set.
  const thumb = libraryThumb(fm.slug);
  return (
    <li data-lib-q={searchText(item.post)}>
      <Link className="nd-card nd-post-card nd-glow" href={item.href} hrefLang={lang} lang={lang}>
        {area && <span className="nd-card-band" style={{ background: area }} aria-hidden="true" />}
        <div className="thumb">
          {!thumb && heroAvailable(fm.hero) ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={fm.hero} alt={fm.h1 || fm.title} aria-hidden="true" loading="lazy" decoding="async" width={dims?.width} height={dims?.height} />
          ) : thumb ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={thumb.srcSmall}
              srcSet={`${thumb.srcSmall} 640w, ${thumb.src} 1280w`}
              sizes="(min-width: 1024px) 360px, 92vw"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              width={640}
              height={360}
            />
          ) : (
            <TitleCard title={fm.h1 || fm.title} seed={fm.slug} size="thumb" />
          )}
        </div>
        <div className="inner">
          <h3>{fm.h1 || fm.title}</h3>
          {(fm.excerpt || fm.deck) && <p className="text">{fm.excerpt || fm.deck}</p>}
          <div className="foot">
            {showDate && <span>{formatDate(fm.updated || fm.date, dateLocale)}</span>}
            <span>
              {readingTime(item.post.body)} {readSuffix}
            </span>
          </div>
        </div>
      </Link>
    </li>
  );
}

/** One line of the compact index: small picture and title. */
function LibraryRow({ item }: { item: LibraryItem }) {
  const fm = item.post.frontmatter;
  const lang = item.localized ? undefined : "en";
  // The library still life wins over the article hero, so the library reads as one set.
  const thumb = libraryThumb(fm.slug);
  const pic = thumb?.srcSmall ?? (heroAvailable(fm.hero) ? fm.hero : undefined);
  return (
    <li data-lib-q={searchText(item.post)}>
      <Link className="nd-lib-row" href={item.href} hrefLang={lang} lang={lang}>
        <span className="pic" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {pic && <img src={pic} alt="" loading="lazy" decoding="async" width={160} height={90} />}
        </span>
        <span className="t">{fm.h1 || fm.title}</span>
      </Link>
    </li>
  );
}

/**
 * Splits a large group into the sub-groups in src/data/library-subgroups.json,
 * newest first inside each. Articles not listed there land in "Other articles",
 * so a new post is never dropped from the library.
 */
function splitGroup(id: string, items: LibraryItem[]) {
  const spec = SUBGROUPS[id];
  if (!spec) return null;
  const parts = spec.map((sg) => ({ title: sg.title, items: items.filter((i) => sg.slugs.includes(i.post.frontmatter.slug)) }));
  const listed = new Set(spec.flatMap((sg) => sg.slugs));
  const rest = items.filter((i) => !listed.has(i.post.frontmatter.slug));
  if (rest.length) parts.push({ title: "Other articles", items: rest });
  return parts.filter((p) => p.items.length > 0);
}

export default function ArticlesLibrary({ locale }: { locale: Locale }) {
  const groups = getLibrary(locale);
  const messages = getArticleMessages(locale);
  const tr = translator(locale);
  return (
    <div className="nd-library">
      <LibrarySearch label={tr("Find an article")} empty={tr("No article matches that search.")} clear={tr("Clear search")} />
      {/* Mobile and tablet: one tap to any group (the side rail does this on desktop). */}
      <nav className="nd-lib-jump" aria-label={tr("Articles")}>
        {groups.map((g) => (
          <a key={g.id} href={`#${g.id}`}>
            {tr(g.title)}
          </a>
        ))}
      </nav>
      {groups.map((g) => {
        const parts = splitGroup(g.id, g.items);
        // Small groups show every article as a card; larger ones lead with three.
        const lead = parts ? 3 : g.items.length <= 6 ? g.items.length : 3;
        const leadItems = g.items.slice(0, lead);
        const leadSet = new Set(leadItems.map((i) => i.href));
        return (
          <section key={g.id} id={g.id} className="nd-library-group" aria-labelledby={`${g.id}-title`} data-lib-box="">
            <div className="nd-library-head">
              <h2 id={`${g.id}-title`} className="nd-display">
                <i style={{ background: g.area }} aria-hidden="true" />
                {tr(g.title)}
              </h2>
              <span className="nd-label">{g.items.length}</span>
            </div>
            {/* The three newest as cards, the rest as a compact index (19 Dec 2026). */}
            <ul className="nd-list" data-lib-box="">
              {leadItems.map((item) => (
                <PostCard
                  key={item.href}
                  item={item}
                  dateLocale={messages.dateLocale}
                  readSuffix={messages.readingTimeSuffix}
                  area={g.area}
                  showDate={false}
                />
              ))}
            </ul>
            {parts
              ? parts.map((p) => {
                  // The lead cards already show the newest three; each topic lists the rest.
                  const rest = p.items.filter((i) => !leadSet.has(i.href));
                  if (!rest.length) return null;
                  const subId = `${g.id}-${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`;
                  return (
                    <div key={p.title} className="nd-lib-sub" data-lib-box="">
                      <h3 id={subId} className="nd-lib-sub-title">
                        {tr(p.title)}
                      </h3>
                      <ul className="nd-lib-rows" aria-labelledby={subId}>
                        {rest.map((item) => (
                          <LibraryRow key={item.href} item={item} />
                        ))}
                      </ul>
                    </div>
                  );
                })
              : g.items.length > lead && (
                  <ul className="nd-lib-rows" data-lib-box="">
                    {g.items.slice(lead).map((item) => (
                      <LibraryRow key={item.href} item={item} />
                    ))}
                  </ul>
                )}
          </section>
        );
      })}
    </div>
  );
}
