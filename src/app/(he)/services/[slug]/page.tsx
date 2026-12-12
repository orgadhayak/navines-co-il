import { notFound } from "next/navigation";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { services, site } from "@/data/site";
import { affiliateServiceAlternates, financialReviewServiceAlternates, musicServiceAlternates, robloxServiceAlternates } from "@/i18n/locales";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";
import { omnichannelServiceAlternates } from "@/i18n/locales";
import { OmnichannelLanguages } from "@/components/OmnichannelLanguages";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return {};
  const metadata = createMetadata({
    title: service.metaTitle || service.title,
    description: service.metaDescription || service.summary,
    path: `/services/${service.slug}`,
  });
  if (service.slug === "omnichannel-ai-customer-service") {
    return { ...metadata, alternates: { ...metadata.alternates, languages: omnichannelServiceAlternates } };
  }
  if (service.slug === "affiliate-program-platform") {
    return { ...metadata, alternates: { ...metadata.alternates, languages: affiliateServiceAlternates } };
  }
  if (service.slug === "payment-discrepancy-review") {
    return { ...metadata, alternates: { ...metadata.alternates, languages: financialReviewServiceAlternates } };
  }
  if (service.slug === "roblox-brand-experiences") {
    return { ...metadata, alternates: { ...metadata.alternates, languages: robloxServiceAlternates } };
  }
  if (service.slug === "music-distribution-artist-digital-presence") {
    return { ...metadata, alternates: { ...metadata.alternates, languages: musicServiceAlternates } };
  }
  return metadata;
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const contact = service.contact;
  const contactWhatsappHref = contact ? `${site.whatsappHref}?text=${encodeURIComponent(contact.message)}` : site.whatsappHref;
  const contactEmailHref = contact ? `${site.emailHref}?subject=${encodeURIComponent(contact.emailSubject)}` : site.emailHref;
  const isChatGptDataService = service.slug === "chatgpt-business-data";
  const isMobileAppService = service.slug === "mobile-app-development";
  const isAutomationService = service.slug === "ai-automation";
  const isApiIntegrationsService = service.slug === "api-integrations";
  const isBusinessSystemsChatGptService = service.slug === "business-systems-chatgpt-integration";
  const isAiAgentsService = service.slug === "chatgpt-ai-agents-business";
  const isMcpPluginService = service.slug === "custom-ai-plugins-mcp-workspaces";
  const isAutonomousSeoService = service.slug === "autonomous-seo-agent-search-console-chatgpt";
  const isAiSearchVisibilityService = service.slug === "ai-search-visibility-geo";
  const isAiChatService = service.slug === "ai-chat-for-websites";
  const isTechnicalSupportService = service.slug === "technical-support-cyber-networks";
  const isAccountHackRecoveryService = service.slug === "account-hack-recovery";
  const isDueDiligenceService = service.slug === "business-due-diligence-intelligence";
  const isAppraisalService = service.slug === "vehicle-property-agricultural-appraisal";
  const isAmazonSeoWebsiteService = service.slug === "amazon-seller-seo-website";
  const isBrowserExtensionService = service.slug === "browser-extension-development";
  const isLegalTechnologyService = service.slug === "legal-operations-technology";
  const isTrafficLawService = service.slug === "traffic-case-technology";
  const isGlobalBrandService = service.slug === "global-brand-b2b-platform";
  const isPaymentDiscrepancyReviewService = service.slug === "payment-discrepancy-review";
  const isRobloxExperienceService = service.slug === "roblox-brand-experiences";
  const isMusicDistributionService = service.slug === "music-distribution-artist-digital-presence";
  const generalLegalWhatsappHref = `${site.whatsappHref}?text=${encodeURIComponent("שלום, אשמח לקבל הכוונה כללית לגבי סוג המשרד או תחום ההתמחות שכדאי לחפש. נושא הפנייה הכללי הוא:")}`;
  const appraisalWhatsappHref = `${site.whatsappHref}?text=${encodeURIComponent("שלום, אשמח לקבל מידע על שירותי שמאות רכב, רכוש או חקלאות. סוג האירוע ומועדו הם:")}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: isGlobalBrandService
      ? {
          "@id": `${site.url}/#organization`,
          name: site.name,
          legalName: site.legalName,
          alternateName: site.englishLegalName,
        }
      : { "@id": `${site.url}/#organization` },
    url: `${site.url}/services/${service.slug}`,
    ...(isMcpPluginService
      ? { serviceType: "Custom AI plugin development, MCP servers and AI workspaces", areaServed: "IL" }
      : isAiSearchVisibilityService
      ? { serviceType: "AI search visibility, GEO and AEO for ChatGPT, Gemini, Claude and Perplexity", areaServed: ["IL", "Worldwide"] }
      : isApiIntegrationsService
      ? { serviceType: "Custom connector and API integration development for ChatGPT, AI agents and business systems", areaServed: "IL" }
      : isAutonomousSeoService
      ? { serviceType: "Autonomous SEO agent integration with Google Search Console, Google Analytics, code, deployments and logs", areaServed: "IL" }
      : isAiAgentsService
        ? { serviceType: "Custom AI and ChatGPT agent development for business", areaServed: "IL" }
      : isBusinessSystemsChatGptService
        ? { serviceType: "Online invoicing and business system integration with ChatGPT", areaServed: "IL" }
      : isAppraisalService
      ? { serviceType: "Vehicle, property and agricultural damage appraisal", areaServed: "IL" }
      : isRobloxExperienceService
        ? { serviceType: "Roblox game development and interactive brand experiences", areaServed: "Worldwide" }
      : isMusicDistributionService
        ? { serviceType: "Music distribution preparation, artist digital presence and release management", areaServed: "Worldwide" }
      : isGlobalBrandService
        ? { serviceType: "Global corporate brand and B2B platform development", areaServed: "Worldwide" }
      : isLegalTechnologyService
      ? { serviceType: "General legal technology information and software systems" }
      : isTrafficLawService
        ? { serviceType: "General traffic law technology information and software systems" }
        : { areaServed: "IL" }),
  };

  if (isGlobalBrandService) {
    const webPageSchema = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${site.url}/services/${service.slug}#webpage`,
      url: `${site.url}/services/${service.slug}`,
      name: service.heroTitle,
      description: service.metaDescription,
      inLanguage: "he-IL",
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/services/${service.slug}#service` },
    };

    return (
      <>
        <JsonLd data={faqSchema} />
        <JsonLd data={{ ...serviceSchema, "@id": `${site.url}/services/${service.slug}#service` }} />
        <JsonLd data={webPageSchema} />
        <JsonLd data={breadcrumbSchema([{ name: "בית", href: "/" }, { name: "שירותים", href: "/services" }, { name: service.title, href: `/services/${service.slug}` }])} />
        <GlobalBrandServiceContent service={service} />
      </>
    );
  }

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={serviceSchema} />
      {service.slug === "omnichannel-ai-customer-service" && <OmnichannelLanguages locale="he" />}
      <JsonLd data={breadcrumbSchema([{ name: "בית", href: "/" }, { name: "שירותים", href: "/services" }, { name: service.title, href: `/services/${service.slug}` }])} />
      <Section eyebrow={service.eyebrow} title={service.heroTitle || service.title} titleAs="h1">
        <p className="max-w-4xl text-lg leading-8 text-zinc-300">{service.summary}</p>
        {contact ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={contactWhatsappHref} rel="noopener noreferrer" target="_blank">{contact.whatsappLabel}</a>
            <a className="btn-secondary" href={contactEmailHref}>שלחו לנו פרטים במייל</a>
          </div>
        ) : null}
        {isMcpPluginService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, נרצה לאפיין פלאגין אישי או סביבת עבודה עם MCP. סביבת ה־AI, התוכנות והמשימה הראשונה שלנו הן:")}`}>
              בואו נאפיין את סביבת העבודה שלכם
            </a>
            <Link className="btn-secondary" href="/services/api-integrations">לבדיקת החיבור למערכות הקיימות</Link>
          </div>
        ) : null}
        {isMobileAppService || isAutomationService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={`${site.whatsappHref}?text=${encodeURIComponent(isMobileAppService ? "שלום, נרצה לבדוק פיתוח אפליקציה לעסק. המשתמשים, הפעולה המרכזית והמערכות הקיימות הם:" : "שלום, נרצה לבדוק אוטומציה עסקית. התהליך החוזר והמערכות שבהן עובדים הם:")}`}>
              {isMobileAppService ? "בדיקת התאמה לפיתוח אפליקציה" : "ספרו לנו על התהליך שצריך לשפר"}
            </a>
            <Link className="btn-secondary" href={isMobileAppService ? "/blog/mobile-app-service-guide" : "/blog/business-automation-start"}>
              {isMobileAppService ? "מדריך לתכנון אפליקציה לעסק" : "איך בוחרים תהליך לאוטומציה"}
            </Link>
          </div>
        ) : null}
        {isAppraisalService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a aria-label="סיוע ראשוני בוואטסאפ לשירותי שמאות רכב, רכוש או חקלאות" className="btn-primary" href={appraisalWhatsappHref} rel="noopener noreferrer" target="_blank">
              דברו איתנו על סוג השמאות הנדרש
            </a>
            <a className="btn-secondary" href="#appraisal-process">
              איך מתבצעת הבדיקה?
            </a>
          </div>
        ) : null}
        {isAmazonSeoWebsiteService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={site.whatsappHref}>
              יש לכם כבר לינקים למוצרים? אפשר להתחיל מהם
            </a>
            <a className="btn-secondary" href={site.whatsappHref}>
              דברו איתנו בוואטסאפ
            </a>
          </div>
        ) : null}
        {isApiIntegrationsService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, נרצה לבדוק Connector למערכת שלנו. שם התוכנה, הגרסה והשאלה העסקית הראשונה הם:")}`} rel="noopener noreferrer" target="_blank">
              שלחו לנו את שם התוכנה
            </a>
            <Link className="btn-secondary" href="/blog/connect-any-software-chatgpt-custom-connector">
              למפת החיבור גם בלי API מוכן
            </Link>
            <Link className="btn-secondary" href="/services/business-systems-chatgpt-integration">
              לחיבור המערכות ל־ChatGPT
            </Link>
          </div>
        ) : null}
        {isBusinessSystemsChatGptService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={site.whatsappHref} rel="noopener noreferrer" target="_blank">
              שלחו לנו אילו מערכות יש לכם
            </a>
            <a className="btn-secondary" href="https://talktodata.navines.com" rel="noopener noreferrer" target="_blank">
              לצפייה ב־TalkToData
            </a>
            <Link className="btn-secondary" href="/products/amazoniq">
              לדוגמת AmazonIQ
            </Link>
            <Link className="btn-secondary" href="/services/chatgpt-ai-agents-business">
              לבניית סוכן AI ממוקד
            </Link>
          </div>
        ) : null}
        {isAiAgentsService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, נרצה לבדוק בניית סוכן AI לעסק. המטרה, המערכות והמשימה החוזרת הן:")}`} rel="noopener noreferrer" target="_blank">
              ספרו לנו איזו משימה הסוכן יקדם
            </a>
            <Link className="btn-secondary" href="/services/business-systems-chatgpt-integration">
              לחיבור נתוני אמת ומערכות
            </Link>
          </div>
        ) : null}
        {isAutonomousSeoService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, נרצה לבדוק סוכן SEO אוטונומי. כתובת האתר והגישות הקיימות ל־Search Console, GA4, קוד ואחסון הן:")}`} rel="noopener noreferrer" target="_blank">
              ספרו לנו איזה אתר ונתונים קיימים
            </a>
            <Link className="btn-secondary" href="/blog/google-search-console-chatgpt-autonomous-seo-agent">
              ללופ SEO המלא
            </Link>
            <a className="btn-secondary" href="https://seo.navines.com/he/" rel="noopener noreferrer" target="_blank">
              ל־NAVINES SEO Lab
            </a>
          </div>
        ) : null}
        {isAiSearchVisibilityService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, נרצה לבדוק נראות של האתר ב־ChatGPT, Gemini, Claude ו־Perplexity. כתובת האתר היא:")}`} rel="noopener noreferrer" target="_blank">
              שלחו אתר לבדיקת נראות במנועי AI
            </a>
            <Link className="btn-secondary" href="/services/autonomous-seo-agent-search-console-chatgpt">
              לחיבור Search Console וסוכן SEO
            </Link>
            <a className="btn-secondary" href="/llms.txt" target="_blank">
              לצפייה בקובץ llms.txt של NAVINES
            </a>
          </div>
        ) : null}
        {isRobloxExperienceService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, יש לנו רעיון למשחק או עולם מותג ברובלוקס ונרצה לבדוק התאמה.")}`} rel="noopener noreferrer" target="_blank">
              ספרו לנו על רעיון הרובלוקס
            </a>
            <a className="btn-secondary" href="https://www.roblox.com/games/8820246222/NAVINES-WORLD" rel="noopener noreferrer" target="_blank">
              לשחק בעולם נביא נס
            </a>
          </div>
        ) : null}
        {isMusicDistributionService ? (
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn-primary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, אני אמן או מוזיקאי ורוצה לבדוק הפצה וניהול נוכחות דיגיטלית.")}`} rel="noopener noreferrer" target="_blank">
              ספרו לנו על המוזיקה שלכם
            </a>
            <a className="btn-secondary" href="https://open.spotify.com/artist/6dAsJpPkTJK8ONY4HN1Vs7" rel="noopener noreferrer" target="_blank">
              הפרויקט של רננו בספוטיפיי
            </a>
            <a className="btn-secondary" href="https://www.youtube.com/@raneno.official" rel="noopener noreferrer" target="_blank">
              ערוץ היוטיוב הרשמי
            </a>
          </div>
        ) : null}
      </Section>
      {isMcpPluginService ? (
        <Section eyebrow="מפלאגין לאוטומציה" title="ארבע רמות של עבודה עם נתונים וכלים">
          <p className="max-w-4xl text-lg leading-8 text-zinc-300">פלאגין נותן גישה ליכולת. אוטומציה מוסיפה זמן הפעלה, כללי החלטה וטיפול בכשל. בוחרים את רמת העצמאות המתאימה למשימה, ולא נותנים הרשאות נוספות רק משום שהטכנולוגיה מאפשרת זאת.</p>
          <ol className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              ["1. שאלה לפי דרישה", "המשתמש מבקש נתון והכלי מחזיר תשובה ממקור מורשה, עם טווח זמן ומגבלות. לדוגמה, רשימת הזמנות שלא טופלו, ללא שינוי במערכת."],
              ["2. בדיקה מתוזמנת", "רכיב תזמון נתמך בודק שינוי מוגדר, למשל חריגה במלאי או ירידה בחשיפות. מגדירים תדירות, תקציב ומתי לשלוח התראה כדי לא לייצר רעש."],
              ["3. הכנת פעולה לאישור", "המערכת מכינה טיוטת מענה, משימה או עדכון ומציגה את המקור והשינוי המוצע. בעל תפקיד בודק ומאשר לפני שהמידע נשלח או נשמר."],
              ["4. משימה אוטונומית מוגבלת", "לאחר בדיקות, פעולות מוגדרות יכולות לרוץ בגבולות מאושרים. מגדירים מניעת כפילויות, עצירה בחריגה, תיעוד ופנייה לאדם כשאין מספיק מידע."],
            ].map(([title, text]) => (
              <li className="panel p-6" key={title}>
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-8 text-zinc-300">{text}</p>
              </li>
            ))}
          </ol>
          <h2 className="mt-10 text-2xl font-semibold">סביבת עבודה פרטית ותוצר שניתן לתחזק</h2>
          <p className="mt-4 max-w-4xl leading-8 text-zinc-300">כשהצוות צריך יותר מכלי בצ׳ט, אפשר לבנות יישום פרטי עם תפקידים, תור אישורים, דשבורד והיסטוריית פעילות. היקף מסירת הקוד, הבעלות, חשבונות התשתית והתחזוקה נקבעים בהסכם הפרויקט. עלויות אחסון, מודלים ו־API של ספקים חיצוניים נבחנות בנפרד.</p>
          <h2 className="mt-10 text-2xl font-semibold">מה כבר אפשר לראות אצל NAVINES?</h2>
          <p className="mt-4 max-w-4xl leading-8 text-zinc-300">TalkToData, Noise ו־NAVINES AGI Console מציגים כיוונים שונים של חיבור מידע ועבודה עם כלים. הם אינם הוכחה שכל מערכת לקוח נתמכת. כל פרויקט נבדק בפני עצמו, ושימוש בשם AGI אינו טענה שהושגה בינה כללית או אוטונומיה בלתי מוגבלת.</p>
          <div className="mt-5 flex flex-wrap gap-4">
            <a className="editorial-link" href="https://talktodata.navines.com">TalkToData ונתונים עסקיים</a>
            <Link className="editorial-link" href="/products/navines-noise">Noise ונתוני SEO</Link>
            <a className="editorial-link" href="https://www.navines.com/custom-ai-plugins-mcp-connectors/">השירות באתר NAVINES הבינלאומי</a>
          </div>
        </Section>
      ) : null}
      <Section>
        <div className="grid gap-5">
          {isTechnicalSupportService ? (
            <article className="rounded-[1.5rem] border border-red-300/25 bg-red-950/28 p-5 shadow-[0_0_42px_rgba(239,68,68,0.14)]">
              <span className="inline-flex rounded-full border border-red-200/30 bg-red-500/16 px-4 py-1 text-sm font-semibold text-red-100 shadow-[0_0_22px_rgba(248,113,113,0.18)]">
                תקלה דחופה
              </span>
              <h2 className="mt-4 text-3xl font-semibold text-white">תקלה דחופה? אל תחכו</h2>
              <p className="mt-3 text-lg leading-8 text-red-50/90"> אם האתר נפל, המיילים לא עובדים, יש חשד לפריצה, בעיית דומיין, בעיית רשת או תקלה שמפריעה לעסק לעבוד, שלחו לנו הודעה עכשיו בוואטסאפ ונבדוק איך אפשר לעזור. </p>
              <a className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full border border-red-100/35 bg-red-500/20 px-6 py-2.5 text-base font-semibold text-white transition hover:bg-red-500/30" href={site.whatsappHref}>
                תמיכה דחופה בוואטסאפ
              </a>
            </article>
          ) : null}
          {isAccountHackRecoveryService ? (
            <article className="space-y-4 border-y border-zinc-500 py-6 text-lg leading-8 text-zinc-300">
              <h2 className="text-2xl font-semibold text-white">מה אפשר לעשות מיד, גם לפני שפונים אלינו?</h2>
              <p>אפשר להתחיל לבד דרך <Link className="editorial-link" href="/blog/what-to-do-when-account-is-hacked#recovery-options">מסלולי השחזור הרשמיים לפי סוג החשבון</Link>. אם גם תיבת המייל נפגעה, טפלו בה תחילה כדי שהודעות שחזור לא יגיעו לידיים אחרות.</p>
              <p><strong>שולחים בשמכם בקשות כסף?</strong> עדכנו את אנשי הקשר בערוץ נפרד. למשל: ״החשבון שלי אינו בשליטתי כרגע. אל תעבירו כסף, אל תמסרו קודים ואל תפתחו קישורים שקיבלתם ממני.״</p>
              <p><strong>נפגע חשבון עסקי?</strong> בקשו ממנהל מורשה נוסף לבדוק הרשאות, מודעות פעילות ושינויים בתקציב. תעדו פעולות שלא אישרתם ופנו לספק התשלום בערוץ מוכר אם זיהיתם חיוב חשוד.</p>
            </article>
          ) : null}
          {isDueDiligenceService ? (
            <article className="rounded-premium border border-purple-200/15 bg-purple-500/[0.06] p-5">
              <h2 className="text-2xl font-semibold text-white">בדיקה חוקית ומסודרת בלבד</h2>
              <p className="mt-3 text-lg leading-8 text-zinc-300">
                השירות אינו מחליף ייעוץ משפטי או חשבונאי, ואינו מבטיח גילוי מלא של כל סיכון. הבדיקה מתבצעת רק על בסיס מידע גלוי, גישה מורשית, מסמכים שהמוכר סיפק, בדיקות טכניות מותרות וניתוח מקצועי. אין פריצה, חדירה או גישה לא מורשית.
              </p>
            </article>
          ) : null}
          {isPaymentDiscrepancyReviewService ? (
            <article className="border-y py-6" style={{ borderColor: "var(--border)" }}>
              <h2 className="text-2xl font-semibold">מתחילים מתיאור קצר, לא מפרטי חשבון</h2>
              <p className="mt-3 leading-8">למשל: ״הספק אישר החזר אבל הוא לא מופיע בדוח״. ספרו לנו מי הגוף ומה התקופה הכללית. לאחר בירור ההתאמה נסביר איזה חומר צריך ובאיזה ערוץ להעביר אותו.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a className="btn-primary" href={contactWhatsappHref}>בקשו בדיקה ללא תשלום</a>
                <a className="btn-secondary" href={contactEmailHref}>פנייה ראשונית במייל</a>
              </div>
              <p className="mt-5 text-sm leading-7">אפשר גם להתחיל לבד: <a className="editorial-link" href="https://www.boi.org.il/information/bank-paymnts/financial-education/campaigns/account_deposite/" target="_blank" rel="noopener noreferrer">בנק ישראל מסביר איך לאתר חשבונות ללא תנועה בחינם</a>, ו<a className="editorial-link" href="https://itur.mof.gov.il/main" target="_blank" rel="noopener noreferrer">הר הכסף הוא שירות ממשלתי לאיתור חסכונות</a>. השירות שלנו נפרד מהכלים הממשלתיים. איתור אינו אישור למשיכה או הבטחה לסכום.</p>
            </article>
          ) : null}
          {isPaymentDiscrepancyReviewService ? (
            <article className="border-r-4 border-sky-500 bg-sky-50/70 p-5 text-right dark:bg-sky-950/20">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">בדיקה מבוססת הרשאה ומסמכים, בלי הבטחת החזר</h2>
              <p className="mt-3 text-lg leading-8 text-slate-700 dark:text-zinc-300">
                השירות עוזר לארגן ולבדוק נתונים ומסמכים שהלקוח מורשה לספק בלבד. איננו מבקשים סיסמאות, קודי אימות או פרטי כרטיס מלאים, איננו נכנסים לחשבונות ללא הרשאה, ואיננו מבטיחים החזר, תיקון חיוב או תוצאה מול גוף כלשהו.
              </p>
              <p className="mt-3 text-base leading-7 text-slate-600 dark:text-zinc-400">
                השירות אינו ייעוץ משפטי, חשבונאי, מיסויי או פיננסי ואינו מחליף רואה חשבון, עורך דין, יועץ מוסמך, בנק או גוף מקצועי אחר. במידת הצורך נכין חומר מסודר שאפשר להעביר לגורם המתאים.
              </p>
            </article>
          ) : null}
          {isAppraisalService ? (
            <article className="border-r-4 border-sky-500 bg-sky-50/70 p-5 text-right dark:bg-sky-950/20">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">למבוטחים, ניזוקים, בעלי עסקים, חקלאים, עורכי דין וגופים מקצועיים</h2>
              <p className="mt-3 text-lg leading-8 text-slate-700 dark:text-zinc-300">
                כל בדיקה וחוות דעת נערכת ונחתמת על ידי איש המקצוע המתאים לתחום השמאות הרלוונטי. נביא נס ישראל בע"מ מספקת מעטפת תיעוד, ארגון, בקרת נתונים ותיאום מקצועי, אך אינה מציגה את עצמה כשמאי רכב מורשה או כשמאי מקרקעין.
              </p>
              <p className="mt-3 text-base leading-7 text-slate-600 dark:text-zinc-400">
                בפנייה הראשונה אין לשלוח תעודת זהות, פרטי אשראי, סיסמאות, מסמכים רפואיים או חומר רגיש. לאחר בירור ראשוני יוסבר כיצד להעביר חומר רלוונטי בצורה מסודרת.
              </p>
            </article>
          ) : null}
          {isLegalTechnologyService ? (
            <article className="border-r-4 border-sky-500 bg-sky-50/70 p-5 text-right dark:bg-sky-950/20">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">מידע כללי בלבד, בלי קשר מסחרי למשרד מסוים</h2>
              <p className="mt-3 text-lg leading-8 text-slate-700 dark:text-zinc-300">
                נביא נס היא חברת תוכנה וטכנולוגיה ואינה משרד עורכי דין. המידע וההכוונה באתר הם כלליים בלבד, ללא קשר מסחרי למשרד מסוים, ואינם ייעוץ, ייצוג או המלצה אישית על עורך דין.
              </p>
              <p className="mt-3 text-base leading-7 text-slate-600 dark:text-zinc-400">
                אין לשלוח מסמכים, מספרי זיהוי או מידע רגיש. הבחירה במשרד, ההתקשרות, הייעוץ, הייצוג והתשלום נעשים באופן עצמאי וישיר מול עורך הדין שנבחר.
              </p>
              <a className="btn-secondary mt-5" href={generalLegalWhatsappHref} rel="noopener noreferrer" target="_blank">
                קבלו הכוונה כללית לבחירת משרד
              </a>
            </article>
          ) : null}
          {isTrafficLawService ? (
            <article className="border-r-4 border-sky-500 bg-sky-50/70 p-5 text-right dark:bg-sky-950/20">
              <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">הכוונה כללית בלבד לפני בחירת עורך דין</h2>
              <p className="mt-3 text-lg leading-8 text-slate-700 dark:text-zinc-300">
                נביא נס אינה משרד עורכי דין, אינה בודקת תיקים ואינה קשורה מסחרית למשרד מסוים. המידע בעמוד עוזר להבין אילו דברים כדאי לבדוק לפני בחירה עצמאית של עורך דין לתעבורה.
              </p>
              <p className="mt-3 text-base leading-7 text-slate-600 dark:text-zinc-400">
                אין לשלוח לנביא נס דוח, מספר רישיון, תעודת זהות, צילום רישיון או חומרי חקירה. את החומר מעבירים רק לעורך הדין שנבחר ובערוץ שהוא מאשר.
              </p>
              <a className="btn-secondary mt-5" href={generalLegalWhatsappHref} rel="noopener noreferrer" target="_blank">
                קבלו הכוונה כללית לבחירת עורך דין
              </a>
            </article>
          ) : null}
          {isAmazonSeoWebsiteService ? (
            <article className="rounded-premium border border-purple-200/15 bg-purple-500/[0.06] p-5">
              <h2 className="text-2xl font-semibold text-white">חשוב לדעת על SEO מחוץ ל אמזון</h2>
              <p className="mt-3 text-lg leading-8 text-zinc-300">
                אנחנו לא מבטיחים מקום ראשון, אינדוקס יומי או מכירות מובטחות. העבודה מתמקדת בבניית אתר שימושי, תוכן מקורי, מבנה בינלאומי נכון, מדידה והפניות מסודרות לעמודי אמזון. לא מעתיקים תיאורי מוצר באופן עיוור ולא מבצעים scraping בניגוד לתנאי שימוש.
              </p>
            </article>
          ) : null}
          {isBrowserExtensionService ? <BrowserExtensionExamples /> : null}
          {isAiChatService ? (
            <AiChatServiceDetails service={service} />
          ) : (
            <>
              <InfoBlock plain={isLegalTechnologyService || isTrafficLawService} title="מה השירות?" items={[service.overview || service.summary]} />
              <InfoBlock plain={isLegalTechnologyService || isTrafficLawService} title="למי זה מתאים?" items={service.audience} />
              <InfoBlock plain={isLegalTechnologyService || isTrafficLawService} title={isLegalTechnologyService || isTrafficLawService ? "מה אפשר לעשות בפועל" : "מה עושים בפועל ודוגמה פשוטה"} items={service.actions} />
              <InfoBlock plain={isLegalTechnologyService || isTrafficLawService} title={isLegalTechnologyService ? "מה כדאי להבין לפני בחירה" : isTrafficLawService ? "מה כדאי להבין לפני פנייה" : "בעיות שאנחנו פותרים"} items={service.problems} />
            </>
          )}
          {service.serviceHighlights?.length ? (
            <article className="border-t py-6" style={{ borderColor: "var(--border)" }}>
              <h2 className="text-2xl font-semibold text-white">נקודות שחשוב להבין</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {service.serviceHighlights.map((highlight) => {
                  const content = (
                    <>
                      <h3 className="text-xl font-semibold text-white">{highlight.title}</h3>
                      <p className="mt-2 text-base leading-7 text-zinc-400">{highlight.text}</p>
                    </>
                  );

                  const primaryHref = highlight.href || highlight.externalHref;
                  const isExternalPrimary = !highlight.href && Boolean(highlight.externalHref);

                  return primaryHref ? (
                    <div className="border-t py-4" key={highlight.title} style={{ borderColor: "var(--border)" }}>
                      {isExternalPrimary ? (
                        <a className="block transition hover:text-sky-200" href={primaryHref} rel="noopener noreferrer" target="_blank">{content}</a>
                      ) : (
                        <Link className="block transition hover:text-sky-200" href={primaryHref}>{content}</Link>
                      )}
                      {highlight.externalHref ? (
                        <a aria-label={`לפתוח את ${highlight.title} באתר החיצוני`} className="mt-4 inline-flex text-sm font-semibold text-sky-300 underline-offset-4 transition hover:underline" href={highlight.externalHref} rel="noopener noreferrer" target="_blank">
                          לפתוח את {highlight.title}
                        </a>
                      ) : null}
                    </div>
                  ) : (
                    <div className="border-t py-4" key={highlight.title} style={{ borderColor: "var(--border)" }}>
                      {content}
                    </div>
                  );
                })}
              </div>
            </article>
          ) : null}
          {isMobileAppService ? <MobileAppEngagement /> : null}
          {service.slug === "web-development" ? (
            <article className="space-y-4 border-t py-6 text-lg leading-8 text-zinc-300" style={{ borderColor: "var(--border)" }}>
              <h2 className="text-2xl font-semibold text-white">בניית פורטל על בסיס אתר שכבר עובד</h2>
              <p><Link className="editorial-link" href="/blog/web-systems-service-guide#portal-briefs">דפי אפיון לפורטל לקוחות, עובדים ומידע</Link> זמינים להורדה חינם. בחרו פעולה אחת שהיום דורשת פנייה לצוות, ורשמו כיצד תבדקו שהלקוח או העובד יכולים לבצע אותה בעצמם.</p>
              <p>אם הלקוחות מתקשרים כדי לברר סטטוס או לבקש מסמך, לא בהכרח צריך להחליף את האתר. בודקים אם אפשר להשאיר את עמודי השירות הקיימים ולהוסיף אזור אישי שמציג לכל לקוח רק את המידע שלו.</p>
              <p><strong>מה בודקים באפיון?</strong> מאיזו מערכת מגיע הסטטוס, מי מוסמך לשנות אותו, מה מותר להציג ללקוח ומה נשאר לצוות. אם אין גישה מתאימה למערכת המקור, מציגים את המגבלה ובוחנים חלופה לפני שמתחייבים לחיבור.</p>
              <p><strong>מה בודקים במסירה?</strong> נכנסים בשני חשבונות בדיקה נפרדים, מוודאים שכל לקוח רואה רק את הרשומות שלו ובודקים מה קורה לקריאה פתוחה כשעובד עובר תפקיד. מסכמים גם מי ינהל משתמשים, גיבויים ותחזוקה לאחר ההשקה.</p>
            </article>
          ) : null}
          {isAiSearchVisibilityService ? (
            <article className="space-y-4 border-t py-6 text-lg leading-8 text-zinc-300" style={{ borderColor: "var(--border)" }}>
              <h2 className="text-2xl font-semibold text-white">איך בוחרים ספק שירותי GEO ומה מבקשים לראות בדוח?</h2>
              <p>בקשו לראות שאלה של לקוח, תשובה שנבדקה, מקור ותיקון שאפשר לבצע. למשל, מי שמחפש ״חנות שמציעה איסוף עצמי ביום שישי״ צריך לדעת מאיזה סניף ומתי. אם עמוד הסניף אומר דבר אחד והקופה אומרת דבר אחר, מתחילים בבירור מול העסק ובעדכון שני המקומות.</p>
              <ol className="list-decimal space-y-2 ps-6">
                <li><strong>לפני השינוי:</strong> מתעדים את השאלה, השפה, מועד הבדיקה, המערכת שנבדקה ומהיכן הגיע המידע, אם הוצג מקור.</li>
                <li><strong>באתר:</strong> מאמתים את הפרטים ומתקנים את העמוד שהלקוח יכול לפעול ממנו. בודקים גם אם אפשר להגיע אליו מקישור ציבורי.</li>
                <li><strong>אחרי השינוי:</strong> חוזרים על מדגם השאלות. מפרידים בין אזכור של העסק, קישור לאתר, ביקור מזוהה ופנייה שקיבל הצוות. תשובות יכולות להשתנות גם בלי שינוי באתר.</li>
              </ol>
              <p>כשאין מקור הפניה מזוהה, אפשר לשאול את הפונה איך הגיע ולתעד את התשובה בנפרד. לא מייחסים כל כניסה ישירה ל־AI. להמשך: <Link className="editorial-link" href="/services/seo-digital-marketing">קידום אורגני</Link> או <Link className="editorial-link" href="/blog/ecommerce-seo-checklist">אבחון חנות קיימת</Link>.</p>
            </article>
          ) : null}
          {service.slug === "seo-digital-marketing" || service.slug === "ecommerce" ? (
            <article className="space-y-4 border-t py-6 text-lg leading-8 text-zinc-300" style={{ borderColor: "var(--border)" }}>
              {service.slug === "ecommerce" ? (
                <>
                  <h2 className="text-2xl font-semibold text-white">החנות כבר באוויר, מאיפה מתחילים לשפר?</h2>
                  <p>לפני שמחליפים פלטפורמה, בודקים מסלול קנייה אחד בטלפון. נתחיל בקטגוריה, נעבור בין מידות וצבעים ונבדוק אם המחיר והמלאי נשארים נכונים גם בסל. כך אפשר להפריד בין תקלה בחנות לבין מחסור בתנועה מתאימה.</p>
                </>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold text-white">קידום חנויות וירטואליות לפי חיפושים והזמנות</h2>
                  <p>מתחילים בקטגוריה חשובה לעסק ובודקים לאן מגיעים המחפשים בפועל. אם הם נוחתים על דגם שאזל, בוחנים את הקישורים לחלופות זמינות. אם הם מגיעים לקופה ונעצרים, בודקים את עלות המשלוח ואת תהליך התשלום לפני שמשקיעים בעוד תוכן.</p>
                </>
              )}
              <Link className="editorial-link" href="/blog/ecommerce-seo-checklist">למדריך ולגיליון בדיקת החנות בחינם</Link>
            </article>
          ) : null}
          {isAutomationService ? <AutomationEngagement /> : null}
          {isChatGptDataService ? (
            <article className="border-t py-6" style={{ borderColor: "var(--border)" }}>
              <h2 className="text-2xl font-semibold text-white">מהשאלה העסקית אל מקור הנתון</h2>
              <p className="mt-4 max-w-4xl text-lg leading-8 text-zinc-300">כאן מתכננים את חוויית השיחה: מי שואל, מה הוא רשאי לראות, איזו תקופה נבדקת ואיך מציגים מקור ותאריך עדכון. אם מקור הנתונים עדיין אינו מחובר, מתחילים ב<Link className="editorial-link" href="/services/business-systems-chatgpt-integration">בדיקת חיבור המערכות ל־ChatGPT</Link>. תשובה חסרה או מקור שאינו זמין צריכים להיות גלויים למשתמש, ולא להפוך לניחוש שנראה כמו עובדה.</p>
              <p className="mt-4"><a className="editorial-link" href="https://talktodata.navines.com" rel="noopener noreferrer" target="_blank">היכרות עם TalkToData באתר המוצר</a></p>
            </article>
          ) : null}
          {service.relatedArticles?.length ? (
            <article className="border-t py-6" style={{ borderColor: "var(--border)" }}>
              <h2 className="text-2xl font-semibold text-white">מדריכים קשורים</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {service.relatedArticles.map((article) => (
                  <Link className="block border-t py-4 transition hover:text-glowred" href={article.href} key={article.href} style={{ borderColor: "var(--border)" }}>
                    <h3 className="text-xl font-semibold text-white">{article.title}</h3>
                    <p className="mt-2 text-base leading-7 text-zinc-400">{article.text}</p>
                  </Link>
                ))}
              </div>
            </article>
          ) : null}
          {isAccountHackRecoveryService ? <AccountHackGuidance /> : null}
          {isDueDiligenceService ? <DueDiligenceGuidance /> : null}
          {isAppraisalService ? <AppraisalGuidance /> : null}
          {isBrowserExtensionService ? <BrowserExtensionGuidance /> : null}
          {isLegalTechnologyService ? <LegalTechnologyGuidance /> : null}
          {isTrafficLawService ? <TrafficLawGuidance /> : null}
          <article className="border-t py-6" id={isAppraisalService ? "appraisal-process" : undefined} style={{ borderColor: "var(--border)" }}>
            <h2 className="text-2xl font-semibold text-white">תהליך עבודה</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {(service.processSteps || [
                { title: "שיחת אפיון", text: "מבינים את העסק, הבעיה, המערכות הקיימות והמטרה העסקית." },
                { title: "מיפוי מצב קיים", text: "בודקים מה עובד היום, איפה יש חיכוך ומה צריך להשתנות." },
                { title: "תכנון פתרון", text: "מגדירים פתרון מדורג שאפשר לבנות, לבדוק ולשפר בלי עומס מיותר." },
                { title: "פיתוח וביצוע", text: "בונים את האתר, המערכת, האוטומציה או החיבור לפי הצורך." },
                { title: "בדיקות ושיפור", text: "בודקים מובייל, ביצועים, טפסים, הרשאות, נתונים וחוויית משתמש." },
                { title: "השקה וליווי", text: "מעלים לאוויר, עוקבים אחרי שימוש וממשיכים לשפר לפי נתונים." },
              ]).map((step, index) => (
                <div className="border-t py-4" key={step.title} style={{ borderColor: "var(--border)" }}>
                  <span className="text-sm font-semibold text-glowred">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{step.text}</p>
                </div>
              ))}
            </div>
          </article>
          <article className="border-t py-6" style={{ borderColor: "var(--border)" }}>
            <h2 className="text-2xl font-semibold text-white">שאלות נפוצות</h2>
            <div className="mt-5 grid gap-3">
              {service.faqs.map((faq) => (
                <details className="border-t py-4" key={faq.question} style={{ borderColor: "var(--border)" }}>
                  <summary className="cursor-pointer font-semibold text-silver">{faq.question}</summary>
                  <p className="mt-3 leading-7 text-zinc-400">{faq.answer}</p>
                </details>
              ))}
            </div>
          </article>
        </div>
      </Section>
      {contact ? (
        <CTA title={contact.title} text={contact.text} whatsappHref={contactWhatsappHref} whatsappLabel={contact.whatsappLabel} secondaryHref={contactEmailHref} secondaryLabel="שלחו לנו פרטים במייל" />
      ) : isAiSearchVisibilityService ? (
        <CTA
          title="מה הלקוחות שואלים לפני שהם בוחרים בכם?"
          text="שלחו כתובת ציבורית של עמוד אחד ושאלה שלקוחות שואלים אתכם. בשיחת היכרות ללא עלות נבחן מה אפשר להבין מהעמוד ואיזה פרט חסר כדי לפנות אליכם."
          whatsappHref={`${site.whatsappHref}?text=${encodeURIComponent("שלום, אשמח לבדוק נראות במנועי AI. כתובת האתר והשאלה שמעניינת את הלקוחות שלנו: ")}`}
          secondaryHref={`${site.emailHref}?subject=${encodeURIComponent("ייעוץ בנושא נראות בחיפוש מבוסס AI")}`}
          secondaryLabel="שלחו שאלה במייל"
        />
      ) : isAutomationService ? (
        <CTA
          title="איזו משימה חוזרת גוזלת לכם זמן?"
          text="בשיחת היכרות ללא עלות נבחן פעולה אחת, את המערכות המעורבות ואת הבדיקות שצריכות להישאר בידי הצוות. אפשר להתחיל בתיאור קצר, בלי גישה למערכות."
          whatsappHref={`${site.whatsappHref}?text=${encodeURIComponent("שלום, אשמח לייעוץ על אוטומציה בעסק. המשימה שחוזרת אצלנו היא: ")}`}
          secondaryHref="/blog/business-automation-start#automation-calculator"
          secondaryLabel="לחישוב הזמן שיכול להתפנות"
        />
      ) : <CTA
        title={isMusicDistributionService ? "יש לכם שיר מוכן או קטלוג שצריך לעשות בו סדר?" : isRobloxExperienceService ? "יש לכם רעיון למשחק או לעולם מותג ברובלוקס?" : isAutonomousSeoService ? "רוצים להפוך את ה־SEO מלוח דוחות ללופ אוטונומי מבוקר?" : isAiAgentsService ? "רוצים לבנות סוכן AI ממוקד לעבודה השוטפת?" : isBusinessSystemsChatGptService ? "רוצים לשאול את המערכות שלכם שאלה רגילה ולקבל תשובה ברורה?" : isAiChatService ? "רוצים צ׳ט AI כזה באתר שלכם?" : isTechnicalSupportService ? "צריכים תמיכה טכנית עכשיו?" : isAccountHackRecoveryService ? "פרצו לכם לחשבון או לנכס דיגיטלי?" : isDueDiligenceService ? "לפני שאתם חותמים, רוצים לבדוק את התמונה הדיגיטלית?" : isAppraisalService ? "צריכים חוות דעת שמאית מסודרת?" : isLegalTechnologyService ? "קבלו הכוונה כללית לבחירת משרד" : isTrafficLawService ? "קבלו הכוונה כללית לבחירת עורך דין" : isAmazonSeoWebsiteService ? "יש לכם מוצרים פעילים ב אמזון?" : isBrowserExtensionService ? "יש לכם רעיון לתוסף? בואו נהפוך אותו לכלי אמיתי" : isChatGptDataService ? "רוצים לדבר עם הנתונים של העסק שלכם דרך ChatGPT?" : `רוצים לבדוק אם ${service.title} מתאים לעסק שלכם?`}
        text={isMusicDistributionService ? "שלחו לנו מה כבר מוכן: שיר, עטיפה, שם אמן, תאריך רצוי וקישורים קיימים. נבדוק מה חסר לפני הפצה, אילו פרופילים צריך לסדר ואיך לבנות השקה מקצועית בלי להבטיח השמעות או הכנסה." : isRobloxExperienceService ? "ספרו לנו מי המותג, למי המשחק מיועד ומה הייתם רוצים שהשחקן ירגיש או יעשה. נבדוק אם נכון להתחיל בעולם קטן, אירוע או משחק רחב יותר, בלי להבטיח תנועה או ויראליות." : isAutonomousSeoService ? "שלחו את כתובת האתר וציינו אם קיימות גישות ל־Search Console, ל־GA4, לקוד ולאחסון. נגדיר התחלה בקריאה בלבד, בדיקות חובה ורמת אוטונומיה לפני שמאפשרים שינוי, דיפלוי או טיפול בלוגים." : isAiAgentsService ? "שלחו לנו את המטרה, שמות המערכות והמשימה החוזרת. נגדיר לסוכן מקורות, כלים והרשאות, נתחיל מתרחיש קטן ונוסיף אוטונומיה רק אחרי בדיקה, לוגים ובקרת אדם." : isBusinessSystemsChatGptService ? "שלחו לנו את שמות המערכות, למשל Morning, Green Invoice, Priority או קו מערכות, ואת שלוש השאלות שהכי קשה לענות עליהן היום. נבדוק API, הרשאות ואיכות נתונים ונציע חיבור ראשון קטן, שימושי ובטוח." : isAiChatService ? "דברו איתנו בוואטסאפ. שלחו כתובת אתר או תיאור קצר של העסק, ונבדוק איזה צ׳ט קצר, ברור ומדויק יכול לעזור לגולשים שלכם." : isTechnicalSupportService ? "שלחו הודעה בוואטסאפ עם התקלה, מה הפסיק לעבוד ומה דחוף. נבדוק אם אפשר לעזור מרחוק או אם נדרשת הגעה לפי צורך." : isAccountHackRecoveryService ? "שלחו הודעה קצרה עם מה קרה, באיזה חשבון מדובר, האם עדיין יש גישה למייל או לטלפון, וצילום מסך אם יש. לא נבטיח תוצאה, אבל נעזור להבין את המצב ולפעול נכון." : isDueDiligenceService ? "שלחו לנו איזה עסק, אתר, חנות או פעילות אתם בודקים, ומה כבר קיבלתם מהמוכר. נבנה רשימת בדיקות ושאלות שיעזרו לכם להבין את התמונה הדיגיטלית לפני החלטה." : isAppraisalService ? "שלחו לנו בוואטסאפ מה סוג האירוע ומתי הוא קרה: רכב, רכוש או חקלאות. בפנייה הראשונה אל תשלחו מסמכים רגישים; נבין את הצורך ונכוון איך להעביר חומר בצורה מסודרת." : isLegalTechnologyService || isTrafficLawService ? "אפשר לכתוב לנו רק את נושא הפנייה הכללי, בלי מסמכים ובלי מידע רגיש. נביא נס אינה משרד עורכי דין, אינה קשורה מסחרית למשרד מסוים ואינה מבטיחה התאמה, מחיר או תוצאה." : isAmazonSeoWebsiteService ? "שלחו לנו כמה קישורים למוצרים, ספרו באיזו מדינה אתם מוכרים, ונבדוק איך אפשר לבנות סביבם אתר חזק, עשיר ומוכן לצמיחה מחוץ ל אמזון." : isBrowserExtensionService ? "שלחו לנו בוואטסאפ הסבר קצר על הרעיון, למי הוא מיועד ואיזו פעולה הוא אמור לחסוך. נבדוק אם נכון להתחיל בגרסה פשוטה, אילו הרשאות נדרשות ואיך להפוך את זה לתוסף ברור ובטוח." : isChatGptDataService ? "שלחו לנו איזו מערכת יש לכם ונבדוק איך אפשר לחבר אותה: שופיפיי, ווקומרס, אמזון, איביי, CRM, ERP, גוגל אנליטיקס, מלאי, הזמנות או מערכת פנימית. לא בטוחים אם זה אפשרי? כתבו לנו ונכוון אתכם." : "כתבו לנו בוואטסאפ מה קיים אצלכם היום ומה הייתם רוצים לשפר. נחזור עם כיוון פשוט, ברור ומעשי."}
      />}
    </>
  );
}

function MobileAppEngagement() {
  return (
    <article className="border-t py-6" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-2xl font-semibold text-white">מה כוללת העבודה על האפליקציה שלכם?</h2>
      <div className="mt-4 max-w-4xl space-y-4 text-lg leading-8 text-zinc-300">
        <p>נביא נס מתחילה באפיון של המשתמש, הפעולה המרכזית והמידע שצריך לעבור למערכת העסקית. משם מגדירים גרסה ראשונה, מסכים, הרשאות וחיבורים. הפלטפורמות, ההגשה לחנויות והתחזוקה נכללות בהיקף שסוכם, ולא מובטחות כחבילה זהה לכל פרויקט.</p>
        <h3 className="text-xl font-semibold text-white">אפליקציית לקוחות או כלי לצוות?</h3>
        <p>באפליקציית לקוחות הדגש יכול להיות על הזמנה, אזור אישי ומעקב. בכלי לצוות הדגש יכול להיות על משימות, דיווח שטח והרשאות. בשני המקרים צריך לוודא שהמידע מגיע ליעד ושיש מענה לתקלה או לחוסר חיבור. אלו תרחישי אפיון אפשריים, לא הבטחה שכל יכולת מתאימה לכל עסק.</p>
        <h3 className="text-xl font-semibold text-white">החיבור למערכות הוא חלק מהאפיון</h3>
        <p>אם יש אתר, מלאי או מערכת ניהול לקוחות, בודקים <Link className="editorial-link" href="/services/api-integrations">חיבורי API והרשאות</Link> לפני שמתחייבים לפעולות. כאשר חסרה סביבת ניהול מתאימה, אפשר לבחון <Link className="editorial-link" href="/services/web-development">פיתוח מערכת עסקית</Link> לצד האפליקציה.</p>
        <h3 className="text-xl font-semibold text-white">מה להכין לשיחת היכרות?</h3>
        <ul className="list-disc space-y-2 ps-6">
          <li>תיאור קצר של הבעיה ומי אמור להשתמש באפליקציה.</li>
          <li>פעולה אחת שחשוב להשלים ודרך העבודה הקיימת כיום.</li>
          <li>שמות המערכות שצריך לחבר והאדם שמנהל אותן, בלי סיסמאות.</li>
          <li>אילוצי זמן, תקציב ופלטפורמות, אם כבר הוגדרו.</li>
        </ul>
        <p>לא חייבים להגיע עם מסמך טכני. ב<Link className="editorial-link" href="/blog/mobile-app-service-guide">מדריך לבניית אפליקציה לעסק</Link> תמצאו שאלות שיעזרו להשוות בין אפליקציה, PWA ואתר מובייל ולמנוע פיתוח מיותר.</p>
      </div>
    </article>
  );
}

function AutomationEngagement() {
  return (
    <article className="border-t py-6" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-2xl font-semibold text-white">מה מגדירים לפני שבונים אוטומציה עסקית?</h2>
      <div className="mt-4 max-w-4xl space-y-4 text-lg leading-8 text-zinc-300">
        <p>בוחרים יחד תהליך אחד ומגדירים מה מפעיל אותו, אילו נתונים עוברים, מי מקבל את התוצאה ומה דורש אישור. בודקים אם מספיקים כללים קבועים או אם נדרש AI לקריאת טקסט וסיכום. ההצעה מבוססת על הגישה למערכות והיקף שנבדק, לא על הבטחה לחיבור לכל תוכנה.</p>
        <h3 className="text-xl font-semibold text-white">שלושה כיוונים לתהליך ראשון</h3>
        <ul className="list-disc space-y-2 ps-6">
          <li>פנייה חדשה: איסוף המידע, שיוך לאחראי ופתיחת משימה. הודעה חסרה עוברת לטיפול ולא נעלמת.</li>
          <li>מסמך שהתקבל: <Link className="editorial-link" href="/blog/ai-invoice-scanning-and-filtering">חילוץ נתונים וסינון חשבוניות עם AI</Link>, בדיקה ואישור לפני העברה למערכת.</li>
          <li>סיכום לצוות: איסוף נתונים מורשים והכנת דוח או טיוטה. לשאלות המשך בודקים <Link className="editorial-link" href="/services/business-systems-chatgpt-integration">חיבור נתוני המערכות ל־ChatGPT</Link>.</li>
        </ul>
        <h3 className="text-xl font-semibold text-white">איך בוחרים בין שני תהליכים?</h3>
        <p>השוו למשל בין שיוך פניות לנציגים לבין מיון חשבוניות. מדדו בכל תהליך כמה זמן מוקדש לעבודה חוזרת וכמה לבדיקה מקצועית שתישאר גם אחרי הפיתוח. <Link className="editorial-link" href="/blog/business-automation-start#automation-calculator">מחשבון הזמן לאוטומציה עסקית</Link> יעזור להעריך מה באמת יתפנה לצוות.</p>
        <h3 className="text-xl font-semibold text-white">מה קורה אחרי הפיתוח?</h3>
        <p>בודקים גם כפילויות, הרשאות שנפסקו ומערכת שאינה זמינה. מגדירים תיעוד, אחריות לטיפול בכשל ודרך לעצור או להחזיר שלב לטיפול ידני. בוחנים את זמן הטיפול והתיקונים מול המצב הקודם לפני שמרחיבים את התהליך.</p>
        <h3 className="text-xl font-semibold text-white">מה מסכמים לקראת מסירת התהליך?</h3>
        <ul className="list-disc space-y-2 ps-6">
          <li>תרחיש העבודה שאושר, המערכות הכלולות ומה נשאר מחוץ להיקף.</li>
          <li>תוצאות בדיקת הפיילוט, תנאי עצירה ואחראי לטיפול בחריגים.</li>
          <li>הנחיות לצוות, הרשאות גישה ועלויות כלים ותחזוקה לפי ההצעה שסוכמה.</li>
        </ul>
        <p>הרחבה לתהליך נוסף נקבעת בנפרד. אין התחייבות לחיסכון קבוע או לאפס טעויות; בודקים את התועלת והעלות בפועל.</p>
        <h3 className="text-xl font-semibold text-white">מה לשלוח כדי להתחיל?</h3>
        <p>תארו פעולה חוזרת, כמה פעמים היא מתרחשת, מי מטפל בה ובאילו מערכות. אין צורך לצרף פרטי לקוחות או סיסמאות. לעבודה עם כמה תיקי לקוח ראו <Link className="editorial-link" href="/solutions/accountants">אוטומציה למשרדי רואי חשבון והנהלת חשבונות</Link>.</p>
      </div>
    </article>
  );
}

function GlobalBrandServiceContent({ service }: { service: (typeof services)[number] }) {
  const audiences = [
    {
      title: "חברה מקומית שרוצה להתחיל לעבוד בעולם",
      text: "יצרן, מותג צרכני, חברת תוכנה או שירותים שמבקשים לפנות למפיצים, יבואנים, רשתות ושותפים במדינות חדשות.",
    },
    {
      title: "חברה קיימת שצריכה חידוש וסדר",
      text: "כאשר האתר מיושן, המידע מפוזר בין מסמכים ופלטפורמות, או שאין מקור רשמי אחד שמייצג את היקף הפעילות.",
    },
    {
      title: "מותג שמוכר דרך אמזון, חנויות או מפיצים",
      text: "כאשר המכירה מתבצעת מחוץ לאתר, אבל צריך להסביר מי עומד מאחורי המותג ולחבר בין מוצרים לערוצים הרשמיים.",
    },
    {
      title: "חברה שפועלת מול גופים ופלטפורמות",
      text: "מרקטפלייסים, חברות שילוח, בנקים, ספקי תשלום, קמעונאים וגורמי ציות שצריכים לבדוק מידע עקבי ומתועד.",
    },
  ];

  const platformLayers = [
    {
      title: "זהות תאגידית רשמית",
      text: "שם החברה והמותג, מספר חברה, הנהלה, אנשי קשר, חזון, פעילות, מבנה מותגים, מדינות וקישורים לנכסים הרשמיים.",
    },
    {
      title: "מרכז מותג ומוצרים",
      text: "קטגוריות, מוצרים, גלריות רשמיות, נתוני מוצר, חומרים, אריזה, הוראות, גרסאות וגבולות ברורים לטענות שיווקיות.",
    },
    {
      title: "מסלולי שותפות B2B",
      text: "סיטונאות, הפצה, רשתות, קמעונאים, איקומרס, מרקטפלייסים, Hospitality, חברות, מדיה ושותפויות אסטרטגיות.",
    },
    {
      title: "שווקים גלובליים",
      text: "עמודי יבשות ומדינות, שפות, נקודות מכירה, מפיצים, שותפים, ערוצים רשמיים והזדמנויות שעדיין פתוחות.",
    },
    {
      title: "מערכת פניות עסקית",
      text: "טופס מובנה למדינה, סוג עסק, תפקיד, שוק יעד, ערוץ מכירה, תחום עניין, היקף משוער ותקופת השקה.",
    },
    {
      title: "מרכז ידע",
      text: "מאמרים, מדריכים, שאלות נפוצות, משאבים, checklists, templates, מחקר, Academy, Support ו-Partner Success.",
    },
    {
      title: "כלים אינטראקטיביים",
      text: "מחשבונים, בדיקות התאמה, שאלוני מוכנות, כלי תכנון, בדיקות GTIN, תכנון וריאציות ומוכנות למרקטפלייס.",
    },
  ];

  const trafficPoints = [
    "כלי חינמי נותן לקהל מקצועי סיבה שימושית להגיע לאתר.",
    "מדריך מקצועי עונה על שאלה שמחפשים במנועי חיפוש ובמערכות AI.",
    "דף שוק מתאים לחיפוש לפי מדינה ומעניק הקשר מקומי.",
    "משאב להורדה או להדפסה עוזר לשותף להתכונן לשיחה.",
    "שאלון התאמה מסנן פניות ומוסיף הקשר לפני שהצוות חוזר.",
    "Academy, Support ו-Research מחזקים אמון לפני ואחרי התקשרות.",
  ];

  const trustPoints = [
    "שם חברה, מספר חברה, כתובת ופרטי קשר עקביים",
    "אנשי קשר ותפקידים לצד ערוצים רשמיים",
    "מידע עדכני על מוצרים, שווקים ונקודות מכירה",
    "מדיניות, תנאי שימוש, פרטיות ונגישות",
    "תיעוד מקורות, גבולות לטענות ותאריכי עדכון",
    "הפרדה בין עובדות, הערכות ותוכניות עתידיות",
  ];

  const deliverables = [
    "אתר תאגידי בינלאומי",
    "מרכז מותג וקטלוג שאינו חנות",
    "עמודי מוצרים, שירותים ושווקים",
    "עמודי שותפים ו-Where to Buy",
    "Official Channels וטופסי B2B",
    "כלי תכנון ומרכז משאבים",
    "Academy, מרכז תמיכה ו-Insights",
    "Research וספריית מסמכים ציבורית",
    "מספר שפות, hreflang ו-structured data",
    "sitemap, SEO טכני ו-analytics",
    "חיבורי CRM ואוטומציות כאשר נדרש",
    "תהליך תחזוקה ועדכון",
  ];

  return (
    <>
      <Section eyebrow={service.eyebrow} title={service.heroTitle || service.title} titleAs="h1" className="pb-8">
        <p className="max-w-4xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>{service.summary}</p>
        <p className="mt-4 max-w-4xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>
          השירות מתאים גם לחברה קיימת שהנוכחות שלה מפוזרת או מיושנת, וגם למותג ישראלי שרוצה להתחיל לפנות למפיצים, רשתות, מרקטפלייסים ושותפים מחוץ לישראל.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="btn-primary" href={site.whatsappHref} rel="noopener noreferrer" target="_blank">
            דברו איתנו על הפיכת המותג לגלובלי
          </a>
          <a aria-label="צפייה בפרויקט Bumpers Comfort Ltd החי, נפתח בחלון חדש" className="btn-secondary" href="https://www.bumperscomfortltd.com/" rel="noopener noreferrer" target="_blank">
            לצפייה בפרויקט Bumpers החי
          </a>
        </div>
        <p className="mt-5 border-r-2 pr-4 text-sm font-medium" style={{ borderColor: "var(--primary)", color: "var(--text-soft)" }}>
          מתכנון זהות ומבנה המידע ועד פיתוח, תוכן, כלים, שפות, SEO והשקה.
        </p>
      </Section>

      <Section eyebrow="התאמה" title="למי מתאימה פלטפורמת מותג גלובלית?" className="py-8 lg:py-12">
        <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
          {audiences.map((audience) => (
            <article className="border-t pt-5" key={audience.title} style={{ borderColor: "var(--border)" }}>
              <h2 className="text-2xl font-semibold">{audience.title}</h2>
              <p className="mt-3 text-base leading-7" style={{ color: "var(--text-muted)" }}>{audience.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-4xl border-r-2 pr-4 text-base leading-7" style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }}>
          האתר אינו מבטיח קבלה או אישור על ידי גוף כלשהו. הוא מסייע להציג זהות, בעלות, ערוצים, מידע ומסמכים בצורה רשמית ועקבית יותר.
        </p>
      </Section>

      <Section eyebrow="שכבות הפלטפורמה" title="הרבה מעבר לעמוד בית וכמה תמונות" className="py-8 lg:py-12">
        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {platformLayers.map((layer, index) => (
            <article className="grid gap-3 py-5 md:grid-cols-[4rem_0.7fr_1.3fr] md:items-start" key={layer.title} style={{ borderColor: "var(--border)" }}>
              <span className="english-tech text-sm font-semibold text-glowred">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="text-2xl font-semibold">{layer.title}</h2>
              <p className="text-base leading-7" style={{ color: "var(--text-muted)" }}>{layer.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-base leading-7" style={{ color: "var(--text-soft)" }}>
          כל כלי נבנה סביב החלטה עסקית אמיתית, ולא רק כדי להציג אנימציה באתר. חיבור CRM או אוטומציה מוגדר רק כאשר הוא נדרש ונכלל בהיקף העבודה.
        </p>
      </Section>

      <Section eyebrow="תנועה ופניות" title="לא מחכים שהגולש יקרא עמוד אודות ויעזוב" className="py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="max-w-3xl text-lg leading-8" style={{ color: "var(--text-muted)" }}>
              תוכן וכלים יוצרים נקודות כניסה שימושיות לאתר. המטרה היא לא להעמיס עמודים, אלא לענות על שאלות אמיתיות של מפיץ, קניין, מנהל מרקטפלייס או שותף לפני שהוא פונה.
            </p>
            <ul className="mt-6 grid gap-3">
              {trafficPoints.map((item) => <li className="border-r pr-4 text-base leading-7" key={item} style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }}>{item}</li>)}
            </ul>
          </div>
          <aside className="border-y py-6" style={{ borderColor: "var(--border)" }}>
            <h2 className="text-2xl font-semibold">מה אפשר לצפות ממנו?</h2>
            <p className="mt-3 text-base leading-7" style={{ color: "var(--text-muted)" }}>
              השכבות האלה יוצרות יותר נקודות כניסה שימושיות לאתר ומגדילות את הסיכוי שמבקר רלוונטי יבין את החברה וימשיך לפנייה.
            </p>
            <p className="mt-4 text-sm leading-6" style={{ color: "var(--text-soft)" }}>
              אין הבטחה לכמות תנועה, למספר לידים, לדירוג בגוגל, לקישורים חיצוניים או למכירות.
            </p>
          </aside>
        </div>
      </Section>

      <Section eyebrow="רשמיות ואמון" title="כשהמידע מסודר, קל יותר לבדוק מי עומד מאחורי המותג" className="py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-lg leading-8" style={{ color: "var(--text-muted)" }}>
              כאשר פלטפורמה, מפיץ או שותף בודקים את החברה, הם מקבלים מקור ציבורי מסודר שאפשר להשוות מול מסמכים, ערוצי מכירה ופרטי קשר.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {trustPoints.map((item) => <li className="border-t pt-3 text-base leading-7" key={item} style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>{item}</li>)}
            </ul>
          </div>
          <aside className="border-r-2 pr-5" style={{ borderColor: "var(--primary)" }}>
            <h2 className="text-2xl font-semibold">גבול חשוב</h2>
            <p className="mt-3 text-base leading-7" style={{ color: "var(--text-muted)" }}>
              הפלטפורמה אינה תחליף למסמכי חברה, ייעוץ משפטי, רישוי, בדיקות רגולטוריות או מסמכים שהגוף המבקש דורש. היא מספקת מקור רשמי שניתן להפנות אליו ומחזקת את היכולת להציג מידע עקבי.
            </p>
          </aside>
        </div>
      </Section>

      <Section eyebrow="שני מסלולים" title="אפשר להתחיל משני מקומות שונים" className="py-8 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-2">
          <article className="border-t pt-5" style={{ borderColor: "var(--border)" }}>
            <h2 className="text-3xl font-semibold">חידוש חברה קיימת</h2>
            <p className="mt-3 text-base leading-7" style={{ color: "var(--text-muted)" }}>
              מתאים כשכבר קיימים אתר, מסמכים וערוצי מכירה, אבל המידע מפוזר, העיצוב מיושן או שאין שפה תאגידית ומקור רשמי אחד.
            </p>
            <p className="mt-4 text-sm font-semibold text-glowred">Audit · מיפוי נכסים · איחוד מידע · תיקון סתירות · ארכיטקטורה · מעבר הדרגתי</p>
          </article>
          <article className="border-t pt-5" style={{ borderColor: "var(--border)" }}>
            <h2 className="text-3xl font-semibold">בניית נוכחות גלובלית מאפס</h2>
            <p className="mt-3 text-base leading-7" style={{ color: "var(--text-muted)" }}>
              מתאים לחברה שפועלת בעיקר בישראל, יש לה מוצר או שירות שאפשר להציע בעולם, אך עדיין אין תשתית לשותפים, מפיצים, שפות או פנייה עסקית.
            </p>
            <p className="mt-4 text-sm font-semibold text-glowred">שווקים · קהלים · מסלולי שותפות · מקור נתונים · תוכן · כלים · שפות · השקה</p>
          </article>
        </div>
      </Section>

      <Section eyebrow="פרויקט חי של נביא נס" title="Bumpers: מחנות ישראלית ו־Club ועד פלטפורמת שותפים גלובלית" className="py-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-lg leading-8" style={{ color: "var(--text-muted)" }}>
              נביא נס מפתחת עבור Bumpers נכסים דיגיטליים שונים שעובדים יחד: אתר מסחר ישראלי לציבור, Bumpers Club כאזור נפרד לחברי המותג, ופלטפורמה תאגידית ו־B2B בינלאומית שמציגה את החברה, המותג, השווקים וערוצי השותפות במקום רשמי אחד.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "אתר תאגידי שאינו מעבד הזמנות צרכניות",
                "הפניה לערוצי קנייה רשמיים ונפרדים",
                "חנות ישראלית לקהל הצרכני ו־Club נפרד לחברי המותג",
                "מסלולי wholesale, distribution, retail, marketplaces, hospitality, corporate ו-media",
                "טופס פנייה עסקי שמסווג שוק, ערוץ והזדמנות",
                "עמודי שווקים, משאבים, Academy, Support, Research, Partner Success ו-Insights",
                "עשרה כלי תכנון עסקיים וגרסאות ב-14 שפות",
              ].map((item) => <li className="border-t pt-3 text-base leading-7" key={item} style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>{item}</li>)}
            </ul>
            <p className="mt-5 text-sm leading-6" style={{ color: "var(--text-soft)" }}>
              התיאור מתייחס רק למבנה הציבורי שניתן לראות באתרים החיים ואינו טענה לתוצאה מסחרית.
            </p>
            <p className="mt-3 text-sm leading-6" style={{ color: "var(--text-soft)" }}>
              האתרים והמותג שייכים ל־Bumpers. הפרויקטים מוצגים כדוגמה לעבודת הדיגיטל והפיתוח של נביא נס; מידע פנימי, נתוני מכירות ויכולות שאינן מיועדות לפרסום אינם מוצגים כאן.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a aria-label="צפייה באתר Bumpers Comfort Ltd החי, נפתח בחלון חדש" className="btn-secondary" href="https://www.bumperscomfortltd.com/" rel="noopener noreferrer" target="_blank">לצפייה בפרויקט החי</a>
              <a aria-label="צפייה באתר Bumpers ישראל, נפתח בחלון חדש" className="btn-secondary" href="https://www.bumpersisrael.com/" rel="noopener noreferrer" target="_blank">לאתר Bumpers ישראל</a>
              <a aria-label="צפייה ב־Bumpers Club, נפתח בחלון חדש" className="btn-secondary" href="https://club.bumpersisrael.com/" rel="noopener noreferrer" target="_blank">ל־Bumpers Club</a>
              <a className="btn-primary" href={site.whatsappHref} rel="noopener noreferrer" target="_blank">דברו איתנו על פלטפורמה דומה</a>
            </div>
          </div>
          <div aria-label="תצוגת פרויקט Bumpers Comfort Ltd" className="overflow-hidden rounded-lg border shadow-sm" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
            <div className="flex items-center justify-between border-b px-4 py-3" style={{ borderColor: "var(--border)", background: "var(--surface-soft)" }}>
              <span className="english-tech text-xs font-semibold" style={{ color: "var(--text-soft)" }}>BUMPERSCOMFORTLTD.COM</span>
              <span className="h-2 w-2 rounded-full" style={{ background: "var(--primary)" }} />
            </div>
            <div className="p-6 sm:p-8">
              <p className="english-tech text-xs font-semibold text-glowred">GLOBAL CORPORATE & B2B PLATFORM</p>
              <h2 className="mt-3 text-3xl font-semibold">Bumpers Comfort Ltd</h2>
              <p className="mt-3 text-base leading-7" style={{ color: "var(--text-muted)" }}>
                תצוגת פרויקט, לצפייה באתר החי.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Company", "Partners", "Markets", "Tools", "Insights", "Official Stores"].map((label) => (
                  <span className="border-t pt-3 text-sm font-semibold" key={label} style={{ borderColor: "var(--border)" }}>{label}</span>
                ))}
              </div>
              <a aria-label="פתיחת אתר Bumpers Comfort Ltd, נפתח בחלון חדש" className="mt-8 inline-flex text-sm font-semibold text-glowred" href="https://www.bumperscomfortltd.com/" rel="noopener noreferrer" target="_blank">
                פתיחת האתר החי
              </a>
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="תהליך עבודה" title="בונים לפי מצב החברה, לא לפי חבילת מדף" className="py-8 lg:py-12">
        <ol className="divide-y" style={{ borderColor: "var(--border)" }}>
          {(service.processSteps || []).map((step, index) => (
            <li className="grid gap-3 py-5 md:grid-cols-[4rem_0.7fr_1.3fr]" key={step.title} style={{ borderColor: "var(--border)" }}>
              <span className="english-tech text-sm font-semibold text-glowred">{String(index + 1).padStart(2, "0")}</span>
              <h2 className="text-xl font-semibold">{step.title}</h2>
              <p className="text-base leading-7" style={{ color: "var(--text-muted)" }}>{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="תוצרים" title="התוצרים נקבעים לפי מה שהחברה באמת צריכה" className="py-8 lg:py-12">
        <ul className="grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {deliverables.map((item) => <li className="border-t pt-3 text-base leading-7" key={item} style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>{item}</li>)}
        </ul>
        <p className="mt-7 max-w-4xl text-base leading-7" style={{ color: "var(--text-soft)" }}>
          לא כל חברה צריכה את כל השכבות ביום הראשון. ניתן להתחיל מליבה רשמית ולהרחיב את הפלטפורמה בהדרגה.
        </p>
      </Section>

      <Section eyebrow="שאלות נפוצות" title="מה חשוב להבין לפני שמתחילים" className="py-8 lg:py-12">
        <div className="divide-y border-y" style={{ borderColor: "var(--border)" }}>
          {service.faqs.map((faq) => (
            <details className="py-4" key={faq.question} style={{ borderColor: "var(--border)" }}>
              <summary className="cursor-pointer text-lg font-semibold">{faq.question}</summary>
              <p className="mt-3 max-w-4xl text-base leading-7" style={{ color: "var(--text-muted)" }}>{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <CTA
        title="רוצים לבנות מקור רשמי למותג, לשווקים ולשותפים שלכם?"
        text="שלחו לנו בוואטסאפ כמה מילים על החברה, היכן אתם פועלים ולאילו שווקים או שותפים אתם רוצים להגיע. נבדוק מה כבר קיים ומה נכון לבנות בשלב הראשון."
      />
    </>
  );
}

function BrowserExtensionExamples() {
  const extensions = [
    {
      name: "CheckLink.ai Trust Toolkit",
      text: "תוסף של אתר CheckLink.ai שמאפשר לפתוח בדיקת קישור מהעמוד הנוכחי, מתפריט הלחיצה הימנית או מכתובת שהמשתמש מזין.",
      why: "בנינו אותו כדי לקצר את הדרך לבדיקת קישור לפני פתיחה או שיתוף.",
      value: "המשתמש בוחר מתי להעביר כתובת לבדיקה באתר CheckLink.ai; התוסף אינו קובע שקישור בטוח.",
      href: "https://chromewebstore.google.com/detail/checklinkai-trust-toolkit/imbcdkdbibdofnhghfbkljgecohhlafc",
    },
    {
      name: "NAVINES NOISE",
      text: "תוסף של NAVINES SEO Lab לבדיקת העמוד הפעיל לפי SEO, תוכן, ביצועים, אמון ונגישות, לאחר שהמשתמש מפעיל סריקה.",
      why: "בנינו אותו כדי לארגן ממצאים וראיות לפי סדר עדיפות בלי להציג ציון כהבטחת דירוג.",
      value: "דוח מקומי עם פעולות לבדיקה ותקציר שאפשר להעביר למפתח או לכלי AI לפי בחירת המשתמש.",
      href: "https://chromewebstore.google.com/detail/navines-noise/nlhpkfadkikhcaplbjeaehkiajhpiigi",
    },
    {
      name: "NAVINES Browser Assistant",
      text: "תוסף של NAVINES AGI Console לשיחה לצד עמוד Chrome שהמשתמש אישר. אפשר לקרוא ולחקור עמודים נתמכים; הגשת טופס סופית נשארת בידי המשתמש.",
      why: "בנינו אותו כחלק מסביבת העבודה של NAVINES AGI Console, עם אישור מפורש לעמוד שבו עובדים.",
      value: "פורסם בחנות, אך זמין כעת רק בתצוגה פרטית מוגבלת למי שיש לו חשבון NAVINES וסביבת עבודה מאושרת.",
      href: "https://chromewebstore.google.com/detail/navines-browser-assistant/ldpdohcliffdcfmjhfjmangkipopdabo",
    },
  ];

  return (
    <article className="rounded-premium border border-purple-200/15 bg-purple-500/[0.06] p-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-glowred">תוספים שכבר בנינו</p>
          <h2 className="mt-2 text-2xl font-semibold text-white">דוגמה לתוסף שפיתחנו</h2>
        </div>
        <Link className="btn-secondary" href="/products">כלים ומוצרים</Link>
      </div>
      <div className="mt-5 grid gap-4">
        {extensions.map((extension) => (
          <a className="rounded-lg border border-purple-200/14 bg-black/24 p-5 transition hover:-translate-y-0.5 hover:border-purple-200/35 hover:bg-purple-500/10" href={extension.href} key={extension.href} rel="noopener noreferrer" target="_blank">
            <h3 className="text-2xl font-semibold text-white">{extension.name}</h3>
            <p className="mt-3 text-base leading-7 text-zinc-300">{extension.text}</p>
            <dl className="mt-4 grid gap-3 text-base">
              <div>
                <dt className="font-semibold text-silver">למה בנינו אותו</dt>
                <dd className="mt-1 text-zinc-400">{extension.why}</dd>
              </div>
              <div>
                <dt className="font-semibold text-silver">מה המשתמש מקבל</dt>
                <dd className="mt-1 text-zinc-400">{extension.value}</dd>
              </div>
            </dl>
            <span className="mt-5 inline-flex rounded-lg border border-purple-200/20 bg-purple-500/12 px-5 py-2 text-base font-semibold text-white">
              פתחו ב Chrome Web Store
            </span>
          </a>
        ))}
      </div>
      <p className="mt-4 text-sm leading-6 text-zinc-500">
        אין כאן הבטחה למספר משתמשים, דירוגים או אישור אוטומטי בחנות. כל תוסף נבדק לפי מדיניות החנות הרלוונטית, לפי ההרשאות שהוא מבקש, ולפי התאמה לדפדפנים כמו Chrome, Microsoft Edge, Brave, Opera ודפדפנים נוספים בהתאם ליכולות ה API ולדרישות הפרויקט.
      </p>
    </article>
  );
}

function BrowserExtensionGuidance() {
  const internalUses = ["כלי פנימי לעובדים", "קיצור דרך לצוות מכירות", "עוזר לצוות תמיכה", "בדיקות תוכן או קישורים", "הזנת מידע מהירה", "חיבור למערכת קיימת", "אוטומציה של פעולות מותרות"];
  const safeguards = ["הרשאות מינימליות", "שמירה על פרטיות", "לא לבצע מעקב נסתר", "לא לאסוף מידע בלי צורך והסכמה", "מפתחות API ושירותים רגישים נשארים בצד שרת", "עבודה לפי מדיניות חנויות הדפדפנים"];

  return (
    <article className="border-y py-6" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-2xl font-semibold text-white">תוספים פנימיים, AI ואבטחה</h2>
      <p className="mt-3 text-lg leading-8 text-zinc-300">
        תוסף לא חייב להיות מוצר ציבורי. לפעמים הערך הגדול ביותר הוא כלי פנימי קטן שמקצר פעולה שחוזרת כל יום. אפשר לשלב בו גם AI, סיכום מידע, חילוץ פרטים, המלצות או חיבור למערכת של העסק, אבל עושים את זה בזהירות.
      </p>
      <p className="mt-3 text-base leading-7 text-zinc-300">
        מחפשים כלי שפועל בתוך סביבת AI ולא תוסף שמותקן בדפדפן? <Link className="editorial-link" href="/services/custom-ai-plugins-mcp-workspaces">פיתוח פלאגינים אישיים ושרתי MCP</Link> הוא מסלול נפרד לחיבור מידע, הוראות וכלים. בוחרים את הסביבה לפי המשימה, ההרשאות והמשתמשים, ואפשר לשלב בין המסלולים כשיש צורך מוגדר.
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-purple-200/12 bg-black/18 p-4">
          <h3 className="text-xl font-semibold text-white">שימושים פנימיים</h3>
          <ul className="mt-3 grid gap-2 text-base leading-7 text-zinc-300">
            {internalUses.map((item) => <li className="border-r border-purple-300/35 pr-3" key={item}>{item}</li>)}
          </ul>
        </div>
        <div className="rounded-lg border border-purple-200/12 bg-black/18 p-4">
          <h3 className="text-xl font-semibold text-white">כללי זהירות</h3>
          <ul className="mt-3 grid gap-2 text-base leading-7 text-zinc-300">
            {safeguards.map((item) => <li className="border-r border-purple-300/35 pr-3" key={item}>{item}</li>)}
          </ul>
        </div>
      </div>
    </article>
  );
}

function AppraisalGuidance() {
  const appraisalWhatsappHref = `${site.whatsappHref}?text=${encodeURIComponent("שלום, אשמח לקבל מידע על שירותי שמאות רכב, רכוש או חקלאות. סוג האירוע ומועדו הם:")}`;
  const carItems = ["תאונה ופגיעה מצד שלישי", "היקף תיקון, חלקים ועבודה", "ירידת ערך ושווי רכב", "נזק ישן מול חדש כאשר ניתן לתמוך בכך", "מסמכי מוסך, הצעות מחיר ותמונות", "חומר למחלוקת ביטוחית או לגורם מקצועי"];
  const propertyItems = ["נזקי מים והצפה", "אש, עשן ופיח", "סערה ומזג אוויר", "פריצה, גניבה או ונדליזם", "תכולה, ציוד, מלאי וריהוט", "עלויות תיקון, שיקום או החלפה"];
  const agricultureItems = ["גידולים ומטעים, כולל הדרים", "חממות ותשתיות השקיה", "ציוד ומכונות חקלאיות", "נזקי אש, מים, סערה או אירוע חיצוני", "השפעה על כמות ואיכות יבול", "מדידות, מיפוי ותיעוד שטח"];
  const techItems = ["תיק דיגיטלי מסודר", "תמונות לפי אזור, פריט ותאריך", "הערות ויזואליות וסימון רכיבי נזק", "טבלאות מדידה וחישוב", "ציר זמן של האירוע", "השוואת מסמכים וגרסאות", "הצלבת חשבוניות, הצעות מחיר ומסמכי רכישה", "בקרת פריטים חסרים ונספחים מסודרים"];
  const benefits = ["פחות חומר מפוזר בין תמונות, הודעות ומסמכים", "יותר קל להבין איזה רכיב נזק נבדק ואיך חושב", "אפשרות להציג תמונה מקצועית וברורה למבטח, לעורך דין או לגורם מקצועי", "יכולת לזהות חוסרים לפני מסירה", "תיעוד מסודר של מקורות הנתון והגרסאות"];

  return (
    <article className="space-y-8 border-y py-6" style={{ borderColor: "var(--border)" }}>
      <div>
        <h2 className="text-2xl font-semibold">שמאות רכב: להבין את מלוא הנזק לפני שמתחילים לתקן</h2>
        <p className="mt-3 text-lg leading-8 text-zinc-300">
          בשמאות רכב בוחנים את רכיבי הנזק, הקשר לאירוע, היקף התיקון, עלויות חלקים ועבודה, ירידת ערך ושאלות נוספות כמו נזק ישן מול חדש או מצבים שבהם נדרשת בחינה של אובדן מוחלט בהתאם לנסיבות. המטרה היא להציג הערכה מקצועית, עצמאית ומבוססת, הכוללת את רכיבי הנזק הרלוונטיים ואת דרך החישוב.
        </p>
        <p className="mt-3 border-r-4 border-sky-500 pr-4 text-base leading-7 text-zinc-300">
          בשמאות רכב קיימת חשיבות לפנייה לפני תחילת התיקון, ככל שהדבר אפשרי ובטוח, כדי שניתן יהיה לבדוק ולתעד את הנזק במצבו המקורי.
        </p>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {carItems.map((item) => <li className="border-r border-purple-300/35 pr-3" key={item}>{item}</li>)}
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-semibold">שמאות רכוש: תיעוד מדויק של הנזק למבנה, לתכולה ולציוד</h2>
        <p className="mt-3 text-lg leading-8 text-zinc-300">
          שמאות רכוש מתמקדת בהערכת נזק למבנה, לתכולה, לציוד, למלאי ולמערכות שנפגעו. הבדיקה יכולה לכלול עלויות תיקון, שיקום או החלפה, בלאי ופחת כאשר רלוונטי, מסמכי רכישה, חשבוניות, הצעות מחיר וחומר נוסף שמסייע להבין את היקף הנזק.
        </p>
        <p className="mt-3 text-base leading-7 text-zinc-400">
          שמאות רכוש והערכת נזק אינן שמאות מקרקעין. אין להציג באתר הערכת שווי מקרקעין, זכויות בנייה או שווי קרקע אלא אם השירות ניתן בפועל על ידי שמאי מקרקעין מוסמך ומאומת.
        </p>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {propertyItems.map((item) => <li className="border-r border-purple-300/35 pr-3" key={item}>{item}</li>)}
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-semibold">שמאות חקלאות: לראות את הנזק בשטח וגם את ההשפעה בהמשך</h2>
        <p className="mt-3 text-lg leading-8 text-zinc-300">
          בשטח חקלאי לא תמיד מספיק לראות מה נפגע ביום האירוע. לעיתים צריך להבין גם השפעה על המשך הגידול, איכות וכמות יבול, עלויות טיפול, שיקום או נטיעה מחדש, תיעוד גידול קיים, מדידות, מיפוי ותמונות לאורך זמן.
        </p>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {agricultureItems.map((item) => <li className="border-r border-purple-300/35 pr-3" key={item}>{item}</li>)}
        </ul>
      </div>

      <div>
        <p className="text-sm font-semibold text-glowred">היתרון הטכנולוגי</p>
        <h2 className="mt-2 text-2xl font-semibold">לא רק לראות את הנזק, אלא לבנות ממנו תמונה מלאה</h2>
        <p className="mt-3 text-lg leading-8 text-zinc-300">
          הפרטים הקטנים הם לעיתים ההבדל בין אומדן כללי לבין חוות דעת שקל להבין, לבדוק ולהגן עליה מקצועית. נביא נס משלבת עבודת שטח עם תיעוד דיגיטלי ובקרת נתונים, כדי שכל רכיב רלוונטי יקבל התייחסות ולא ילך לאיבוד בתוך ערימת מסמכים ותמונות.
        </p>
        <p className="mt-3 text-base leading-7 text-zinc-400">
          הכלים מסייעים לשמאי, אך אינם מחליפים ביקור, בדיקה, מדידה, ניסיון מקצועי ושיקול דעת.
        </p>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {techItems.map((item) => <li className="border-r border-purple-300/35 pr-3" key={item}>{item}</li>)}
        </ul>
      </div>

      <div>
        <h2 className="text-2xl font-semibold">איך הגישה הזו מסייעת למבוטח ולניזוק?</h2>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {benefits.map((item) => <li className="border-r border-purple-300/35 pr-3" key={item}>{item}</li>)}
        </ul>
        <p className="mt-4 text-lg leading-8 text-zinc-300">
          המטרה אינה לנפח את הנזק ואינה להבטיח סכום פיצוי. המטרה היא שהמבוטח או הניזוק יוכל להציג תמונה מקצועית, מלאה ומגובה ככל האפשר, ושכל רכיב רלוונטי ייבחן בצורה מסודרת.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-semibold">חוות דעת שמאית שניתן להבין, לבדוק ולהציג</h2>
        <p className="mt-3 text-lg leading-8 text-zinc-300">
          חוות דעת שמאית טובה צריכה להיות מסודרת: מה נבדק, אילו מסמכים נבחנו, מה דרך החישוב, אילו נספחים צורפו ומהם גבולות הבדיקה. כאשר נדרשת חוות דעת מומחה לצורך מחלוקת או הליך משפטי, יש חשיבות לזהות החותם, לתחום מומחיותו ולדרך הצגת החומר.
        </p>
        <p className="mt-3 text-base leading-7 text-zinc-400">
          כאשר חוות הדעת מיועדת להליך משפטי, היא נערכת בהתאם לתחום המומחיות של החותם ולדרישות הספציפיות של העניין. ההחלטה אם לקבל את חוות הדעת ומה המשקל שיינתן לה מסורה לגורם המוסמך או לבית המשפט.
        </p>
      </div>

      <div className="border-t pt-6" style={{ borderColor: "var(--border)" }}>
        <h2 className="text-2xl font-semibold">דברו איתנו על סוג השמאות הנדרש</h2>
        <p className="mt-3 text-base leading-7 text-zinc-400">
          ספרו בקצרה אם מדובר ברכב, רכוש או חקלאות, מתי התרחש האירוע ומה דחוף. בפנייה הראשונה אין לשלוח תעודת זהות, פרטי אשראי, סיסמאות, מסמכים רפואיים או חומר רגיש. לאחר בירור ראשוני יוסבר כיצד להעביר חומר רלוונטי בצורה מסודרת.
        </p>
        <a aria-label="סיוע ראשוני בוואטסאפ לשירותי שמאות רכב, רכוש או חקלאות" className="btn-primary mt-5" href={appraisalWhatsappHref} rel="noopener noreferrer" target="_blank">
          סיוע ראשוני בוואטסאפ
        </a>
      </div>
    </article>
  );
}

function AccountHackGuidance() {
  const donts = ["לא לשלם מיד בלי להבין את הסיכון", "לא למחוק הודעות או ראיות", "לא להתווכח בפאניקה עם מי שמחזיק בגישה", "לא לפתוח קישורים חשודים", "לא למסור עוד קודים או סיסמאות", "לא להתקין תוכנות שמישהו שלח לכם", "לא לפרסם פוסט לפני שמבינים את הסיכון", "לא לחכות אם מדובר בחשבון עסקי"];

  return (
    <article className="border-y py-6" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-2xl font-semibold text-white">תקשורת מול התוקף או מי שמחזיק בגישה</h2>
      <p className="mt-3 text-lg leading-8 text-zinc-300">
        במקרים מסוימים יש צורך לנהל תקשורת זהירה ומחושבת מול מי שמחזיק בגישה לחשבון או מאיים בפרסום מידע. אנחנו לא ממליצים לפעול בפאניקה, לשלם מיד, לאיים או לעשות פעולה לא חוקית. המטרה היא לקנות זמן, להבין את מצב הסיכון, לשמור ראיות, לצמצם נזק ולפעול בצורה חכמה וחוקית.
      </p>
      <p className="mt-3 text-lg leading-8 text-zinc-300">
        במצב כזה מרכזים תיעוד, בונים מסרים זהירים ומפעילים את מנגנוני הדיווח והאכיפה החוקיים של הפלטפורמה. אין פריצה חזרה, איום או הבטחה להחזרת החשבון.
      </p>
      <h3 className="mt-6 text-xl font-semibold text-white">מה לא לעשות כשפורצים לכם</h3>
      <ul className="mt-3 grid gap-2 text-base leading-7 text-zinc-300 md:grid-cols-2">
        {donts.map((item) => (
          <li className="border-r border-red-300/35 pr-3" key={item}>{item}</li>
        ))}
      </ul>
    </article>
  );
}

function AiChatServiceDetails({ service }: { service: (typeof services)[number] }) {
  const groups = [
    { title: "למי זה מתאים?", items: service.audience },
    { title: "מה עושים בפועל?", items: service.actions },
    { title: "אילו בעיות זה פותר?", items: service.problems },
  ];

  return (
    <>
      <div className="grid gap-6 border-y py-6 lg:grid-cols-3" style={{ borderColor: "var(--border)" }}>
        {groups.map((group) => (
          <section className="min-w-0 lg:border-l lg:pl-6 last:lg:border-l-0" style={{ borderColor: "var(--border)" }} key={group.title}>
            <h2 className="text-2xl font-semibold">{group.title}</h2>
            <ul className="mt-4 space-y-3">
              {group.items.map((item) => (
                <li className="border-r pr-4 text-base leading-7" style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }} key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <article className="border-y py-6" style={{ borderColor: "var(--border)" }}>
        <p className="text-sm font-semibold" style={{ color: "var(--accent)" }}>דוגמה להמחשה בלבד</p>
        <h2 className="mt-2 text-2xl font-semibold">כך שיחה קצרה יכולה לכוון לעמוד הנכון</h2>
        <dl className="mt-5 grid gap-4">
          <div>
            <dt className="font-semibold">גולש</dt>
            <dd className="mt-1 text-lg leading-8" style={{ color: "var(--text-muted)" }}>אני לא יודע איזה שירות מתאים לי.</dd>
          </div>
          <div>
            <dt className="font-semibold">הצ׳ט</dt>
            <dd className="mt-1 text-lg leading-8" style={{ color: "var(--text-muted)" }}>
              ספר לי אם אתה צריך אתר, אוטומציה, חיבור נתונים או פתרון לתקלה קיימת. לפי התשובה אכוון אותך לעמוד המתאים או לשיחת WhatsApp.
            </dd>
          </div>
        </dl>
      </article>
    </>
  );
}

function DueDiligenceGuidance() {
  const outputs = ["תמונת מצב ברורה", "רשימת סיכונים", "שאלות שכדאי לשאול את המוכר", "נקודות שדורשות מסמכים נוספים", "בדיקת עקביות בין נתונים", "זיהוי חולשות טכנולוגיות", "המלצות לפני התקדמות", "דוח מסודר לקבלת החלטה"];

  return (
    <article className="rounded-premium border border-white/10 bg-white/[0.045] p-5">
      <h2 className="text-2xl font-semibold text-white">מה מקבלים ולמה זה חשוב</h2>
      <p className="mt-3 text-lg leading-8 text-zinc-300">
        עסקה טובה לא נמדדת רק במחזור שהמוכר מציג. צריך להבין מה איכות הנכס, האם הנתונים עקביים, האם יש תלות נסתרת, האם התנועה יציבה, האם יש סיכוני אבטחה, והאם אחרי הרכישה העסק באמת יכול להמשיך לעבוד.
      </p>
      <div className="mt-4 grid gap-2 md:grid-cols-2">
        {outputs.map((item) => (
          <div className="border-r pr-4 text-base font-semibold text-zinc-200" style={{ borderColor: "var(--border-strong)" }} key={item}>{item}</div>
        ))}
      </div>
    </article>
  );
}

function LegalTechnologyGuidance() {
  const choosingChecks = ["ניסיון מקצועי בתחום הרלוונטי", "זהות עורך הדין או הצוות שמטפל בפועל", "דרך קבלת עדכונים ומעקב אחר מועדים", "הסכם שכר טרחה ברור ומסודר", "אבטחת מידע והרשאות למסמכים", "הימנעות מהבטחות לתוצאה, למחיר או להתאמה אישית"];
  const techBenefits = ["ארגון מסמכים לפי נושא ותאריך", "בניית ציר זמן של אירועים", "ניהול מועדים ומשימות", "שיתוף מידע מאובטח עם הלקוח", "תיעוד גרסאות ושינויים", "מעקב אחר פעולות פתוחות", "מיפוי נכסים דיגיטליים", "הפחתת חיפוש ידני במסמכים"];
  const expertiseAreas = ["עסקים דיגיטליים ואיקומרס", "סימני מסחר ומותגים", "פרטיות ומידע אישי", "תקנונים ותנאי שימוש", "SaaS ומערכות אונליין", "פרסום דיגיטלי", "התחזות ופגיעה בנכסים דיגיטליים", "הסכמים עם ספקים", "תעבורה ונקודות", "אבטחת מידע וציות פנימי"];

  return (
    <article className="space-y-8 border-y py-6" style={{ borderColor: "var(--border)" }}>
      <div>
        <h2 className="text-2xl font-semibold">מה כדאי לבדוק לפני שבוחרים משרד?</h2>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {choosingChecks.map((item) => <li className="border-r pr-3" style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }} key={item}>{item}</li>)}
        </ul>
      </div>
      <div>
        <h2 className="text-2xl font-semibold">כיצד טכנולוגיה יכולה לשפר את תהליך העבודה?</h2>
        <p className="mt-3 text-lg leading-8" style={{ color: "var(--text-muted)" }}>
          כלים טכנולוגיים אינם מחליפים ידע משפטי, אבל הם יכולים להפוך תהליך מפוזר למסודר יותר: פחות חיפוש ידני, יותר שליטה במועדים, תיעוד ברור ושיתוף מידע מדויק יותר.
        </p>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {techBenefits.map((item) => <li className="border-r pr-3" style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }} key={item}>{item}</li>)}
        </ul>
      </div>
      <div>
        <h2 className="text-2xl font-semibold">האם שימוש בטכנולוגיה יכול לחסוך זמן ועלויות?</h2>
        <p className="mt-3 text-lg leading-8" style={{ color: "var(--text-muted)" }}>
          שימוש נכון במערכות יכול לצמצם עבודה ידנית, למנוע כפילויות ולעזור להגיע לפגישות מוכנים יותר. עם זאת, אין התחייבות למחיר נמוך יותר או לתוצאה מסוימת. עלויות ושכר טרחה נקבעים רק מול המשרד הנבחר.
        </p>
      </div>
      <div>
        <h2 className="text-2xl font-semibold">באילו תחומים חשוב לבחור התמחות מתאימה?</h2>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {expertiseAreas.map((item) => <li className="border-r pr-3" style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }} key={item}>{item}</li>)}
        </ul>
        <p className="mt-4 text-base leading-7" style={{ color: "var(--text-soft)" }}>
          נביא נס אינה ממליצה על משרד מסוים ואינה מדרגת עורכי דין. המטרה היא לעזור להבין אילו שאלות כלליות כדאי לשאול לפני בחירה עצמאית.
        </p>
      </div>
    </article>
  );
}

function TrafficLawGuidance() {
  const trafficAreas = ["דוחות מהירות", "שימוש בטלפון בזמן נהיגה", "נקודות חובה", "הזמנה לדין", "רמזור ותמרור", "מצלמות אכיפה", "פסילת רישיון", "נהיגה ללא רישיון תקף", "תאונות דרכים", "חומר חקירה", "קורסי נהיגה נכונה", "מועדי פעולה וערעור"];
  const preparationItems = ["הדוח או ההזמנה כפי שהתקבלו", "תאריך קבלה ומועד אחרון לפעולה", "תדפיס נקודות רשמי אם קיים", "מסמכים או תמונות שמוחזקים כחוק", "תיאור קצר של האירוע", "שאלות שאתם רוצים לשאול", "מכתבים רשמיים שקיבלתם", "לא לשלוח מסמכים או פרטים רגישים לנביא נס"];

  return (
    <article className="space-y-8 border-y py-6" style={{ borderColor: "var(--border)" }}>
      <div>
        <h2 className="text-2xl font-semibold">באילו ענייני תעבורה כדאי לחפש ניסיון מתאים?</h2>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {trafficAreas.map((item) => <li className="border-r pr-3" style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }} key={item}>{item}</li>)}
        </ul>
      </div>
      <div>
        <h2 className="text-2xl font-semibold">האם אפשר לבטל דוח או נקודות?</h2>
        <p className="mt-3 text-lg leading-8" style={{ color: "var(--text-muted)" }}>
          אין דרך אחראית להבטיח ביטול דוח או נקודות. התוצאה תלויה בנסיבות, בחומר, במועדים ובהליך. עורך דין לתעבורה שבחרתם יכול לבדוק את המקרה לפי הדין והמסמכים שבידיו.
        </p>
        <p className="mt-3 text-lg leading-8" style={{ color: "var(--text-muted)" }}>
          חשוב גם להבדיל בין קורס נהיגה נכונה רשמי לבין שיעור פרטי. שיעור פרטי יכול לרענן ידע, אבל הוא אינו מוחק נקודות ואינו מחליף דרישה רשמית.
        </p>
      </div>
      <div>
        <h2 className="text-2xl font-semibold">מה כדאי לארגן לפני שפונים לעורך דין?</h2>
        <ul className="mt-4 grid gap-2 text-base leading-7 md:grid-cols-2">
          {preparationItems.map((item) => <li className="border-r pr-3" style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }} key={item}>{item}</li>)}
        </ul>
        <p className="mt-4 text-base leading-7" style={{ color: "var(--text-soft)" }}>
          נביא נס אינה בודקת תיקים, אינה מקבלת דוחות מנהגים ואינה מספקת ייעוץ או ייצוג משפטי. ההתקשרות נעשית ישירות מול עורך הדין שנבחר.
        </p>
      </div>
    </article>
  );
}

function InfoBlock({ title, items, plain = false }: { title: string; items: string[]; plain?: boolean }) {
  if (plain) {
    return (
      <article className="border-y py-5" style={{ borderColor: "var(--border)" }}>
        <h2 className="text-2xl font-semibold">{title}</h2>
        <div className="mt-4 grid gap-3">
          {items.map((item) => (
            <p className="border-r pr-4 text-base leading-8" style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }} key={item}>
              {item}
            </p>
          ))}
        </div>
      </article>
    );
  }

  return (
    <article className="border-y py-6" style={{ borderColor: "var(--border)" }}>
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {items.map((item) => (
          <span className="border-r pr-4 text-base leading-7" style={{ borderColor: "var(--border-strong)", color: "var(--text-muted)" }} key={item}>
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}
