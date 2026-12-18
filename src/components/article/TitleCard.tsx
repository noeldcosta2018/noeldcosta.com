// Branded title card (Noel, 15 November 2026): stands in for an article image
// when a post has none, or its hero was retired (src/lib/retired-images.ts).
// Pure HTML and CSS, so nothing is generated or downloaded: the title on one of
// four warm washes, the category, and the ND monogram. Decorative: the title is
// already the page's h1 or the card's h3, so the card is aria-hidden.

const WASHES = ["apricot", "butter", "sand", "mist"] as const;

/** A stable wash per article, so a post keeps its colour across pages. */
function washFor(key: string) {
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return WASHES[h % WASHES.length];
}

export default function TitleCard({
  title,
  label,
  seed,
  size = "hero",
}: {
  title: string;
  label?: string;
  /** Usually the slug. */
  seed: string;
  size?: "hero" | "thumb";
}) {
  return (
    <div className={`nd-titlecard is-${size}`} data-wash={washFor(seed)} aria-hidden="true">
      {label && <span className="label">{label}</span>}
      <span className="title">{title}</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="mark" src="/brand/nd-monogram.svg" alt="" width={48} height={29} />
    </div>
  );
}
