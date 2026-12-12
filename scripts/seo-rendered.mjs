import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { parse } = require("next/dist/compiled/node-html-parser");
const base = (process.env.SEO_TEST_BASE_URL || process.argv[2] || "").replace(/\/$/, "");
assert.ok(base, "Provide SEO_TEST_BASE_URL or a running site's URL");
const origin = "https://www.navines.co.il";
const clean = (text = "") => text.replace(/\s+/g, " ").trim();
const pathname = (url) => new URL(url, origin).pathname.replace(/\/$/, "") || "/";
const failures = [];
const warnings = [];
const check = (condition, message) => { if (!condition) failures.push(message); };
const removedExtension = /navines[\s-]+tools[\s-]+hub|ickjjfnfhmednmejidkphbcjdmlgjdpd|מרכז כלי נביא נס/iu;
const jerusalemDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jerusalem", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

async function get(path, options) {
  return fetch(`${base}${path}`, { signal: AbortSignal.timeout(30000), ...options });
}

const sitemapResponse = await get("/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
const xml = parse(await sitemapResponse.text());
const entries = xml.querySelectorAll("url");
const urls = entries.map((entry) => entry.querySelector("loc").textContent);
assert.equal(new Set(urls).size, urls.length, "Duplicate sitemap URLs");
for (const entry of entries) {
  const modified = entry.querySelector("lastmod")?.textContent;
  check(!modified || (!Number.isNaN(Date.parse(modified)) && modified.slice(0, 10) <= jerusalemDate), `Future or invalid sitemap lastmod: ${modified}`);
}
for (const path of ["/", "/products", "/plugins", "/products/talktodata-accounting"]) {
  const entry = entries.find((item) => pathname(item.querySelector("loc").textContent) === path);
  const modified = entry?.querySelector("lastmod")?.textContent;
  check(modified && Date.parse(modified) >= Date.parse("2026-11-13"), `${path}: sitemap lastmod predates the invoice content release`);
}

const pages = new Map();
let cursor = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (cursor < urls.length) {
    const url = urls[cursor++];
    const path = pathname(url);
    try {
      check(new URL(url).origin === origin, `Wrong sitemap origin: ${url}`);
      const response = await get(path);
      check(response.status === 200, `${path}: HTTP ${response.status}`);
      const rawHtml = await response.text();
      check(!removedExtension.test(rawHtml), `${path}: removed extension reference remains`);
      const html = parse(rawHtml);
      const schemas = html.querySelectorAll('script[type="application/ld+json"]').flatMap((script) => {
        try { return JSON.parse(script.textContent); }
        catch { failures.push(`${path}: invalid JSON-LD`); return []; }
      });
      const row = {
        html, schemas, status: response.status,
        robotsHeader: response.headers.get("x-robots-tag") || "",
        title: clean(html.querySelector("title")?.textContent),
        description: html.querySelector('meta[name="description"]')?.getAttribute("content"),
        canonical: html.querySelector('link[rel="canonical"]')?.getAttribute("href"),
        alternates: html.querySelectorAll("link[hreflang]").map((node) => ({
          lang: node.getAttribute("hreflang"), href: node.getAttribute("href"),
        })),
      };
      pages.set(path, row);
      check(row.title && row.description, `${path}: missing title/description`);
      check(html.querySelectorAll("h1").length === 1, `${path}: expected one H1`);
      check(row.canonical && new URL(row.canonical).href === `${origin}${path}`, `${path}: non-self canonical ${row.canonical}`);
      check(html.querySelector('meta[property="og:url"]')?.getAttribute("content") === row.canonical, `${path}: OG URL mismatch`);
      const robots = `${response.headers.get("x-robots-tag") || ""} ${html.querySelector('meta[name="robots"]')?.getAttribute("content") || ""}`;
      check(!/noindex|nofollow/i.test(robots), `${path}: indexing blocked`);
      const types = schemas.map((schema) => schema["@type"]);
      const article = path.includes("/blog/") || path.includes("/insights/");
      check(types.includes("Article") === article, `${path}: Article schema placement`);
      for (const schema of schemas) {
        if (schema["@type"] === "FAQPage") {
          const text = clean(html.querySelector("main")?.textContent);
          for (const question of schema.mainEntity) {
            check(text.includes(clean(question.name)), `${path}: FAQ question absent from content`);
            check(text.includes(clean(question.acceptedAnswer.text)), `${path}: FAQ answer absent from content`);
          }
        }
        if (schema["@type"] === "Article") {
          const articleUrl = schema.url || (typeof schema.mainEntityOfPage === "string" ? schema.mainEntityOfPage : schema.mainEntityOfPage?.["@id"]);
          check(articleUrl === row.canonical, `${path}: Article URL`);
          check(clean(schema.headline) === clean(html.querySelector("h1")?.textContent), `${path}: Article headline differs from H1`);
          check(Date.parse(schema.dateModified) >= Date.parse(schema.datePublished), `${path}: article dates`);
        }
        if (schema["@type"] === "BreadcrumbList") {
          schema.itemListElement.forEach((item, index) => {
            check(item.position === index + 1 && item.name && item.item?.startsWith(origin), `${path}: invalid breadcrumb`);
          });
        }
      }
      const locale = path.split("/")[1];
      const expectedLang = { de: "de-DE", jp: "ja-JP", ar: "ar", hi: "hi-IN", fr: "fr-FR", zh: "zh-CN" }[locale] || "he-IL";
      const expectedDir = ["he-IL", "ar"].includes(expectedLang) ? "rtl" : "ltr";
      if (html.querySelector("html")?.getAttribute("lang") !== expectedLang || html.querySelector("html")?.getAttribute("dir") !== expectedDir) {
        warnings.push(`${path}: server HTML language/direction differs from locale (client correction is not an SSR fix)`);
      }
    } catch (error) { failures.push(`${path}: ${error.message}`); }
  }
}));

for (const field of ["title", "description"]) {
  const seen = new Map();
  for (const [path, page] of pages) {
    if (seen.has(page[field])) failures.push(`Duplicate ${field}: ${seen.get(page[field])}, ${path}`);
    seen.set(page[field], path);
  }
}

const incoming = new Set();
const extraPaths = new Set();
for (const [path, page] of pages) {
  for (const anchor of page.html.querySelectorAll("a[href]")) {
    const href = anchor.getAttribute("href");
    const url = new URL(href, `${origin}${path}`);
    if (url.origin !== origin) continue;
    const target = pathname(url);
    if (target !== path) incoming.add(target);
    if (!pages.has(target)) extraPaths.add(target);
    if (url.hash && pages.has(target)) {
      const id = decodeURIComponent(url.hash.slice(1));
      // Text fragments are browser instructions, not element IDs.
      const targetHtml = pages.get(target).html;
      const hasAnchor = targetHtml.querySelectorAll("[id]").some((node) => node.id === id);
      // Tools deliberately use hashes to select a client tab, not to scroll to an ID.
      const hasToolTab = /\/(?:tools)$/.test(target) && targetHtml.querySelectorAll('[role="tab"]').some((node) => node.id === `tool-tab-${id}` || node.id === `localized-tool-tab-${id}`);
      if (!id.startsWith(":~:text=")) check(hasAnchor || hasToolTab, `${path}: missing anchor ${href}`);
    }
  }
  for (const alternate of page.alternates) {
    const target = pages.get(pathname(alternate.href));
    check(alternate.href.startsWith(origin) && target, `${path}: broken hreflang ${alternate.href}`);
    check(target?.alternates.some((item) => new URL(item.href).href === new URL(page.canonical).href), `${path}: nonreciprocal hreflang ${alternate.href}`);
  }
}
for (const path of extraPaths) {
  const response = await get(path);
  check(response.status === 200, `Internal link ${path}: HTTP ${response.status}`);
}
for (const path of pages.keys()) check(path === "/" || incoming.has(path), `Orphan sitemap page: ${path}`);

const contextualEdges = {
  "/services/web-development": ["/blog/web-systems-service-guide", "/blog/internal-business-system"],
  "/blog/web-systems-service-guide": ["/services/web-development", "/blog/internal-business-system"],
  "/blog/internal-business-system": ["/services/web-development", "/blog/web-systems-service-guide"],
  "/blog/technical-seo-hebrew": ["/services/seo-digital-marketing", "/blog/ecommerce-service-guide", "/services/autonomous-seo-agent-search-console-chatgpt"],
  "/blog/shopify-israel": ["/services/shopify", "/blog/ecommerce-service-guide", "/blog/api-save-hours"],
  "/blog/api-save-hours": ["/services/api-integrations", "/services/mobile-app-development", "/blog/business-automation-start"],
  "/services/ecommerce": ["/blog/ecommerce-service-guide", "/blog/shopify-israel", "/blog/ecommerce-seo-checklist"],
  "/blog/ecommerce-seo-checklist": ["/services/ecommerce", "/services/seo-digital-marketing", "/blog/technical-seo-hebrew"],
  "/blog/marketing-seo-service-guide": ["/blog/ecommerce-seo-checklist"],
  "/services/ai-search-visibility-geo": ["/blog/ecommerce-seo-checklist", "/services/seo-digital-marketing"],
  "/services/browser-extension-development": ["/services/custom-ai-plugins-mcp-workspaces"],
  "/blog/how-to-build-browser-extension-for-business": ["/services/browser-extension-development", "/services/custom-ai-plugins-mcp-workspaces"],
  "/": ["/services/custom-ai-plugins-mcp-workspaces", "/blog/talktodata-analytics-chatgpt-plugin", "/services/haredi-marketing", "/services/seo-digital-marketing"],
  "/services": ["/services/haredi-marketing", "/services/seo-digital-marketing"],
  "/services/haredi-marketing": ["/services/seo-digital-marketing", "/services/web-development"],
  "/services/seo-digital-marketing": ["/services/haredi-marketing", "/blog/technical-seo-hebrew", "/blog/ecommerce-seo-checklist"],
  "/services/api-integrations": ["/services/custom-ai-plugins-mcp-workspaces"],
  "/services/chatgpt-ai-agents-business": ["/services/custom-ai-plugins-mcp-workspaces"],
  "/services/custom-ai-plugins-mcp-workspaces": ["/services/api-integrations", "/services/chatgpt-ai-agents-business", "/blog/connect-any-software-chatgpt-custom-connector", "/blog/talktodata-analytics-chatgpt-plugin"],
  "/blog/mobile-app-service-guide": ["/services/mobile-app-development", "/services/api-integrations"],
  "/services/mobile-app-development": ["/blog/mobile-app-service-guide", "/services/api-integrations", "/services/web-development"],
  "/blog/ai-invoice-scanning-and-filtering": ["/solutions/accountants", "/services/ai-automation"],
  "/solutions/accountants": ["/blog/ai-invoice-scanning-and-filtering", "/blog/accountants-ai-data-automation", "/services/ai-automation"],
  "/blog/accountants-ai-data-automation": ["/solutions/accountants", "/blog/ai-invoice-scanning-and-filtering"],
  "/blog/business-automation-start": ["/services/ai-automation", "/services/business-systems-chatgpt-integration", "/services/custom-ai-plugins-mcp-workspaces"],
  "/services/ai-automation": ["/blog/business-automation-start", "/blog/ai-invoice-scanning-and-filtering"],
  "/services/chatgpt-business-data": ["/services/business-systems-chatgpt-integration", "/blog/talktodata-analytics-chatgpt-plugin"],
  "/blog/talk-to-business-data-chatgpt": ["/services/business-systems-chatgpt-integration", "/services/chatgpt-business-data"],
  "/blog/talktodata-analytics-chatgpt-plugin": ["/services/chatgpt-business-data", "/services/custom-ai-plugins-mcp-workspaces", "/blog/connect-any-software-chatgpt-custom-connector"],
};
const calculator = pages.get("/blog/business-automation-start")?.html.querySelector("#automation-calculator");
const briefs = pages.get("/blog/web-systems-service-guide")?.html.querySelectorAll("#portal-briefs a[download]") || [];
check(briefs.length === 3 && new Set(briefs.map(a => a.getAttribute("download"))).size === 3, "Three distinct portal briefs must be available in the HTML");
for (const brief of briefs) {
  const href = brief.getAttribute("href") || "";
  check(href.startsWith("data:text/csv;charset=utf-8,") && decodeURIComponent(href.slice(href.indexOf(",") + 1)).startsWith("\uFEFF"), "Portal briefs must be Hebrew-compatible CSV downloads");
}
const recovery = pages.get("/services/account-hack-recovery")?.html;
check(recovery?.querySelector('main a[href^="mailto:"]') && recovery.querySelector('main a[href^="https://wa.me/"]'), "Missing safe alternative contact channel for recovery");
check(pages.get("/blog/what-to-do-when-account-is-hacked")?.html.querySelector('main a[href="https://www.instagram.com/hacked/"]'), "Missing direct Instagram recovery route");
check(calculator?.querySelectorAll("label input").length === 4, "Automation calculator needs four labeled inputs in HTML");
check(calculator?.querySelector('a[href^="https://wa.me/"]'), "Missing automation consultation link");
for (const path of ["/services/ai-automation", "/blog/accountants-ai-data-automation", "/solutions/accountants"]) {
  contextualEdges[path].push("/blog/business-automation-start#automation-calculator");
}
for (const [path, targets] of Object.entries(contextualEdges)) {
  const links = pages.get(path)?.html.querySelectorAll("main a[href]") || [];
  for (const target of targets) check(links.some((link) => link.getAttribute("href") === target && clean(link.textContent)), `${path}: missing contextual link to ${target}`);
}

for (const path of Object.keys(contextualEdges).filter((path) => path.startsWith("/services/"))) {
  check(pages.get(path)?.schemas.some((schema) => schema["@type"] === "Service"), `${path}: Service schema missing`);
}
for (const slug of ["haredi-marketing", "seo-digital-marketing", "ecommerce"]) {
  const path = `/services/${slug}`;
  const page = pages.get(path);
  for (const type of ["FAQPage", "BreadcrumbList"]) check(page?.schemas.some((schema) => schema["@type"] === type), `${path}: missing ${type}`);
  for (const selector of ["main", ".cta-band"]) {
    const links = page?.html.querySelectorAll(`${selector} a[href]`) || [];
    check(links.some((link) => {
      const url = new URL(link.getAttribute("href"), origin);
      return url.origin === "https://wa.me" && url.pathname === "/972548180200" && Boolean(url.searchParams.get("text")) && Boolean(clean(link.textContent));
    }), `${path}: ${selector} contextual WhatsApp CTA missing`);
    check(links.some((link) => {
      const url = new URL(link.getAttribute("href"), origin);
      return url.protocol === "mailto:" && url.pathname === "hello@navines.com" && Boolean(url.searchParams.get("subject")) && Boolean(clean(link.textContent));
    }), `${path}: ${selector} contextual email CTA missing`);
  }
}
check(pages.get("/")?.html.querySelector('head meta[name="yandex-verification"]')?.getAttribute("content") === "1650634498dc3e97", "Yandex verification missing from server HTML");
for (const [slug, service] of [["technical-seo-hebrew", "seo-digital-marketing"], ["shopify-israel", "shopify"], ["api-save-hours", "api-integrations"]]) {
  const page = pages.get(`/blog/${slug}`);
  check(page?.schemas.some((schema) => schema["@type"] === "FAQPage"), `${slug}: FAQ schema missing`);
  check(page?.html.querySelector(`.cta-band a[href="/services/${service}"]`), `${slug}: relevant service CTA missing`);
  check(page?.html.querySelectorAll("article h2").length >= 6, `${slug}: dedicated article sections missing`);
  check(page?.title.length <= 70, `${slug}: unnecessarily long title`);
  check(page?.description.length >= 120, `${slug}: insufficient description context`);
}
const robots = await (await get("/robots.txt")).text();
for (const [path, page] of pages) {
  if (/^\/(de|jp|ar|hi|fr|zh)\/(insights|services)\/(music-distribution-for-artists|music-distribution-artist-digital-presence|roblox-brand-experiences)$/.test(path)) {
    check(page.title.endsWith(" | Navines") && !/[\u0590-\u05ff]/.test(page.title), `${path}: unrelated Hebrew title suffix`);
  }
}
for (const path of ["/services/account-hack-recovery", "/services/amazon-seller-seo-website", "/solutions/amazon-sellers", "/products/amazoniq", "/blog/email-to-chatgpt-talktodata", "/fr/tools", "/fr/insights/automatisation-ia-developpement-logiciel"]) {
  check(pages.get(path)?.title.length <= 70, `${path}: verbose search title returned`);
}
for (const path of ["/accessibility", "/privacy", "/terms", "/games", "/blog/internal-business-system", "/blog/website-trust", "/blog/wordpress-security", "/blog/slow-website-cost", "/blog/business-website-2026", "/blog/amazon-ebay-mistakes", "/services/account-hack-recovery"]) {
  const description = pages.get(path)?.description || "";
  check(description.length >= 100 && description.length <= 180, `${path}: reviewed description context missing`);
}
for (const path of ["/llms.txt", "/llms-full.txt"]) {
  const response = await get(path);
  check(response.status === 200, `${path}: HTTP ${response.status}`);
  check(!removedExtension.test(await response.text()), `${path}: removed extension reference remains`);
}
check(robots.includes(`${origin}/sitemap.xml`), "robots sitemap discovery");
check(!/^Disallow:\s*\/\s*$/m.test(robots), "robots blocks site");
for (const [path, target] of [["/blog-Blog", "/blog"], ["/products-Products", "/products"], ["/blog/navines-beacon", "/blog/Navines-beacon"], ["/services/ai-automation/", "/services/ai-automation"]]) {
  const response = await get(path, { redirect: "manual" });
  check([301, 308].includes(response.status) && pathname(response.headers.get("location")) === target, `${path}: permanent redirect missing`);
}
console.log(JSON.stringify({ pages: pages.size, internalResources: extraPaths.size, failures, warnings }, null, 2));
assert.equal(failures.length, 0, "Rendered SEO checks failed");
if (process.env.SEO_STRICT_LOCALES === "1") assert.equal(warnings.length, 0, "Server language checks failed");

// Reuse the verified crawl when generating an audit inventory, without a second crawl.
export { pages, origin };

if (process.env.SEO_TEST_INTENT_HANDOFFS === "1") {
  for (const path of ["/blog/ai-invoice-scanning-and-filtering", "/blog/business-automation-start"]) {
    assert.ok(pages.get(path)?.html.querySelector('.cta-band a[href="/services/ai-automation"]'), `${path}: specific service CTA missing`);
  }
  const invoice = pages.get("/blog/ai-invoice-scanning-and-filtering")?.html;
  assert.match(invoice?.querySelector("table caption")?.textContent || "", /נתונים מדומים/);
  assert.equal(invoice?.querySelectorAll('table thead th[scope="col"]').length, 3);
  assert.equal(invoice?.querySelectorAll('table tbody th[scope="row"]').length, 3);
  assert.match(invoice?.querySelector("main")?.textContent || "", /אינו מעיד שיש בו OCR/);
  console.log("Intent handoff and invoice example checks passed.");
}
