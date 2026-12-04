import Link from "next/link";
import { omnichannelPath, publicLocales, siteLocales, type LocaleSlug } from "@/i18n/locales";

export function OmnichannelLanguages({ locale, article = false, label = "שפות" }: { locale: LocaleSlug; article?: boolean; label?: string }) {
  return (
    <nav aria-label={label} className="mx-auto flex w-full max-w-7xl flex-wrap gap-x-5 gap-y-3 px-4 py-6 text-sm sm:px-6 lg:px-8">
      {(["he", ...publicLocales] as LocaleSlug[]).map((language) => (
        <Link key={language} href={omnichannelPath(language, article)} hrefLang={siteLocales[language].lang} lang={siteLocales[language].lang} dir={siteLocales[language].dir} aria-current={locale === language ? "page" : undefined} className="editorial-link py-2">
          {siteLocales[language].nativeName}
        </Link>
      ))}
    </nav>
  );
}
