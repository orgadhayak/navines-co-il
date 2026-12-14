import type { MetadataRoute } from "next";
import { solutionPages } from "@/data/solutions";
import { blogPosts, courseTracks, services, site } from "@/data/site";
import { omnichannelPath } from "@/i18n/locales";
import { localizedAffiliateArticlePaths, localizedAffiliateServicePaths, localizedArticlePaths, localizedFinancialReviewArticlePaths, localizedFinancialReviewServicePaths, localizedMusicArticlePaths, localizedMusicServicePaths, localizedRobloxArticlePaths, localizedRobloxServicePaths, localizedSafetyToolsArticlePaths, publicLocales } from "@/i18n/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["/products/talktodata-accounting","", "/about", "/services", "/courses", "/solutions", "/optimization-hub", "/products", "/plugins", "/products/amazoniq", "/products/navines-noise", "/tools", "/games", "/blog", "/contact", "/privacy", "/terms", "/accessibility"];
  const localizedLandingPages = publicLocales.map((locale) => `/${locale}`);
  const omnichannelPages = publicLocales.flatMap((locale) => [omnichannelPath(locale), omnichannelPath(locale, true)]);
  const localizedToolsPages = publicLocales.map((locale) => `/${locale}/tools`);
  const localizedArticlePages = publicLocales.map((locale) => localizedArticlePaths[locale]);
  const localizedSafetyToolsArticlePages = publicLocales.map((locale) => localizedSafetyToolsArticlePaths[locale]);
  const localizedAffiliateServicePages = publicLocales.map((locale) => localizedAffiliateServicePaths[locale]);
  const localizedAffiliateArticlePages = publicLocales.map((locale) => localizedAffiliateArticlePaths[locale]);
  const localizedFinancialReviewServicePages = publicLocales.map((locale) => localizedFinancialReviewServicePaths[locale]);
  const localizedFinancialReviewArticlePages = publicLocales.map((locale) => localizedFinancialReviewArticlePaths[locale]);
  const localizedMusicServicePages = publicLocales.map((locale) => localizedMusicServicePaths[locale]);
  const localizedMusicArticlePages = publicLocales.map((locale) => localizedMusicArticlePaths[locale]);
  const localizedRobloxServicePages = publicLocales.map((locale) => localizedRobloxServicePaths[locale]);
  const localizedRobloxArticlePages = publicLocales.map((locale) => localizedRobloxArticlePaths[locale]);
  const servicePages = services.map((service) => `/services/${service.slug}`);
  const serviceLastModified = new Map(services.filter((service) => service.updatedAt).map((service) => [`/services/${service.slug}`, new Date(service.updatedAt!)]));
  const staticLastModified = new Map(["", "/about", "/services"].map((path) => [path, new Date("2026-09-02")]));
  // Content release dates, not build dates, keep crawl signals tied to real updates.
  staticLastModified.set("", new Date("2026-11-13"));
  staticLastModified.set("/services", new Date("2026-10-28"));
  staticLastModified.set("/products", new Date("2026-11-13"));
  staticLastModified.set("/plugins", new Date("2026-11-13"));
  for (const path of ["", "/products", "/plugins", "/products/navines-noise"]) staticLastModified.set(path, new Date("2026-11-21"));
  staticLastModified.set("/products/talktodata-accounting", new Date("2026-11-20"));
  for (const path of ["", "/services"]) staticLastModified.set(path, new Date("2026-12-01"));
  for (const path of ["", "/contact", "/plugins"]) staticLastModified.set(path, new Date("2026-12-02"));
  for (const path of ["", "/services"]) staticLastModified.set(path, new Date("2026-12-03"));
  const coursePages = courseTracks.map((course) => `/courses/${course.slug}`);
  for (const path of ["", "/services", "/blog"]) staticLastModified.set(path, new Date("2026-12-04"));
  staticLastModified.set("", new Date("2026-12-05"));
  for (const path of ["", "/blog"]) staticLastModified.set(path, new Date("2026-12-10"));
  for (const path of ["", "/blog"]) staticLastModified.set(path, new Date("2026-12-11"));
  staticLastModified.set("", new Date("2026-12-12"));
  for (const path of localizedLandingPages) staticLastModified.set(path, new Date("2026-12-04"));
  for (const path of omnichannelPages) staticLastModified.set(path, new Date("2026-12-14"));
  const solutionPagePaths = solutionPages.map((solution) => `/solutions/${solution.slug}`);
  const solutionLastModified = new Map(solutionPages.filter((solution) => solution.updatedAt).map((solution) => [`/solutions/${solution.slug}`, new Date(solution.updatedAt!)]));
  const blogPages = blogPosts.map((post) => `/blog/${post.slug}`);
  const blogLastModified = new Map(blogPosts.map((post) => [`/blog/${post.slug}`, new Date(post.updatedAt || post.publishedAt)]));

  return [...staticPages, ...localizedLandingPages, ...omnichannelPages, ...localizedToolsPages, ...localizedArticlePages, ...localizedSafetyToolsArticlePages, ...localizedAffiliateServicePages, ...localizedAffiliateArticlePages, ...localizedFinancialReviewServicePages, ...localizedFinancialReviewArticlePages, ...localizedMusicServicePages, ...localizedMusicArticlePages, ...localizedRobloxServicePages, ...localizedRobloxArticlePages, ...servicePages, ...coursePages, ...solutionPagePaths, ...blogPages].map((path) => {
    const lastModified = blogLastModified.get(path) || serviceLastModified.get(path) || solutionLastModified.get(path) || staticLastModified.get(path);

    return {
      url: `${site.url}${path}`,
      ...(lastModified ? { lastModified } : {}),
    };
  });
}
