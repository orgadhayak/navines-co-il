import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { BrandInline } from "@/components/BrandInline";
import { LanguageStrip } from "@/components/LanguageStrip";
import { siteLocales } from "@/i18n/locales";
import { site } from "@/data/site";
import { getLocalizedToolsCopy, type LocalToolId } from "@/content/localized/tools";
import { localizedAffiliateProgramContent } from "@/content/localized/affiliate-program";
import { localizedFinancialReviewContent } from "@/content/localized/payment-discrepancy-review";
import { localizedMusicContent } from "@/content/localized/music-distribution";
import { localizedRobloxContent } from "@/content/localized/roblox-brand-experiences";
import { omnichannelCopy } from "@/content/localized/omnichannel";
import { omnichannelPath } from "@/i18n/locales";
import { localizedAffiliateArticlePaths, localizedAffiliateServicePaths, localizedFinancialReviewArticlePaths, localizedFinancialReviewServicePaths, localizedMusicArticlePaths, localizedMusicServicePaths, localizedRobloxArticlePaths, localizedRobloxServicePaths, localizedSafetyToolsArticlePaths } from "@/i18n/locales";
import type { LocalizedLandingContent } from "@/content/localized/types";

function whatsappHref(text: string) {
  return `${site.whatsappHref}?text=${encodeURIComponent(text)}`;
}

function emailHref(subject: string) {
  return `mailto:hello@navines.com?subject=${encodeURIComponent(subject)}`;
}

const featuredToolIds: LocalToolId[] = ["qr", "email-header", "bec-request", "redirect-chain", "qr-campaign", "official-links"];

export function LocalizedLanding({ content }: { content: LocalizedLandingContent }) {
  const locale = siteLocales[content.locale];
  const toolsCopy = getLocalizedToolsCopy(content.locale);
  const affiliateProgram = localizedAffiliateProgramContent[content.locale];
  const financialReview = localizedFinancialReviewContent[content.locale];
  const musicDistribution = localizedMusicContent[content.locale];
  const robloxExperience = localizedRobloxContent[content.locale];
  const omnichannel = omnichannelCopy[content.locale];
  const pageUrl = `${site.url}/${content.locale}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Navines",
    url: pageUrl,
    email: "hello@navines.com",
    telephone: "+972-54-818-0200",
    areaServed: "Worldwide",
    inLanguage: locale.lang,
    description: content.metaDescription,
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Navines", item: pageUrl },
    ],
  };

  return (
    <>
      <JsonLd data={[serviceSchema, breadcrumbSchema]} />
      <div lang={locale.lang} dir={locale.dir}>
        <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 md:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:py-16">
          <div>
            <p className="mb-4 text-sm font-semibold text-glowred">{content.hero.eyebrow}</p>
            <h1 className="max-w-4xl text-3xl font-semibold leading-tight text-white md:text-5xl">{content.hero.title}</h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-300 md:text-lg md:leading-8">{content.hero.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn-primary" href={whatsappHref(content.contact.whatsappText)} rel="noopener noreferrer" target="_blank" aria-label={content.contact.whatsappLabel}>
                {content.hero.primaryCta}
              </a>
              <a className="btn-secondary" href="#services">{content.hero.secondaryCta}</a>
            </div>
          </div>
          <aside className="hidden rounded-lg border p-6 md:block" style={{ borderColor: "var(--border)", background: "var(--surface-soft)" }}>
            <p className="text-base leading-7" style={{ color: "var(--text-muted)" }}>{content.trust}</p>
            <div className="mt-6 grid gap-3">
              {content.services.items.slice(0, 4).map((item) => (
                <a className="border-b pb-3 text-base font-medium transition hover:text-sky-700" href="#services" key={item.title} style={{ borderColor: "var(--border)", color: "var(--text)" }}>
                  {item.title}
                </a>
              ))}
            </div>
          </aside>
        </section>

        <LocalizedSection id="omnichannel" title={omnichannel.service.title}>
          <p className="max-w-3xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>{omnichannel.service.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn-primary" href={omnichannelPath(content.locale)}>{omnichannel.serviceLink}</Link>
            <Link className="btn-secondary" href={omnichannelPath(content.locale, true)}>{omnichannel.guide}</Link>
            <a className="editorial-link self-center" href={whatsappHref(omnichannel.message)} target="_blank" rel="noopener noreferrer">{omnichannel.cta}</a>
          </div>
        </LocalizedSection>

        {toolsCopy ? (
          <LocalizedSection id="tools" eyebrow={toolsCopy.eyebrow} title={toolsCopy.previewTitle}>
            <p className="max-w-3xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>{toolsCopy.previewText}</p>
            <div className="home-tools-list mt-8">
              {featuredToolIds.map((id, index) => {
                const tool = toolsCopy.tools[id];
                return (
                <Link href={`/${content.locale}/tools#${id}`} key={id}>
                  <span className="editorial-index">0{index + 1}</span>
                  <span><strong>{tool.title}</strong><small>{tool.summary}</small></span>
                  <span className="editorial-link">{content.hero.secondaryCta}</span>
                </Link>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap gap-5"><Link className="editorial-link inline-flex" href={`/${content.locale}/tools`}>{toolsCopy.pageTitle}</Link><Link className="editorial-link inline-flex" href={localizedSafetyToolsArticlePaths[content.locale]}>{toolsCopy.previewTitle}</Link></div>
          </LocalizedSection>
        ) : null}

        <LocalizedSection id="services" eyebrow="Navines" title={content.services.title}>
          <p className="max-w-3xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>{content.services.intro}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {content.services.items.map((item) => (
              <div className="border-t pt-5" key={item.title} style={{ borderColor: "var(--border)" }}>
                <h2 className="text-2xl font-semibold"><BrandInline text={item.title} /></h2>
                <p className="mt-3 text-base leading-7" style={{ color: "var(--text-muted)" }}><BrandInline text={item.text} /></p>
              </div>
            ))}
          </div>
        </LocalizedSection>

        <LocalizedSection id="music-distribution" title={musicDistribution.service.previewTitle}>
          <div className="border-y py-7 md:flex md:items-end md:justify-between md:gap-8" style={{ borderColor: "var(--border)" }}>
            <div className="max-w-3xl">
              <p className="text-lg leading-8" style={{ color: "var(--text-muted)" }}>{musicDistribution.service.previewText}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 md:mt-0">
              <Link className="btn-primary" href={localizedMusicServicePaths[content.locale]}>{musicDistribution.service.ctaLabel}</Link>
              <Link className="btn-secondary" href={localizedMusicArticlePaths[content.locale]}>{musicDistribution.service.articleLabel}</Link>
              <a className="editorial-link inline-flex items-center" href="https://open.spotify.com/artist/6dAsJpPkTJK8ONY4HN1Vs7" rel="noopener noreferrer" target="_blank">Spotify</a>
            </div>
          </div>
        </LocalizedSection>

        <LocalizedSection id="roblox-brand-experiences" title={robloxExperience.service.previewTitle}>
          <div className="border-y py-7 md:flex md:items-end md:justify-between md:gap-8" style={{ borderColor: "var(--border)" }}>
            <div className="max-w-3xl">
              <p className="text-lg leading-8" style={{ color: "var(--text-muted)" }}>{robloxExperience.service.previewText}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 md:mt-0">
              <Link className="btn-primary" href={localizedRobloxServicePaths[content.locale]}>{robloxExperience.service.ctaLabel}</Link>
              <Link className="btn-secondary" href={localizedRobloxArticlePaths[content.locale]}>{robloxExperience.service.articleLabel}</Link>
              <a className="editorial-link inline-flex items-center" href="https://www.roblox.com/games/8820246222/NAVINES-WORLD" rel="noopener noreferrer" target="_blank">NAVINES WORLD</a>
            </div>
          </div>
        </LocalizedSection>

        <LocalizedSection id="affiliate-program" title={affiliateProgram.service.previewTitle}>
          <div className="border-y py-7 md:flex md:items-end md:justify-between md:gap-8" style={{ borderColor: "var(--border)" }}>
            <div className="max-w-3xl">
              <p className="text-lg leading-8" style={{ color: "var(--text-muted)" }}>{affiliateProgram.service.previewText}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 md:mt-0">
              <Link className="btn-primary" href={localizedAffiliateServicePaths[content.locale]}>{affiliateProgram.service.ctaLabel}</Link>
              <Link className="btn-secondary" href={localizedAffiliateArticlePaths[content.locale]}>{affiliateProgram.service.articleLabel}</Link>
            </div>
          </div>
        </LocalizedSection>

        <LocalizedSection id="payment-discrepancy-review" title={financialReview.service.previewTitle}>
          <div className="border-y py-7 md:flex md:items-end md:justify-between md:gap-8" style={{ borderColor: "var(--border)" }}>
            <div className="max-w-3xl">
              <p className="text-lg leading-8" style={{ color: "var(--text-muted)" }}>{financialReview.service.previewText}</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 md:mt-0">
              <Link className="btn-primary" href={localizedFinancialReviewServicePaths[content.locale]}>{financialReview.service.ctaLabel}</Link>
              <Link className="btn-secondary" href={localizedFinancialReviewArticlePaths[content.locale]}>{financialReview.service.articleLabel}</Link>
            </div>
          </div>
        </LocalizedSection>

        <LocalizedSection id="solutions" title={content.solutions.title}>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {content.solutions.items.map((item) => (
              <div className="command-glass p-5" key={item.title}>
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="mt-3 text-base leading-7" style={{ color: "var(--text-muted)" }}>{item.text}</p>
              </div>
            ))}
          </div>
        </LocalizedSection>

        <LocalizedSection id="process" title={content.process.title}>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {content.process.steps.map((step, index) => (
              <li className="min-w-0 border-t pt-5" key={step.title} style={{ borderColor: "var(--border)" }}>
                <span className="text-sm font-semibold text-glowred">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-2 break-words text-xl font-semibold">{step.title}</h2>
                <p className="mt-3 break-words text-base leading-7" style={{ color: "var(--text-muted)" }}>{step.text}</p>
              </li>
            ))}
          </ol>
        </LocalizedSection>

        <LocalizedSection id="why" title={content.why.title}>
          <div className="max-w-4xl space-y-4 text-lg leading-8" style={{ color: "var(--text-muted)" }}>
            {content.why.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </LocalizedSection>

        <LocalizedSection id="insights" title={content.insight.title}>
          <Link className="command-glass block max-w-3xl p-6" href={content.insight.href}>
            <h2 className="text-2xl font-semibold">{content.insight.title}</h2>
            <p className="mt-3 text-base leading-7" style={{ color: "var(--text-muted)" }}>{content.insight.text}</p>
            <span className="mt-5 inline-flex text-sm font-semibold text-glowred">{content.insight.cta}</span>
          </Link>
        </LocalizedSection>

        <LocalizedSection id="contact" title={content.contact.title}>
          <div className="rounded-lg border p-6 md:flex md:items-center md:justify-between md:gap-8" style={{ borderColor: "var(--border)", background: "var(--surface-soft)" }}>
            <div>
              <p className="max-w-2xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>{content.contact.text}</p>
              <p className="mt-3 text-sm" style={{ color: "var(--text-soft)" }}>hello@navines.com · +972-54-818-0200</p>
            </div>
            <div className="mt-5 flex flex-wrap gap-3 md:mt-0">
              <a className="btn-primary" href={whatsappHref(content.contact.whatsappText)} rel="noopener noreferrer" target="_blank">{content.contact.whatsappLabel}</a>
              <a className="btn-secondary" href={emailHref(content.contact.emailSubject)}>{content.contact.emailLabel}</a>
            </div>
          </div>
        </LocalizedSection>
        <LanguageStrip compact current={content.locale} title="Navines" />
      </div>
    </>
  );
}

function LocalizedSection({ id, eyebrow, title, children }: { id: string; eyebrow?: string; title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16" id={id}>
      <div className="mb-7 max-w-3xl">
        {eyebrow ? <p className="mb-3 text-sm font-semibold text-glowred">{eyebrow}</p> : null}
        <h2 className="text-3xl font-semibold leading-tight text-white md:text-5xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
