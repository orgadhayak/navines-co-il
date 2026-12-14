import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const read = (path) => readFile(join(root, path), "utf8");

async function listFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => (
    entry.isDirectory() ? listFiles(join(directory, entry.name)) : [join(directory, entry.name)]
  )));
  return nested.flat();
}

const [siteData, solutionData, blogPage, servicePage, servicesPage, solutionPage, homePage, aboutPage, noiseProductPage, seoSource, siteAssistant, nextConfig, sitemapSource, robotsSource, llmsSource] = await Promise.all([
  read("src/data/site.ts"),
  read("src/data/solutions.ts"),
  read("src/app/(he)/blog/[slug]/page.tsx"),
  read("src/app/(he)/services/[slug]/page.tsx"),
  read("src/app/(he)/services/page.tsx"),
  read("src/app/(he)/solutions/[slug]/page.tsx"),
  read("src/app/(he)/page.tsx"),
  read("src/app/(he)/about/page.tsx"),
  read("src/app/(he)/products/navines-noise/page.tsx"),
  read("src/lib/seo.ts"),
  read("src/app/api/site-assistant/route.ts"),
  read("next.config.ts"),
  read("src/app/sitemap.ts"),
  read("src/app/robots.ts"),
  read("src/lib/llms.ts"),
]);

function segment(source, slug) {
  const start = source.indexOf(`slug: "${slug}"`);
  assert.notEqual(start, -1, `Missing content record for ${slug}`);
  const next = source.indexOf("\n  {", start + 1);
  return source.slice(start, next === -1 ? source.length : next);
}

function includes(source, value, label) {
  assert.ok(source.includes(value), `${label}: expected ${value}`);
}

const mcpService = segment(siteData, "custom-ai-plugins-mcp-workspaces");
const invoiceArticleBody = blogPage.slice(blogPage.indexOf("function InvoiceScanningArticleBody()"), blogPage.indexOf("function EcommerceStoreArticleBody()"));
includes(invoiceArticleBody, 'href="/products/talktodata-accounting"', "Invoice guide links to the read-only accounting product");
const pluginPage = await read("src/app/(he)/plugins/page.tsx");
const pluginData = await read("src/data/talktodata.ts");
const accountingPromo = await read("src/components/AccountingPromo.tsx");
includes(accountingPromo, 'href="/blog/ai-invoice-scanning-and-filtering"', "Accounting product links to the document-scanning guide");
includes(accountingPromo, "הוא אינו כלי להעלאת PDF", "Accounting product must distinguish record reading from OCR");
const accountingPage = await read("src/app/(he)/products/talktodata-accounting/page.tsx");
includes(pluginData, "plugin_asdk_app_6ae633e920a881919099b780ea44fa25", "Public invoice plugin destination");
includes(pluginData, "  accountingPlugin,", "Invoice plugin in the shared catalog");
includes(accountingPromo, "href={accountingPlugin.href}", "Invoice plugin direct CTA");
includes(accountingPromo, "קריאה בלבד", "Invoice read-only scope");
includes(accountingPromo, "לא כל גרסה או יכולת נתמכת", "Provider compatibility qualification");
includes(accountingPromo, "אלה אינן הבטחות לחיבורים מוכנים", "Private connector qualification");
includes(accountingPromo, 'full ? "h1" : "h2"', "Accessible accounting heading level");
includes(accountingPage, 'path: "/products/talktodata-accounting"', "Preserved live accounting URL");
assert.equal((homePage.match(/<AccountingPromo \/>/g) || []).length, 1, "Single accounting homepage promotion");
assert.ok(homePage.indexOf("<AccountingPromo />") < homePage.indexOf('aria-labelledby="talktodata-analytics-launch-title"'), "Accounting promotion near the top of the homepage");
for (const content of [homePage, pluginPage, await read("src/app/(he)/products/page.tsx")]) {
  assert.ok(!/חמשת הפלאגינים|חמישה פלאגינים/.test(content), "No stale five-plugin count");
}
for (const [source, label] of [[pluginPage, "Dedicated data conversation page"], [homePage, "Homepage"], [await read("src/components/Header.tsx"), "Header"], [await read("src/components/Footer.tsx"), "Footer"], [sitemapSource, "Sitemap"]]) {
  includes(source, "/plugins", `${label} links to data conversation`);
}
includes(pluginPage, "לדבר עם הנתונים", "Hebrew page identity");
includes(pluginPage, "הרשאות", "Plugin availability context");
for (const id of ["plugin_asdk_app_6aba9bf4f37481919183ffb9cedfdf7b", "plugin_asdk_app_6ad4f6bc133c8191addce68babaf5923", "plugin_asdk_app_6ace4db7fe408191a105d520845152cb", "plugin_asdk_app_6ad3ae8580708191a5d99c9ca440a689", "plugin_asdk_app_6ade250261b881919135651c345c77ff"]) {
  includes(pluginData, id, "Verified TalkToData destination");
}
for (const name of ["תובנות האתר בגוגל אנליטיקס", "מנהל החנות בווקומרס", "תובנות קטלוג בגוגל מרצ׳נט סנטר", "תובנות מכירה באיביי", "מנהל הנראות בחיפוש בינג"]) {
  includes(pluginData, name, "Hebrew plugin name");
}
for (const slug of ["account-hack-recovery", "amazon-seller-seo-website", "email-to-chatgpt-talktodata", "freelancers-ai-automation-systems"]) {
  includes(segment(siteData, slug), "metaTitle:", `${slug} dedicated search title`);
}
includes(solutionPage, "title: solution.metaTitle || solution.title", "Search title does not replace the solution H1");
includes(await read("src/content/localized/tools.ts"), "metaTitle?: string", "Localized tools can keep their visible heading");
for (const section of ["insights/music-distribution-for-artists", "insights/roblox-brand-experiences", "services/music-distribution-artist-digital-presence", "services/roblox-brand-experiences"]) {
  includes(await read(`src/app/[locale]/${section}/page.tsx`), "| Navines` }", `${section} localized title branding`);
}
for (const [slug, body] of [["technical-seo-hebrew", "TechnicalSeoArticleBody"], ["shopify-israel", "ShopifyIsraelArticleBody"], ["api-save-hours", "ApiPlanningArticleBody"]]) {
  const content = segment(siteData, slug);
  const updatedAt = { "technical-seo-hebrew": "2026-12-04", "shopify-israel": "2026-12-11", "api-save-hours": "2026-11-10" }[slug];
  for (const field of ["metaTitle:", "metaDescription:", "relatedSlugs:", "faqs:", `updatedAt: "${updatedAt}"`]) includes(content, field, `${slug} search intent`);
  includes(blogPage, `if (post.slug === "${slug}") return <${body} />`, `${slug} dedicated content`);
}
includes(blogPage, "שליחה כפולה או חזרה אחרי timeout", "API failure handling guidance");
includes(blogPage, "לא חוסמים קובצי עיצוב", "Crawl resources remain accessible");
includes(segment(siteData, "ecommerce"), "contact:", "Ecommerce lead handoff");
includes(await read("src/components/SiteDocument.tsx"), 'yandex: "1650634498dc3e97"', "Yandex ownership verification");
const harediMarketingService = segment(siteData, "haredi-marketing");
const organicMarketingService = segment(siteData, "seo-digital-marketing");
for (const [content, label] of [[harediMarketingService, "Haredi marketing"], [organicMarketingService, "Organic marketing"]]) {
  const date = content === organicMarketingService ? "2026-12-11" : "2026-10-28";
  for (const term of ["metaTitle:", "metaDescription:", `updatedAt: "${date}"`, "processSteps:", "contact:", "emailSubject:"]) includes(content, term, label);
}
for (const term of ["מוצר פיזי", "תוכנית שיווק", "אין בכך הצהרה על הסכם", "האם מבטיחים מכירות או מספר לידים?", "/services/seo-digital-marketing"]) includes(harediMarketingService, term, "Marketing scope and accurate claims");
for (const term of ["Google Search Console", "Bing Webmaster Tools", "IndexNow", "אינדוקס אינו מבטיח דירוג", "/services/haredi-marketing"]) includes(organicMarketingService, term, "Organic search scope and discovery");
for (const slug of ["haredi-marketing", "seo-digital-marketing"]) includes(homePage, `/services/${slug}`, "Homepage marketing discovery");
includes(servicesPage, "services.map(", "Services catalogue includes new service");
includes(sitemapSource, "services.map(", "Sitemap includes new service");
includes(servicePage, "encodeURIComponent(contact.message)", "Safe contextual WhatsApp message");
includes(servicePage, "encodeURIComponent(contact.emailSubject)", "Safe contextual email subject");
for (const term of ["metaTitle:", "metaDescription:", "פלאגינים", "MCP", "סביבות עבודה", "בדיקת ספק, גרסה והרשאה", "אישור אנושי"]) {
  includes(mcpService, term, "MCP service content and guardrails");
}
for (const [source, label] of [[homePage, "Homepage"], [siteAssistant, "Assistant"], [llmsSource, "AI index"]]) {
  includes(source, "custom-ai-plugins-mcp-workspaces", `${label} plugin service discovery`);
}
includes(servicePage, "ארבע רמות של עבודה עם נתונים וכלים", "Plugin automation journey");
includes(await read("src/components/Header.tsx"), "/services/custom-ai-plugins-mcp-workspaces", "Header plugin service navigation");
for (const slug of ["api-integrations", "chatgpt-ai-agents-business"]) {
  includes(segment(siteData, slug), '/services/custom-ai-plugins-mcp-workspaces', `${slug} contextual plugin link`);
}

const hackPost = segment(siteData, "what-to-do-when-account-is-hacked");
const ownedWorkspacePost = segment(siteData, "build-your-own-business-workspace");
const invoicePost = segment(siteData, "ai-invoice-scanning-and-filtering");
const mobileAppPost = segment(siteData, "mobile-app-service-guide");
const aiChatService = segment(siteData, "ai-chat-for-websites");
const hackService = segment(siteData, "account-hack-recovery");
const aiAutomationService = segment(siteData, "ai-automation");
const chatGptDataService = segment(siteData, "chatgpt-business-data");
const apiIntegrationsService = segment(siteData, "api-integrations");
const businessSystemsChatGptService = segment(siteData, "business-systems-chatgpt-integration");
const aiAgentsService = segment(siteData, "chatgpt-ai-agents-business");
const autonomousSeoService = segment(siteData, "autonomous-seo-agent-search-console-chatgpt");
const aiSearchVisibilityService = segment(siteData, "ai-search-visibility-geo");
const morningGreenInvoicePost = segment(siteData, "morning-green-invoice-chatgpt-business-data");
const customConnectorPost = segment(siteData, "connect-any-software-chatgpt-custom-connector");
const autonomousSeoPost = segment(siteData, "google-search-console-chatgpt-autonomous-seo-agent");
const accountantsPost = segment(siteData, "accountants-ai-data-automation");
const accountantsSolution = segment(solutionData, "accountants");
const freelancersSolution = segment(solutionData, "freelancers");

includes(hackPost, "metaDescription:", "Hack article metadata");
for (const term of ["metaTitle:", "metaDescription:", "relatedSlugs:", "האם הקוד שייך לעסק אוטומטית?"]) {
  includes(ownedWorkspacePost, term, "Owned workspace article metadata and guardrails");
}
includes(homePage, "/blog/build-your-own-business-workspace", "Homepage owned workspace article link");
includes(invoicePost, 'metaTitle: "סינון חשבוניות עם AI: סריקה, חילוץ ואימות"', "Invoice metadata");
includes(invoicePost, 'updatedAt: "2026-12-10"', "Invoice article updated date");
includes(blogPage, "נתונים מדומים להמחשה בלבד", "Synthetic invoice example disclosure");
includes(blogPage, "אינו מעיד שיש בו OCR", "Read-only connector is not an OCR promise");
includes(blogPage, 'secondaryLabel={isInvoiceScanningPost ? "אפיון תהליך למסמכים"', "Invoice service handoff");
includes(invoicePost, "אפשר לחבר את הנתונים ל־Morning, SUMIT, ריווחית או Priority?", "Invoice integration FAQ");
includes(mobileAppPost, 'metaTitle: "בניית אפליקציה סלולרית לעסק: מדריך מעשי"', "Mobile app research intent and GSC topic metadata");
includes(mobileAppPost, 'updatedAt: "2026-12-10"', "Mobile app article updated date");
includes(segment(siteData, "mobile-app-api-planning"), 'publishedAt: "2026-12-10"', "Mobile API guide published");
includes(blogPage, '<MobileApiPlanner whatsappHref={site.whatsappHref}', "Mobile API guide includes the planning tool");
includes(blogPage, 'href="/blog/mobile-app-api-planning"', "Mobile app guide links to the API planner");
includes(segment(siteData, "mobile-app-development"), 'href: "/blog/mobile-app-api-planning"', "Mobile app service links to the API planner");
includes(mobileAppPost, "כמה עולה בניית אפליקציה סלולרית לעסק?", "Mobile app cost FAQ");
includes(mobileAppPost, "איך מתחילים יצירת אפליקציה סלולרית לעסק?", "Mobile app creation FAQ");
includes(aiChatService, 'metaTitle: "צ׳ט AI לאתר שמכיר את העסק ומוביל לוואטסאפ"', "AI chat metadata");
includes(freelancersSolution, 'title: "CRM, אוטומציה ופתרונות AI לפרילנסרים"', "Freelancer H1 source");
includes(businessSystemsChatGptService, "חשבונית אונליין", "Online invoice service keyword");
includes(businessSystemsChatGptService, 'metaTitle: "חשבונית אונליין ומורנינג ל־ChatGPT עם נתוני אמת"', "Business systems CTR title");
includes(businessSystemsChatGptService, 'updatedAt: "2026-09-02"', "Business systems service updated date");
includes(businessSystemsChatGptService, 'heroTitle: "מחברים חשבונית אונליין ומורנינג ל־ChatGPT כדי לדבר עם נתוני אמת"', "Business systems benefit-led H1");
includes(businessSystemsChatGptService, "חשבונית און ליין", "Online invoice spaced variant");
includes(businessSystemsChatGptService, "Morning", "Morning service keyword");
includes(businessSystemsChatGptService, "Green Invoice", "Green Invoice service keyword");
includes(businessSystemsChatGptService, "Priority", "Priority service keyword");
includes(businessSystemsChatGptService, "קו מערכות", "CAV Systems service keyword");
includes(businessSystemsChatGptService, "מוסכית 2020", "Mossachit service keyword");
includes(businessSystemsChatGptService, "צ׳ט ג׳י פי טי", "Hebrew ChatGPT service keyword");
includes(apiIntegrationsService, "NAVINES Bridge", "Custom connector architecture name");
includes(apiIntegrationsService, "אין API", "No-API connector positioning");
includes(apiIntegrationsService, "SUMIT", "SUMIT connector keyword");
includes(apiIntegrationsService, "סמיט", "SUMIT Hebrew search variant");
includes(apiIntegrationsService, "סמית", "SUMIT Smith search variant");
includes(apiIntegrationsService, "ריווחית", "Rivhit connector keyword");
includes(apiIntegrationsService, "שמאית", "Shamayit connector keyword");
includes(apiIntegrationsService, "נשר", "Neshar connector keyword");
includes(customConnectorPost, "NAVINES Bridge", "Custom connector article architecture");
includes(customConnectorPost, "מוסכית 2020", "Custom connector garage keyword");
includes(customConnectorPost, "סמית", "Custom connector Hebrew SUMIT variant");
includes(aiAgentsService, 'metaTitle: "בניית סוכני AI וצ׳ט ג׳י פי טי לעסקים"', "AI agents metadata");
includes(aiAgentsService, "מפעל", "Factory agent use case");
includes(aiAgentsService, "מוסך", "Garage agent use case");
includes(aiAgentsService, "שמאית", "Appraiser agent use case");
includes(morningGreenInvoicePost, "Green Invoice", "Green Invoice article keyword");
includes(morningGreenInvoicePost, "חשבונית אונליין", "Online invoice article keyword");
includes(autonomousSeoService, "Google Search Console", "Search Console service keyword");
includes(autonomousSeoService, "Google Analytics", "Analytics service keyword");
includes(autonomousSeoService, "שינוי בקוד", "Autonomous code change service copy");
includes(autonomousSeoService, "דיפלוי", "Deployment service copy");
includes(autonomousSeoService, "לוגים", "Server logs service copy");
includes(aiSearchVisibilityService, 'metaTitle: "שירותי GEO וקידום במנועי AI: ChatGPT וג׳מיני"', "AI search visibility metadata");
includes(aiSearchVisibilityService, 'updatedAt: "2026-12-11"', "AI search visibility modified date");
includes(aiSearchVisibilityService, "OAI-SearchBot", "OpenAI search crawler guidance");
includes(aiSearchVisibilityService, "Claude-SearchBot", "Anthropic search crawler guidance");
includes(aiSearchVisibilityService, "PerplexityBot", "Perplexity search crawler guidance");
includes(aiSearchVisibilityService, "אינו מבטיח אינדוקס", "llms.txt limitation");
includes(accountantsSolution, 'title: "AI בהנהלת חשבונות ואוטומציה למשרדי רואי חשבון"', "Accountants service-intent H1");
includes(accountantsSolution, 'updatedAt: "2026-12-11"', "Accountants solution updated date");
includes(accountantsSolution, "AI להנהלת חשבונות", "Accountants solution query coverage");
includes(accountantsSolution, "אפשר לחבר Morning, חשבונית ירוקה או מערכת הנהלת חשבונות אחרת?", "Accountants integration FAQ");
includes(accountantsPost, 'metaTitle: "AI במשרד רואי חשבון: מדריך לתהליך עבודה מבוקר"', "Accountants article guide-intent metadata");
includes(accountantsPost, 'updatedAt: "2026-12-11"', "Accountants article updated date");
includes(accountantsPost, "AI חשבונאי", "Accountants article search variant");
includes(accountantsPost, "אפשר לחבר לחשבונית אונליין, Morning או Green Invoice?", "Accountants article integration FAQ");
includes(autonomousSeoPost, "קידום אורגני אוטונומי", "Autonomous SEO article keyword");
includes(blogPage, "MorningGreenInvoiceChatGptArticleBody", "Morning article custom body");
includes(blogPage, "AutonomousSeoAgentArticleBody", "Autonomous SEO article custom body");
includes(blogPage, "CustomConnectorArticleBody", "Custom connector article body");
includes(blogPage, 'href="/services/business-systems-chatgpt-integration"', "Invoice article business systems link");
includes(blogPage, 'href="/blog/connect-any-software-chatgpt-custom-connector"', "Invoice article connector link");
includes(blogPage, "שלבי בניית אפליקציה סלולרית לעסק", "Mobile app development steps");
includes(blogPage, "https://app.sumit.co.il/developers/api/", "Official SUMIT API source");
includes(blogPage, "https://tevelsoft.co.il/nesher-pro.asp", "Neshar and Shamayit integration source");
includes(homePage, "סביבת עבודה שגדלה עם העסק שלכם", "Homepage owned workspace positioning");
includes(homePage, "Bumpers Club", "Homepage public Bumpers Club case study");
includes(homePage, "https://www.bumpersisrael.com/", "Homepage public Bumpers Israel link");
assert.ok(!homePage.includes("סמית או סאמיט"), "Homepage must not repeat spelling variants for search engines");
includes(solutionPage, "עצם קיום API אצל הספק אינו אומר שקיים חיבור מוכן", "Rivhit capability limitation");
includes(siteData, "בדיקת היתכנות לחיבור ריווחית, iCount וחשבשבת", "Rivhit service directory qualification");
includes(servicesPage, "בדיקת היתכנות לחיבור Morning, Priority וריווחית ל־ChatGPT", "Rivhit listing qualification");
includes(homePage, "/services/api-integrations", "Homepage custom connector link");
includes(homePage, '/services/chatgpt-ai-agents-business', "Homepage AI agent link");
includes(homePage, "מחברים Google Search Console לצ׳ט ג׳י פי טי", "Homepage Search Console heading");
includes(homePage, '/services/autonomous-seo-agent-search-console-chatgpt', "Homepage autonomous SEO link");
includes(homePage, '/services/ai-search-visibility-geo', "Homepage AI search visibility link");
includes(aboutPage, "עובדות ברורות לבני אדם, למנועי חיפוש ולמערכות AI", "About entity facts section");
includes(aboutPage, 'href="/llms.txt"', "About llms.txt discovery link");
includes(servicesPage, '"@type": "ItemList"', "Services directory ItemList schema");
includes(siteAssistant, '/services/business-systems-chatgpt-integration', "Assistant integration routing");
includes(siteAssistant, '/services/api-integrations', "Assistant custom connector routing");
includes(siteAssistant, '/services/chatgpt-ai-agents-business', "Assistant agent routing");
includes(siteAssistant, '/services/autonomous-seo-agent-search-console-chatgpt', "Assistant SEO agent routing");
includes(siteAssistant, '/services/ai-search-visibility-geo', "Assistant AI search visibility routing");
for (const crawler of ["OAI-SearchBot", "GPTBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"]) {
  includes(robotsSource, `"${crawler}"`, `Explicit ${crawler} access`);
}
includes(llmsSource, "גרסה מורחבת למערכות AI", "llms.txt extended index link");
includes(llmsSource, "האתר הרשמי בעברית הוא מקור המידע הקנוני", "llms.txt canonical source statement");
includes(seoSource, "knowsAbout:", "Organization expertise schema");
includes(seoSource, "contactPoint:", "Organization contact schema");

includes(blogPage, 'href="/services/account-hack-recovery"', "Hack article service link");
includes(blogPage, "סיוע במקרה פריצה לחשבון", "Hack article service anchor");
includes(hackService, 'href: "/blog/what-to-do-when-account-is-hacked"', "Hack service article link");

for (const [source, label] of [
  [accountantsSolution, "Accountants solution"],
  [aiAutomationService, "AI automation service"],
  [chatGptDataService, "ChatGPT data service"],
  [freelancersSolution, "Freelancers solution"],
]) {
  includes(source, "/blog/ai-invoice-scanning-and-filtering", `${label} invoice link`);
}

includes(hackPost, 'relatedSlugs: ["how-to-secure-accounts-after-hack", "technical-support-cyber-networks-business"]', "Hack related articles");
assert.ok(!hackPost.includes("browser-extension"), "Hack article must not recommend browser extension content");
assert.ok(!hackPost.includes("accountant"), "Hack article must not recommend accountant content");
assert.ok(!hackPost.includes("amazon"), "Hack article must not recommend Amazon content");

assert.ok(!homePage.toLocaleLowerCase("he").includes("נס ai"), "Homepage must not target the forbidden phrase");
includes(blogPage, "<h1", "Blog article H1");
includes(servicePage, 'titleAs="h1"', "Service H1");
includes(solutionPage, 'titleAs="h1"', "Solution H1");
includes(homePage, 'href="https://chatgpt.com/plugins/plugin_asdk_app_6aba9bf4f37481919183ffb9cedfdf7b"', "TalkToData Analytics homepage destination");
includes(blogPage, 'isTalkToDataAnalyticsPost ? <TalkToDataAnalyticsArticleBody />', "TalkToData Analytics dedicated article body");
includes(seoSource, "canonical: url", "Self canonical support");
includes(seoSource, "index: true", "Indexable metadata");
includes(noiseProductPage, 'const productUrl = "https://seo.navines.com/he/noise/";', "Hebrew NAVINES NOISE product destination");
includes(blogPage, 'href="https://seo.navines.com/he/noise/" rel="noopener noreferrer" target="_blank">לעמוד NAVINES NOISE</a>', "Hebrew NAVINES NOISE article destination");

const sourceFiles = (await listFiles(join(root, "src"))).filter((path) => /\.(?:js|jsx|ts|tsx|md|json)$/i.test(path));
const sourceText = (await Promise.all(sourceFiles.map((path) => readFile(path, "utf8")))).join("\n");
assert.ok(!/[\u2014\u2013\u2015]/u.test(sourceText), "Site source must not contain long dash characters");
assert.ok(!/navines[\s-]+tools[\s-]+hub|ickjjfnfhmednmejidkphbcjdmlgjdpd|מרכז כלי נביא נס/iu.test(sourceText), "Removed extension must not reappear in site content or links");
assert.ok(!/partnercrypto[\s-]+toolkit|kopifhlgbdmlanjgdckdjhmhanodifoo/iu.test(sourceText), "Unpublished PartnerCrypto extension must not appear in site content or links");
for (const id of ["nlhpkfadkikhcaplbjeaehkiajhpiigi", "imbcdkdbibdofnhghfbkljgecohhlafc", "ldpdohcliffdcfmjhfjmangkipopdabo"]) {
  assert.ok(siteData.includes(id), `Published extension ${id} must remain linked from the product catalog`);
}
assert.ok(siteData.includes("תצוגה פרטית מוגבלת"), "Browser Assistant availability must be described accurately");
includes(nextConfig, '{ source: "/blog-Blog", destination: "/blog", permanent: true }', "Legacy blog redirect");
includes(nextConfig, '{ source: "/products-Products", destination: "/products", permanent: true }', "Legacy products redirect");
includes(sitemapSource, "serviceLastModified.get(path)", "Per-service sitemap modified dates");
includes(sitemapSource, "solutionLastModified.get(path)", "Per-solution sitemap modified dates");
includes(sitemapSource, "staticLastModified.get(path)", "Per-static-page sitemap modified dates");

if (process.env.SEO_TEST_BASE_URL) {
  const baseUrl = process.env.SEO_TEST_BASE_URL.replace(/\/$/, "");
  const localeRoutes = [
    ["/", "he-IL", "rtl"],
    ["/de", "de-DE", "ltr"],
    ["/jp", "ja-JP", "ltr"],
    ["/ar", "ar", "rtl"],
    ["/hi", "hi-IN", "ltr"],
    ["/fr", "fr-FR", "ltr"],
    ["/zh", "zh-CN", "ltr"],
    ["/de/insights/ki-automatisierung-softwareentwicklung", "de-DE", "ltr"],
    ["/ar/services/affiliate-program-platform", "ar", "rtl"],
  ];
  for (const [route, lang, dir] of localeRoutes) {
    const response = await fetch(`${baseUrl}${route}`);
    assert.equal(response.status, 200, `${route} must return HTTP 200`);
    const html = await response.text();
    const documentTag = html.match(/<html\b[^>]*>/i)?.[0] || "";
    assert.match(documentTag, new RegExp(`\\blang="${lang}"`), `${route} document language`);
    assert.match(documentTag, new RegExp(`\\bdir="${dir}"`), `${route} document direction`);
    assert.match(html, /<title>[^<]+<\/title>/i, `${route} title`);
    assert.match(html, /<link\b[^>]*rel="canonical"[^>]*>/i, `${route} canonical`);
    assert.match(html, /<h1\b/i, `${route} H1`);
  }
  const routes = [
    "/blog/talktodata-analytics-chatgpt-plugin",
    "/blog/build-your-own-business-workspace",
    "/services/custom-ai-plugins-mcp-workspaces",
    "/blog/what-to-do-when-account-is-hacked",
    "/services/account-hack-recovery",
    "/blog/ai-invoice-scanning-and-filtering",
    "/services/ai-chat-for-websites",
    "/services/business-systems-chatgpt-integration",
    "/services/api-integrations",
    "/services/chatgpt-ai-agents-business",
    "/blog/connect-any-software-chatgpt-custom-connector",
    "/blog/morning-green-invoice-chatgpt-business-data",
    "/blog/accountants-ai-data-automation",
    "/services/autonomous-seo-agent-search-console-chatgpt",
    "/services/ai-search-visibility-geo",
    "/blog/google-search-console-chatgpt-autonomous-seo-agent",
    "/llms.txt",
    "/llms-full.txt",
    "/solutions/freelancers",
    "/solutions/accountants",
  ];

  const responses = await Promise.all(routes.map((route) => fetch(`${baseUrl}${route}`)));
  responses.forEach((response, index) => {
    assert.equal(response.status, 200, `${routes[index]} must return HTTP 200`);
  });
}

assert.ok(blogPage.includes('if (post.slug === "marketing-seo-service-guide") return <MarketingPlanningArticleBody />;'), "Marketing guide must not fall back to generic article text");
assert.ok(blogPage.includes('"marketing-seo-service-guide": { href: "/services/seo-digital-marketing"'), "Marketing guide needs a relevant service handoff");
for (const text of ["קידום חנויות וירטואליות מתחיל מהמוצרים", "מודדים פנייה מתאימה, לא רק לחיצה", "מה לבדוק בוורדפרס לפני שמתקינים עוד תוסף SEO"]) {
  assert.ok(blogPage.includes(text), `Missing search intent guidance: ${text}`);
}
console.log("Focused SEO regression checks passed.");
const omnichannel = segment(siteData, "omnichannel-ai-customer-service");
for (const field of ["metaTitle:", "metaDescription:", "contact:", "faqs:", "הרשאות"]) includes(omnichannel, field, "Omnichannel service content");
const homeChat = homePage.match(/<section[^>]*aria-labelledby="omnichannel-title"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert.ok(homeChat, "Homepage chat service section missing");
for (const copy of [homeChat, omnichannel]) {
  includes(copy, "בהתאמה אישית", "Custom chat development");
  assert.doesNotMatch(copy, /באמפרס|bumpers|אסיינק|אסינק|\basync\b/iu, "Keep chat service copy independent of third-party brands");
}
includes(blogPage, 'post.slug === "omnichannel-ai-service-sales-guide"', "Dedicated omnichannel article");
includes(homePage, "/services/omnichannel-ai-customer-service", "Homepage service discovery");
includes(await read("src/components/Header.tsx"), "/services/omnichannel-ai-customer-service", "Desktop service navigation");
includes(await read("src/components/Footer.tsx"), "/services/omnichannel-ai-customer-service", "Footer service discovery");
const omnichannelTranslations = await read("src/content/localized/omnichannel.ts");
const chatGuide = blogPage.match(/if \(post\.slug === "omnichannel-ai-service-sales-guide"\) return \([\s\S]*?\n  \);/u)?.[0];
assert.ok(chatGuide, "Missing Hebrew chat guide body");
for (const copy of [chatGuide, segment(siteData, "omnichannel-ai-service-sales-guide"), omnichannelTranslations, await read("src/components/LocalizedOmnichannel.tsx")]) {
  assert.doesNotMatch(copy, /באמפרס|bumpers|بامبرز|بامبرس|バンパーズ|बम्पर्स/iu, "No client attribution in chat guides or translated service pages");
}
for (const locale of ["de", "jp", "ar", "hi", "fr", "zh"]) {
  includes(omnichannelTranslations, `  ${locale}: {`, `Omnichannel translation ${locale}`);
}
includes(servicePage, "languages: omnichannelServiceAlternates", "Hebrew service reciprocal languages");
includes(blogPage, "languages: omnichannelArticleAlternates", "Hebrew article reciprocal languages");
includes(sitemapSource, "...omnichannelPages", "Localized omnichannel sitemap entries");
includes(await read("src/components/LocalizedLanding.tsx"), "omnichannelPath(content.locale, true)", "Localized article discovery");
