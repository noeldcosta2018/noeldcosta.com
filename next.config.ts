import type { NextConfig } from "next";
import { legacyRedirectRules, wordpressSystemRedirects } from "./src/lib/legacy-redirects.mjs";

// ---------------------------------------------------------------------------
// Full Content-Security-Policy, currently sent as Content-Security-Policy-Report-Only.
//
// Report-only means the browser blocks nothing: it only prints a console
// message for anything the policy would have blocked. The small enforced CSP
// further down (frame-ancestors, base-uri, object-src, upgrade-insecure-
// requests) keeps protecting the site meanwhile.
//
// To enforce: check the browser console on the live site (home, an article
// with a video, /book-a-call/ after the form, /contact-noel-erp-support/,
// /books/, /de/, /admin/login/) for "[Report Only]" violations, then change
// FULL_CSP_MODE below to "enforce". That one line replaces the small enforced
// CSP with this full policy and drops the report-only header.
//
// Every host is here because the site loads it:
// - img-src i.ytimg.com: YouTube thumbnails as plain <img> (article video
//   facades, the home page video row). Other remotePatterns images go
//   through next/image, which serves them from /_next/image (self).
// - img-src images.pexels.com: stock photos in article bodies as raw <img>.
// - frame-src www.youtube-nocookie.com: the player, created only on play.
// - frame-src the Cal.com booking page: /book-a-call/ iframes it after the
//   intake form (NEXT_PUBLIC_CONSULTING_CAL_URL, default cal.com).
// - frame-src spiffy-marshmallow-1c416c.netlify.app: interactive tool
//   embedded in the S/4HANA migration strategy article (all locales).
// - connect-src the Supabase project: the admin sign-in and sign-out run
//   Supabase Auth in the browser. Taken from the same settings the server
//   uses (ERPCV_SUPABASE_URL, else SUPABASE_URL), so no project is hard-coded.
// Fonts are self-hosted by next/font, and the site's own API routes are
// same-origin, so font-src and connect-src need nothing else.
// 'unsafe-inline' scripts: the App Router's inline bootstrap, the theme
// script and JSON-LD. 'unsafe-eval' only in `next dev` (React needs it for
// dev error stacks; neither React nor Next.js use eval in production).
// ---------------------------------------------------------------------------
const FULL_CSP_MODE = "report-only" as "report-only" | "enforce";

function originOf(url: string | undefined): string | null {
  if (!url) return null;
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

// Mirrors supabaseEnv() in src/lib/supabase/server.ts: the ERPCV set wins
// when all three of its settings exist.
const supabaseOrigin = originOf(
  process.env.ERPCV_SUPABASE_URL && process.env.ERPCV_SUPABASE_ANON_KEY && process.env.ERPCV_SUPABASE_SERVICE_ROLE_KEY
    ? process.env.ERPCV_SUPABASE_URL
    : process.env.SUPABASE_URL,
);
// Same default as CONSULTING_CAL_URL in src/lib/call-intake.ts.
const bookingOrigin = originOf(process.env.NEXT_PUBLIC_CONSULTING_CAL_URL) ?? "https://cal.com";

const isDev = process.env.NODE_ENV === "development";

const FULL_CSP_DIRECTIVES: string[] = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://i.ytimg.com https://images.pexels.com",
  "font-src 'self' data:",
  ["connect-src 'self'", supabaseOrigin].filter(Boolean).join(" "),
  `frame-src 'self' https://www.youtube-nocookie.com ${bookingOrigin} https://spiffy-marshmallow-1c416c.netlify.app`,
  "media-src 'self'",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
];

// The enforced policy the site has sent since before the full policy existed.
const SAFE_CSP = "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests";

const FULL_CSP = FULL_CSP_DIRECTIVES.join("; ");
// Browsers ignore upgrade-insecure-requests in a report-only policy and print
// a warning about it, so the report-only copy leaves it out (the enforced
// SAFE_CSP already applies it).
const FULL_CSP_REPORT_ONLY = FULL_CSP_DIRECTIVES.filter((d) => d !== "upgrade-insecure-requests").join("; ");

const cspHeaders: { key: string; value: string }[] =
  FULL_CSP_MODE === "enforce"
    ? [{ key: "Content-Security-Policy", value: FULL_CSP }]
    : [
        { key: "Content-Security-Policy", value: SAFE_CSP },
        { key: "Content-Security-Policy-Report-Only", value: FULL_CSP_REPORT_ONLY },
      ];

const nextConfig: NextConfig = {
  // Preserve the WordPress URL contract: every legacy URL ends in `/`, and
  // 64.5% of clicks come via GTranslate, which fetches the origin path
  // verbatim. With `trailingSlash: true`, Next.js emits trailing slashes in
  // sitemap, canonical, and generated <Link> hrefs, and 308-redirects any
  // bare-path hit to its trailing-slash form. Single source of truth for
  // the URL shape — matters more than the routing ergonomics.
  trailingSlash: true,
  // Inline critical above-the-fold CSS and defer the rest. Uses
  // `critters` under the hood (already in deps). Eliminates the two
  // large render-blocking _next/static/chunks/*.css requests for
  // first-paint, dropping LCP by ~200-400 ms on cold loads.
  experimental: {
    optimizeCss: true,
    // One branded 404 for unmatched URLs across both root layouts
    // ((site) English and (localized)/[locale]). See app/global-not-found.tsx.
    globalNotFound: true,
  },
  images: {
    // Serve AVIF when supported, WebP as fallback. AVIF cuts the headshot
    // PNG (4.6 MB source) by ~85% at equivalent quality. Browser
    // negotiation is automatic via Accept headers.
    formats: ["image/avif", "image/webp"],
    // Trim device-pixel-ratio variants. Default Next.js generates up to
    // 3840w which is wasteful for our largest single image (headshot,
    // 480px display max). Capping at 1920w covers 4x DPR on a 480px slot
    // and 2x DPR on a 960px slot — every realistic case for this site.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Cards lean on `quality={70}` to shave bytes — list it alongside the
    // Next.js default of 75 so the runtime stops warning on every render.
    qualities: [70, 75],
    remotePatterns: [
      // YouTube thumbnails — RSS feed uses numbered subdomains (i1–i4.ytimg.com)
      { protocol: "https", hostname: "**.ytimg.com" },
      { protocol: "https", hostname: "img.youtube.com" },
      // Pexels stock imagery used in blog body content. Free, commercial-use,
      // no attribution required. Article authors embed via raw <img> tags
      // (which bypass next/image), but listing here keeps the policy clean
      // if any tool wraps these URLs in next/image later.
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  // Keep the /content/ tree (268 MB of MDX) and public images out of every
  // serverless function bundle on Vercel. Static pages read content at build
  // time and bake it into HTML, so the runtime function body does not need
  // the raw MDX files. Without this, each page function balloons to ~264 MB
  // and Vercel rejects the deploy (250 MB cap per function).
  //
  // Docs: https://nextjs.org/docs/app/api-reference/config/next-config-js/output
  // The '/*' key targets all routes; values are globs from project root.
  outputFileTracingExcludes: {
    "/*": [
      "content/**",
      "public/images/**",
      "scripts/**",
      ".next/cache/**",
      "node_modules/@anthropic-ai/sdk/**/*.md",
    ],
  },
  // Translated homepages (/de/, /fr/ ...) are rendered by the translated content
  // route at /<locale>/__home/. A rewrite keeps the public URL /<locale>/ without
  // a route that would also match every one-segment English path. Locales whose
  // homepage is not generated simply 404 as before.
  rewrites: async () => [
    {
      source: "/:locale(ar|de|el|es|fr|hi|hr|it|ja|ko|nl|pt|ru|tr|zh-CN|zh-TW)/",
      destination: "/:locale/__home/",
    },
  ],
  // Old WordPress URLs that the live site 301-redirects today, recreated on
  // Noel's approval (7 October 2026). Checked before pages and the proxy.
  // WordPress media, feed and sitemap addresses: see wordpressSystemRedirects.
  redirects: async () => [...legacyRedirectRules(), ...wordpressSystemRedirects()],
  // Security headers — applied globally. The enforced Content-Security-Policy
  // only sets directives that cannot block a resource the site loads
  // (frame-ancestors, base-uri, object-src, upgrade-insecure-requests). The
  // full allowlist policy is sent report-only until it has been checked on
  // the live site (FULL_CSP_MODE at the top of this file).
  headers: async () => [
    // The site-search data files are JSON for the search box, not pages:
    // keep them out of search results and SEO reports.
    {
      source: "/search-index/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    },
    {
      source: "/:path*",
      headers: [
        // Stop browsers MIME-sniffing responses (defends against
        // confused-deputy attacks where untrusted content is reinterpreted)
        { key: "X-Content-Type-Options", value: "nosniff" },
        // HTTPS only, for two years, subdomains included. Vercel also redirects
        // http to https; this tells browsers never to try http again.
        {
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains",
        },
        // Prevent the site being framed by other origins (clickjacking)
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        // Send referrer to same-origin in full, cross-origin only the origin
        // (gives analytics referrer signal without leaking full URLs)
        {
          key: "Referrer-Policy",
          value: "strict-origin-when-cross-origin",
        },
        // Disable powerful APIs we don't use; opt out of FLoC cohorts
        {
          key: "Permissions-Policy",
          value:
            "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
        },
        // Content-Security-Policy, safe subset (SAFE_CSP): no other site may
        // frame these pages (modern form of X-Frame-Options), injected <base>
        // tags cannot redirect relative URLs, no plugin content, and any
        // http:// resource is upgraded to https://. Plus the full policy as
        // Content-Security-Policy-Report-Only; see FULL_CSP_MODE at the top.
        ...cspHeaders,
      ],
    },
  ],
};

export default nextConfig;
