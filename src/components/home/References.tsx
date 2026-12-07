"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export type Reference = { name: string; title: string; avatarUrl: string; quote: string; full: string[] };

/**
 * Recommendations, one at a time: a large quote beside the list of people who
 * gave one (6 Dec 2026, replaces the sideways row of cards). Every quote is in
 * the server HTML and shares one grid cell, so the section keeps its height when
 * the visitor picks another person. Nothing moves on its own. The list is a tab
 * list: arrow keys, Home and End move through it.
 */
export default function References({
  references,
  first,
  title,
  link,
  readLabel,
  closeLabel,
  quoteLang,
}: {
  references: Reference[];
  /** Name of the person shown first. */
  first?: string;
  title: string;
  link: { label: string; href: string };
  readLabel: string;
  closeLabel: string;
  /** "en" on translated pages: the recommendations are quoted verbatim in English. */
  quoteLang?: string;
}) {
  const [active, setActive] = useState(() => Math.max(0, references.findIndex((r) => r.name === first)));
  const [open, setOpen] = useState<Reference | null>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const hide = () => {
    setOpen(null);
    returnFocus.current?.focus({ preventScroll: true });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = references.length;
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const step: Record<string, number> = { ArrowDown: 1, ArrowUp: -1, ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 };
    let next: number;
    if (e.key in step) next = (active + step[e.key] + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section className="nd-refs" aria-labelledby="refs-title">
      <div className="nd-refs-head">
        <h3 id="refs-title" className="nd-display nd-ai-projects-title">
          {title}
        </h3>
        <Link className="nd-textlink" href={link.href}>
          {link.label} <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="nd-refs-body">
        <div className="nd-refs-stage">
          {references.map((r, i) => (
            <div
              key={r.name}
              id={`ref-panel-${i}`}
              role="tabpanel"
              aria-labelledby={`ref-tab-${i}`}
              className={`nd-refs-panel${i === active ? " is-active" : ""}`}
            >
              <figure lang={quoteLang}>
                <blockquote>
                  <p>&ldquo;{r.quote}&rdquo;</p>
                </blockquote>
                <figcaption>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.avatarUrl} alt={r.name} aria-hidden="true" width={64} height={80} loading="lazy" decoding="async" />
                  <span>
                    <b>{r.name}</b>
                    <span>{r.title}</span>
                  </span>
                </figcaption>
              </figure>
              <button
                type="button"
                className="nd-refs-more"
                onClick={(e) => {
                  returnFocus.current = e.currentTarget;
                  setOpen(r);
                }}
              >
                {readLabel}
              </button>
            </div>
          ))}
        </div>

        <div className="nd-refs-people" role="tablist" aria-label={title} onKeyDown={onKey}>
          {references.map((r, i) => (
            <button
              key={r.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`ref-tab-${i}`}
              aria-controls={`ref-panel-${i}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              lang={quoteLang}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={r.avatarUrl} alt="" width={48} height={48} loading="lazy" decoding="async" />
              <span className="who">
                <b>{r.name}</b>
                <span>{r.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="nd-ref-dialog"
        aria-labelledby="ref-dialog-name"
        onClose={() => open && hide()}
        onClick={(e) => e.target === e.currentTarget && hide()}
      >
        {open && (
          <div className="nd-ref-dialog-inner" lang={quoteLang}>
            <button type="button" className="x" aria-label={closeLabel} onClick={hide}>
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
            <div className="who">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={open.avatarUrl} alt={open.name} aria-hidden="true" width={72} height={72} />
              <div>
                <b id="ref-dialog-name">{open.name}</b>
                <span>{open.title}</span>
              </div>
            </div>
            <blockquote>
              {open.full.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </blockquote>
            <Link className="nd-textlink" href={link.href} onClick={() => setOpen(null)}>
              {link.label} <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </dialog>
    </section>
  );
}
