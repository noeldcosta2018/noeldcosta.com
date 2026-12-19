import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import {
  ArticlesAndTools,
  ClientWork,
  CloseBand,
  Ecosystem,
  Expertise,
  FeaturedInterview,
  HomeHero,
  Recommendations,
  SignupBand,
  WorkingWithMe,
} from "@/components/home/HomeSections";
import { translator } from "@/i18n";
import type { Locale } from "@/lib/locales";
import { homeAlternates } from "@/lib/home-meta";
import { SITE_URL, blogJsonLd, professionalServiceJsonLd } from "@/lib/seo";

/** The homepage, in English (/) or a translated locale (/de/ and so on). */
export default function HomePage({ locale = "en" }: { locale?: Locale }) {
  const tr = translator(locale);
  // Person + WebSite are emitted sitewide from the root layouts; the homepage adds
  // ProfessionalService (it doubles as the service hub) and Blog.
  const serviceLd = professionalServiceJsonLd({
    url: SITE_URL,
    name: "Noel D'Costa: enterprise applications, data and AI",
    description: tr(
      "I help leadership teams choose the right SAP, Oracle and Microsoft platforms, deliver programmes, fix reporting and put AI to work where it solves a real problem.",
    ),
    serviceType: "Enterprise applications (SAP, Oracle, Microsoft, ServiceNow), data and analytics, enterprise AI",
  });
  const blogLd = blogJsonLd();
  const languages = homeAlternates();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd) }} />
      <Nav locale={locale} languages={Object.keys(languages).length > 2 ? languages : undefined} />
      <main id="main-content" className="nd-main nd-tones">
        {/* Order for a CEO or CFO (19 Dec 2026): proof, then who does the work,
            then what I work on and what referees say; material for consultants last.
            No AI Academy chapter on the homepage (Noel, 19 Dec 2026). The video
            list moved off the homepage; the channel stays linked in the header and footer. */}
        <HomeHero locale={locale} />
        <FeaturedInterview locale={locale} />
        <ClientWork locale={locale} />
        <WorkingWithMe locale={locale} />
        <Recommendations locale={locale} />
        <Expertise locale={locale} />
        <ArticlesAndTools locale={locale} />
        <SignupBand locale={locale} />
        <Ecosystem locale={locale} />
        <CloseBand locale={locale} />
      </main>
      <Footer locale={locale} signup={false} />
    </>
  );
}
