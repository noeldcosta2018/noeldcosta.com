import Image from "next/image";
import Link from "next/link";
import { translator } from "@/i18n";
import type { Locale } from "@/lib/locales";
import { localizeHref } from "@/lib/link-repair";
import { AREAS } from "@/components/pages/ExpertiseAreas";
import { TESTIMONIALS } from "@/components/article/testimonials/data";
import { ABOUT, CLIENT_WORK, CONTACT } from "@/data/site-menu";

/**
 * /erp-ai-services/ in every published language (premium redesign, Noel,
 * 20 December 2026).
 *
 *   1. Hero      the promise, and the three areas as a numbered index
 *   2. Proof     three figures already shown on the homepage
 *   3. Areas     one editorial chapter per area: the claim on the left, the
 *                services as ruled rows on the right (no grid of equal cards)
 *   4. Reference one LinkedIn recommendation, quoted verbatim
 *
 * All visible text is an existing i18n key (the area copy in ExpertiseAreas,
 * the figures from the homepage hero), so the translated pages stay fully
 * translated. Anchors stay English: the Expertise menu links to them.
 */

const STATS = [
  { value: "25", label: "Years in enterprise applications" },
  { value: "84", label: "Government entities advised on the move to Oracle Fusion" },
  { value: "800+", label: "SAP, Oracle and Microsoft consultants led" },
];

export default function ExpertiseHub({
  locale = "en",
  prefix = null,
  title,
  lede,
}: {
  locale?: Locale;
  prefix?: string | null;
  title: string;
  lede?: string;
}) {
  const t = translator(locale);
  const href = (h: string) => localizeHref(prefix, h);
  // Adam Boukadida on the Etihad finance roadmap: SAP, Microsoft reporting and
  // automation in one programme, the spread this page describes.
  const reference = TESTIMONIALS.find((r) => r.name === "Adam Boukadida");
  const quoteLang = locale !== "en" ? "en" : undefined;

  return (
    <div className="esx">
      <section className="esx-hero" aria-labelledby="esx-title">
        <div className="esx-wrap esx-hero-grid">
          <div className="esx-hero-copy">
            <p className="esx-eyebrow">{t("Expertise")}</p>
            <h1 id="esx-title" className="esx-h1">
              {title}
            </h1>
            {lede && <p className="esx-lede">{lede}</p>}
            <div className="esx-actions">
              <Link href={href(CONTACT)} className="nd-btn nd-btn-primary">
                {t("Discuss your project")} <span aria-hidden="true">→</span>
              </Link>
              <Link href={href(CLIENT_WORK)} className="esx-textlink">
                {t("All case studies")} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <nav className="esx-index" aria-label={t("Expertise")}>
            <ol>
              {AREAS.map((area) => (
                <li key={area.id}>
                  <a href={`#${area.id}`} style={{ ["--esx-area" as string]: area.color }}>
                    <span className="n">{area.num}</span>
                    <span className="t">
                      <strong>{t(area.name)}</strong>
                      <span>{t(area.claim)}</span>
                    </span>
                    <span className="go" aria-hidden="true">
                      ↓
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <section className="esx-proof" aria-label={t("Experience in numbers")}>
        <dl className="esx-wrap esx-stats">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt>{t(s.label)}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {AREAS.map((area, i) => (
        <section
          key={area.id}
          id={area.id}
          className={i % 2 === 1 ? "esx-area alt" : "esx-area"}
          aria-labelledby={`${area.id}-title`}
          style={{ ["--esx-area" as string]: area.color }}
        >
          <div className="esx-wrap esx-area-grid">
            <header className="esx-area-head">
              <span className="esx-num">{area.num}</span>
              <h2 id={`${area.id}-title`} className="esx-h2">
                {t(area.name)}
              </h2>
              <p className="esx-claim">{t(area.claim)}</p>
            </header>
            <ol className="esx-items">
              {area.items.map((item) => (
                <li key={item.id} id={item.id}>
                  <h3>{t(item.title)}</h3>
                  <div className="esx-item-body">
                    <p>{t(item.text)}</p>
                    {item.proof && <p className="esx-proofline">{t(item.proof)}</p>}
                    {item.link && (
                      <Link className="esx-textlink" href={href(item.link.href)}>
                        {t(item.link.label)} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      {reference && (
        <section className="esx-ref" aria-label={t("Recommendations")}>
          <div className="esx-wrap esx-ref-grid">
            <blockquote lang={quoteLang}>
              {reference.quote.map((q) => (
                <p key={q}>{q}</p>
              ))}
            </blockquote>
            <div className="esx-ref-foot">
              <div className="esx-ref-who">
                <Image src={reference.avatarUrl} alt="" width={56} height={56} />
                <p>
                  <strong>{reference.name}</strong>
                  <span lang={quoteLang}>{reference.title}</span>
                </p>
              </div>
              <Link className="esx-textlink" href={`${href(ABOUT)}#recommendations`}>
                {t("Read the recommendations")} <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
