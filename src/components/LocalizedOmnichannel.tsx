import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { OmnichannelLanguages } from "@/components/OmnichannelLanguages";
import { omnichannelCopy } from "@/content/localized/omnichannel";
import { site } from "@/data/site";
import { omnichannelArticleAlternates, omnichannelPath, omnichannelServiceAlternates, siteLocales, type PublicLocale } from "@/i18n/locales";

export function omnichannelMetadata(locale: PublicLocale, article = false): Metadata {
  const content = omnichannelCopy[locale][article ? "article" : "service"];
  const url = `${site.url}${omnichannelPath(locale, article)}`;
  return {
    title: { absolute: `${content.title} | Navines` },
    description: content.description,
    alternates: { canonical: url, languages: article ? omnichannelArticleAlternates : omnichannelServiceAlternates },
    openGraph: { title: content.title, description: content.description, url, type: article ? "article" : "website", siteName: "Navines", locale: siteLocales[locale].ogLocale },
    twitter: { card: "summary_large_image", title: content.title, description: content.description },
    robots: { index: true, follow: true },
  };
}

export function LocalizedOmnichannel({ locale, article = false }: { locale: PublicLocale; article?: boolean }) {
  const copy = omnichannelCopy[locale];
  const content = copy[article ? "article" : "service"];
  const url = `${site.url}${omnichannelPath(locale, article)}`;
  const whatsapp = `${site.whatsappHref}?text=${encodeURIComponent(copy.message)}`;
  const email = `${site.emailHref}?subject=${encodeURIComponent(copy.service.title)}`;
  const organization = { "@id": `${site.url}/#organization`, name: "Navines Israel Ltd" };
  const pageSchema = article ? {
    "@type": "Article", headline: content.title, description: content.description, url,
    datePublished: "2026-12-04", dateModified: "2026-12-04", inLanguage: siteLocales[locale].lang,
    author: { "@type": "Organization", ...organization }, publisher: { "@type": "Organization", ...organization },
    mainEntityOfPage: url, image: `${site.url}/og-navines-israel.jpg`,
  } : {
    "@type": "Service", name: content.title, description: content.description, url,
    provider: organization,
  };
  return (
    <>
      <JsonLd data={[
        { "@context": "https://schema.org", ...pageSchema },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Navines", item: `${site.url}/${locale}` },
          { "@type": "ListItem", position: 2, name: content.title, item: url },
        ] },
        ...(!article ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: copy.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }] : []),
      ]} />
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <h1 className="max-w-4xl break-words text-3xl font-semibold leading-tight [overflow-wrap:anywhere] md:text-5xl">{content.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>{content.intro}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn-primary" href={whatsapp} target="_blank" rel="noopener noreferrer">{copy.cta}</a>
          <Link className="btn-secondary" href={omnichannelPath(locale, !article)}>{article ? copy.serviceLink : copy.guide}</Link>
        </div>
      </section>
      <OmnichannelLanguages locale={locale} article={article} label={copy.languages} />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {content.sections.map((section) => (
          <section className="border-t py-8 md:py-10" style={{ borderColor: "var(--border)" }} key={section.title}>
            <h2 className="max-w-4xl break-words text-2xl font-semibold leading-snug [overflow-wrap:anywhere]">{section.title}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>{section.text}</p>
          </section>
        ))}
        <section className="border-y py-10" style={{ borderColor: "var(--border)" }}>
          <h2 className="text-2xl font-semibold">{copy.caseTitle}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>{copy.caseText}</p>
          <a className="editorial-link mt-5 inline-block" href="https://www.bumpersisrael.com" target="_blank" rel="noopener noreferrer">{copy.caseLink}</a>
        </section>
        {!article && <section className="py-10">
          <h2 className="text-2xl font-semibold">{copy.faqTitle}</h2>
          {copy.faqs.map((faq) => <details className="max-w-3xl border-b py-5" style={{ borderColor: "var(--border)" }} key={faq.question}>
            <summary className="cursor-pointer text-lg font-semibold">{faq.question}</summary>
            <p className="mt-3 leading-8" style={{ color: "var(--text-muted)" }}>{faq.answer}</p>
          </details>)}
        </section>}
        <section className="py-12">
          <h2 className="text-2xl font-semibold">{copy.cta}</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>{copy.ctaText}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={whatsapp} target="_blank" rel="noopener noreferrer">{copy.cta}</a>
            <a className="btn-secondary" href={email}>{copy.email}</a>
            <Link className="editorial-link self-center" href={omnichannelPath(locale, !article)}>{article ? copy.serviceLink : copy.guide}</Link>
          </div>
        </section>
      </div>
    </>
  );
}
