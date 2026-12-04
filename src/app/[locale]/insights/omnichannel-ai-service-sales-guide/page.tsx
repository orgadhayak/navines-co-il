import { notFound } from "next/navigation";
import { LocalizedOmnichannel, omnichannelMetadata } from "@/components/LocalizedOmnichannel";
import { publicLocales, type PublicLocale } from "@/i18n/locales";

export const revalidate = 3600;
export function generateStaticParams() { return publicLocales.map((locale) => ({ locale })); }
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!publicLocales.includes(locale as PublicLocale)) return {};
  return omnichannelMetadata(locale as PublicLocale, true);
}
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!publicLocales.includes(locale as PublicLocale)) notFound();
  return <LocalizedOmnichannel locale={locale as PublicLocale} article />;
}
