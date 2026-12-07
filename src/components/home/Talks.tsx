import { CHANNEL_URL, formatDuration, getChannelVideos, type ChannelVideo } from "@/lib/youtube-library";
import { translator } from "@/i18n";
import type { Locale } from "@/lib/locales";

// The latest video large, the four before it in a short list (6 Dec 2026,
// replaces one long row with a scrollbar). Every other talk is on the channel,
// one link away. Links open the video on YouTube. No play badge on the pictures:
// it covered the words in the thumbnails.

const SHOWN = 5;

// YouTube titles use dashes as separators; the site uses a colon instead.
function plainTitle(title: string): string {
  return title.replace(/\s*[\u{2013}\u{2014}]\s*/gu, ": ");
}

function Video({ video, lead, titleLang }: { video: ChannelVideo; lead?: boolean; titleLang?: string }) {
  const length = formatDuration(video.duration);
  const base = `https://i.ytimg.com/vi/${video.id}`;
  return (
    <li>
      <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
        <span className="thumb">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lead ? `${base}/sddefault.jpg` : `${base}/mqdefault.jpg`}
            srcSet={lead ? `${base}/sddefault.jpg 640w, ${base}/hq720.jpg 1280w` : undefined}
            sizes={lead ? "(min-width: 1024px) 660px, calc(100vw - 40px)" : undefined}
            alt=""
            loading="lazy"
            decoding="async"
            width={lead ? 1280 : 320}
            height={lead ? 720 : 180}
          />
        </span>
        <span className="text">
          <span className="title" lang={titleLang}>
            {plainTitle(video.title)}
          </span>
          {length && (
            <span className="len">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true">
                <path d="M6 4v16l14-8z" />
              </svg>
              {length}
            </span>
          )}
        </span>
      </a>
    </li>
  );
}

export default async function Talks({ locale = "en" }: { locale?: Locale }) {
  const tr = translator(locale);
  const titleLang = locale === "en" ? undefined : "en";
  const videos = await getChannelVideos();
  if (videos.length === 0) return null;

  return (
    <section className="nd-section nd-videos" id="videos" aria-labelledby="videos-title">
      <div className="nd-container">
        <div className="nd-header-row">
          <div>
            <h2 id="videos-title" className="nd-display nd-h2">
              {tr("Talks and videos")}
            </h2>
            <p className="nd-lede">
              {tr("{count} talks on SAP, ERP programmes, data and AI. Straight answers, from the work.").replace("{count}", String(videos.length))}
            </p>
          </div>
          <a className="nd-textlink" href={CHANNEL_URL} target="_blank" rel="noopener noreferrer">
            {tr("Subscribe on YouTube")} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ul className="nd-talks" aria-label={tr("Latest videos")}>
          {videos.slice(0, SHOWN).map((v, i) => (
            <Video key={v.id} video={v} lead={i === 0} titleLang={titleLang} />
          ))}
        </ul>
      </div>
    </section>
  );
}
