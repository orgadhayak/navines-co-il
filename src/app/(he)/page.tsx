import { AccountingPromo } from "@/components/AccountingPromo";
import { HomeExperience, OrbitControl } from "@/components/HomeExperience";
import Image from "next/image";
import Link from "next/link";
import { featuredTalkToData, publicTalkToData } from "@/data/talktodata";
import { JsonLd } from "@/components/JsonLd";
import { LanguageStrip } from "@/components/LanguageStrip";
import { Section } from "@/components/Section";
import { solutionPages } from "@/data/solutions";
import { blogPosts, hebrewTools, products, services, site } from "@/data/site";
import { formatBlogDate } from "@/lib/dates";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "NAVINES: בית תוכנה ופתרונות AI לעסקים",
  description: "NAVINES, נביא נס ישראל בע״מ, היא חברת תוכנה ישראלית המפתחת מערכות, אפליקציות, אוטומציות וחיבורי נתונים לעסקים. מאפיון הצורך ועד פיתוח ובדיקות.",
});

const capabilityGroups = [
  {
    title: "תוכנה ומערכות עסקיות",
    text: "מערכות פרטיות לצוותי פיתוח, פורטלים ואפליקציות לעבודה בשטח. במעבדה אנחנו בודקים גם מוצרים שמחברים תוכנה למצלמות ולחיישנים.",
    links: [["פיתוח אתרים ומערכות", "/services/web-development"], ["מעבדת רובוטיקה וראייה ממוחשבת", "/services/robotics-edge-ai-lab"], ["פיתוח אפליקציות", "/services/mobile-app-development"], ["מדריך לבניית אפליקציה לעסק", "/blog/mobile-app-service-guide"], ["פיתוח תוספים לדפדפנים", "/services/browser-extension-development"]],
  },
  {
    title: "AI, נתונים ואוטומציה",
    text: "חיבור מידע, מערכות ומשימות לכלים חכמים שמקצרים עבודה ידנית ועוזרים לקבל החלטות מהר יותר.",
    links: [["AI ואוטומציה", "/services/ai-automation"], ["פלאגין TalkToData Analytics", "/blog/talktodata-analytics-chatgpt-plugin"], ["Connector ו־API מותאם", "/services/api-integrations"], ["מדריך לחיבור כל תוכנה", "/blog/connect-any-software-chatgpt-custom-connector"], ["מדריך לאוטומציה עסקית", "/blog/business-automation-start"], ["סריקת חשבוניות עם AI", "/blog/ai-invoice-scanning-and-filtering"], ["חשבונית אונליין ומורנינג ל־ChatGPT", "/services/business-systems-chatgpt-integration"], ["סוכני AI לעסקים", "/services/chatgpt-ai-agents-business"], ["סוכן SEO אוטונומי", "/services/autonomous-seo-agent-search-console-chatgpt"], ["קידום במנועי AI ו־ChatGPT", "/services/ai-search-visibility-geo"], ["צ׳ט AI לאתרים", "/services/ai-chat-for-websites"], ["מחקר החלטות וניסויים", "/services/website-decision-research-experiments"]],
  },
  {
    title: "מסחר ותשתיות דיגיטליות",
    text: "חנויות, מרקטפלייסים, ביצועים, אבטחה ותמיכה טכנית שמחזיקים את הפעילות הדיגיטלית יציבה ומדידה.",
    links: [["איקומרס", "/services/ecommerce"], ["מדריך להקמת חנות איקומרס", "/blog/ecommerce-service-guide"], ["מערכת תוכנית שותפים לאתר קיים", "/services/affiliate-program-platform"], ["בדיקת חיובים והחזרים אפשריים", "/services/payment-discrepancy-review"], ["מרכז אופטימיזציה", "/optimization-hub"], ["תמיכה טכנית וסייבר", "/services/technical-support-cyber-networks"]],
  },
];

const process = [
  ["מבינים", "ממפים את הבעיה, התהליך והמערכות שכבר קיימות."],
  ["מתכננים", "מגדירים תוצאה, סדרי עדיפויות ופתרון שאפשר לתחזק."],
  ["בונים", "מפתחים, מחברים ובודקים מול שימוש אמיתי."],
  ["משפרים", "מודדים, מתקנים ומרחיבים לפי מה שהעסק צריך."],
];

const homeBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ "@type": "ListItem", position: 1, name: site.name, item: site.url }],
};

const talkToDataAnalyticsSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "TalkToData Analytics",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "פלאגין ChatGPT של NAVINES לניתוח נתוני Google Analytics 4 באמצעות חמישה כלי קריאה בלבד.",
  url: "https://chatgpt.com/plugins/plugin_asdk_app_6aba9bf4f37481919183ffb9cedfdf7b",
  author: { "@id": `${site.url}/#organization`, name: site.legalName },
};

function trimText(text: string, length = 150) {
  return text.length > length ? `${text.slice(0, length).trim()}...` : text;
}

export default function HomePage() {
  const latestPosts = [...blogPosts].sort((first, second) => second.publishedAt.localeCompare(first.publishedAt)).slice(0, 3);
  const featuredProducts = products.filter((product) => ["navines-noise", "navines-seo-lab", "talk-to-data", "amazoniq", "checklink"].includes(product.slug));
  const featuredTools = hebrewTools.filter((tool) => ["experiment", "qr", "email-header", "bec-request", "redirect-chain", "link"].includes(tool.id));
  const featuredSolutions = solutionPages.slice(0, 3);
  const musicDistributionService = services.find((service) => service.slug === "music-distribution-artist-digital-presence");
  const robloxExperienceService = services.find((service) => service.slug === "roblox-brand-experiences");
  const affiliateProgramService = services.find((service) => service.slug === "affiliate-program-platform");
  const financialReviewService = services.find((service) => service.slug === "payment-discrepancy-review");
  const navinesNoiseProduct = products.find((product) => product.slug === "navines-noise");

  return (
    <HomeExperience>
      <JsonLd data={homeBreadcrumbSchema} />
      <JsonLd data={talkToDataAnalyticsSchema} />

      <section className="home-hero">
        <div className="home-hero-media" aria-hidden="true">
          <Image alt="" src="/brand/earth-at-night.webp" fill priority sizes="100vw" quality={80} />
          <div className="orbital-stage">
            <svg className="orbit-track" viewBox="0 0 680 420" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-60 370 Q180 350 425 132 T740 35" fill="none" stroke="currentColor" strokeDasharray="4 9" />
              <path d="M38 75v-13h13 M593 315h13v-13" fill="none" stroke="currentColor" />
            </svg>
            <Image className="orbit-station" alt="" src="/brand/iss-atlantis.webp" width={819} height={595} sizes="(max-width: 767px) 65vw, 43vw" loading="eager" />
          </div>
        </div>
        <div className="home-hero-inner mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="home-hero-copy">
            <p className="home-hero-kicker"><bdi dir="ltr">NAVINES</bdi> · בית תוכנה ישראלי לעסקים וארגונים</p>
            <h1>נביא נס ישראל בע״מ</h1>
            <p className="home-hero-offer">בונים מערכת שמתאימה לעסק שלכם, לא עסק שמתאים את עצמו למערכת.</p>
            <p className="home-hero-summary">
              אנחנו מתכננים ומפתחים מערכות, אתרים, אוטומציות וכלי נתונים סביב הדרך שבה אתם עובדים. המטרה: נכס עסקי שאפשר לנהל, לשפר ולהרחיב עם השנים, עם גישה לידע ולנתונים שלכם לפי הרשאות שאתם קובעים.
            </p>
            <div className="home-hero-actions">
              <a className="btn-primary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, הגעתי מעמוד הבית של נביא נס. אשמח לייעוץ ראשוני לגבי: ")}`} rel="noopener noreferrer" target="_blank">ייעוץ ראשוני חינם בוואטסאפ</a>
              <Link className="btn-on-dark" href="/services">לכל השירותים</Link>
            </div>
          </div>
          <nav className="home-hero-proof" aria-label="תחומי פעילות מרכזיים">
            <Link href="/services/ai-automation">מערכות AI</Link>
            <Link href="/services/web-development">פיתוח תוכנה</Link>
            <Link href="/services/ecommerce">מסחר דיגיטלי</Link>
            <Link href="/services/technical-support-cyber-networks">תמיכה טכנית ותשתיות</Link>
          </nav>
          <div className="home-image-credit">
            <OrbitControl />
            <span>צילומי נאס״א: <a href="https://www.nasa.gov/image-article/space-station-view-of-earth-at-night/" target="_blank" rel="noopener noreferrer">כדור הארץ</a> · <a href="https://www.nasa.gov/image-article/international-space-station-13/" target="_blank" rel="noopener noreferrer">תחנת החלל</a></span>
          </div>
        </div>
      </section>

      <nav className="home-chapters" aria-label="נושאים בעמוד הבית">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <a href="#accounting-title"><span aria-hidden="true">01</span>לדבר עם הנתונים</a>
          <a href="#home-capabilities"><span aria-hidden="true">02</span>מה אנחנו בונים</a>
          <a href="#home-products"><span aria-hidden="true">03</span>המוצרים שלנו</a>
          <a href="#home-process"><span aria-hidden="true">04</span>איך עובדים יחד</a>
        </div>
      </nav>

      <LanguageStrip current="he" title="נביא נס ישראל בע״מ בעולם" />
      <section className="border-y py-12" aria-labelledby="ownership-title" style={{ borderColor: "var(--border)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>עצמאות דיגיטלית לעסק</p>
          <h2 id="ownership-title" className="mt-3 max-w-4xl text-3xl font-semibold">לא חייבים להתאים את העסק לתוכנה. אפשר לבנות תוכנה סביב העסק.</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8">תוכנות מדף יכולות להיות פתרון מצוין להתחלה. כשדמי שימוש, מגבלות או מידע מפוזר מתחילים לעכב אתכם, נבחן אם נכון לפתח סביבת עבודה משלכם: תהליכים, הרשאות ונתונים שמאורגנים לצוות שלכם ויכולים להתפתח איתו. בעלות על קוד, מסירת גישה ואחסון נתונים מוגדרים במפורש בהסכם; שירותי אירוח, ערוצי הודעות ומודלי AI עשויים עדיין להיות כרוכים בתנאים ובעלויות חיצוניות.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn-primary" href="/services/web-development">לבניית מערכת לעסק שלכם</Link>
            <a className="btn-secondary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, אשמח לבדוק בניית מערכת עסקית בבעלות ובשליטה שמתאימות לנו. כיום אנחנו עובדים עם: ")}`} target="_blank" rel="noopener noreferrer">בדיקת התאמה ללא תשלום</a>
          </div>
        </div>
      </section>
      <section className="border-y py-12" aria-labelledby="omnichannel-title" style={{ borderColor: "var(--border)" }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>שירות לקוחות ומכירות עם AI</p>
          <h2 id="omnichannel-title" className="mt-3 text-3xl font-semibold">כל ערוצי העסק. ידע משותף. מקום אחד לניהול.</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8">מערכת שמחברת וואטסאפ, אינסטגרם, פייסבוק מסנג׳ר והאתר כדי לעזור ללקוחות לבחור, לקבל תשובות ולעבור לנציג כשצריך. כמו המערכת שבנינו לבאמפרס, בהתאמה למידע, לערוצים ולצוות שלכם.</p>
          <p className="mt-3 max-w-3xl leading-7">במקום להישאר עם תסריט צ׳ט אחיד שמגביל אתכם, נבנה יחד סביבת שירות ומכירה שמבוססת על הידע המאושר שלכם. מגדירים מי שולט בתוכן, מי רשאי לראות נתוני לקוחות ואיך המערכת מתרחבת כשהעסק גדל.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn-primary" href="/services/omnichannel-ai-customer-service">לתכנון מערכת השירות שלכם</Link>
            <a className="btn-secondary" href={`${site.whatsappHref}?text=${encodeURIComponent("שלום, אשמח לייעוץ ראשוני חינם על מערכת שירות ומכירות רב ערוצית. האתר והערוצים שלנו: ")}`}>ייעוץ ראשוני חינם</a>
            <Link className="editorial-link self-center" href="/blog/omnichannel-ai-service-sales-guide">למדריך ולדוגמת באמפרס</Link>
          </div>
        </div>
      </section>

      <AccountingPromo />

      <section className="feature-band border-y" style={{ borderColor: "var(--border)" }} aria-labelledby="talktodata-analytics-launch-title">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8 lg:py-16">
          <div className="max-w-4xl">
            <p className="section-eyebrow">פלאגין של נביא נס ישראל בע״מ</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-5xl" id="talktodata-analytics-launch-title">דברו עם נתוני האתר בגוגל אנליטיקס</h2>
            <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-muted)" }}>מתקינים את הפלאג ב־ChatGPT, מחברים נכס GA4 מאושר ושואלים בעברית, באנגלית או בשפת העבודה שלכם על תנועה, מקורות רכישה, עמודים ומכשירים. הפלאג משתמש בחמישה כלי קריאה בלבד ומציג את הנתונים בתוך ההקשר של השיחה.</p>
            <p className="mt-3 leading-7" style={{ color: "var(--text-soft)" }}>מכאן אפשר להפוך ממצא מבוסס נתונים לתדריך מדויק: איזה עמוד לבדוק, מה לשפר, אילו קבצים מותר לשנות ואילו בדיקות חייבות לעבור. סוכן קוד מורשה יכול לבצע את העבודה בתהליך נפרד עם בדיקות ודיפלוי. הפלאג עצמו אינו משנה את Analytics או את האתר.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:grid">
            <a className="btn-primary" href="https://chatgpt.com/plugins/plugin_asdk_app_6aba9bf4f37481919183ffb9cedfdf7b" rel="noopener noreferrer" target="_blank">לפתיחת פלאגין האנליטיקה</a>
            <Link className="btn-on-dark" href="/blog/talktodata-analytics-chatgpt-plugin">למדריך המלא</Link>
            <Link className="editorial-link inline-flex items-center" href="/services/custom-ai-plugins-mcp-workspaces">לבניית פלאגין מותאם</Link>
          </div>
        </div>
      </section>

      <Section eyebrow="מוצרי נביא נס ישראל בע״מ" title="לדבר עם הנתונים שלכם">
        <p className="max-w-4xl leading-7" style={{ color: "var(--text-muted)" }}>הפלאגינים הציבוריים שפיתחנו במסגרת TalkToData מחברים חשבוניות, נתוני אתר, חנות, קטלוג, מסחר וחיפוש לשיחה ממוקדת. כל אחד מתחיל בחשבון מאושר ובהרשאות שמתאימות למקור הנתונים.</p>
        <div className="mt-7 grid gap-x-8 md:grid-cols-2 xl:grid-cols-3">
          {featuredTalkToData.map((item) => (
            <div className="border-t py-5" key={item.name} style={{ borderColor: "var(--border)" }}>
              <small className="text-glowred">פלאגין ציבורי · {item.source}</small>
              <h3 className="mt-2 text-lg font-semibold" style={{ color: "var(--text)" }}>{item.name}</h3>
              <p className="mt-2 leading-7" style={{ color: "var(--text-muted)" }}>{item.description}</p>
              <a className="editorial-link mt-3 inline-flex" href={item.href} rel="noopener noreferrer" target="_blank" aria-label={`פתיחת הפלאגין ${item.name} בצ׳אט ג׳י פי טי`}>לפתיחת הפלאגין</a>
            </div>
          ))}
        </div>
        <Link className="btn-primary mt-6 inline-flex" href="/plugins">לכל {publicTalkToData.length} הפלאגים: מחשבוניות ואקסל ועד רכב ופרסום</Link>
      </Section>

      <Section id="home-capabilities" eyebrow="היכולות שלנו" title="טכנולוגיה שמתחילה בצורך העסקי">
        <p className="section-lead">במקום למכור כלי אחד לכל בעיה, אנחנו בודקים מה צריך לעבוד טוב יותר ובונים את השילוב הנכון בין תוכנה, נתונים, אוטומציה ותשתית.</p>
        <div className="capability-columns mt-10">
          {capabilityGroups.map((group, index) => (
            <article className="capability-column" key={group.title}>
              <span className="editorial-index">0{index + 1}</span>
              <h2>{group.title}</h2>
              <p>{group.text}</p>
              <nav aria-label={group.title}>
                {group.links.map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
              </nav>
            </article>
          ))}
        </div>
        <div className="mt-8 border-t pt-6" style={{ borderColor: "var(--border)" }}>
          <h3 className="text-xl font-semibold" style={{ color: "var(--text)" }}>גם הדרך להגיע לקהל הנכון מתחילה באפיון</h3>
          <p className="mt-3 max-w-4xl leading-7" style={{ color: "var(--text-muted)" }}>
            לצד הפיתוח אנחנו מלווים עסקים ב<Link className="editorial-link" href="/services/seo-digital-marketing">קידום אתרים אורגני ושיווק דיגיטלי</Link>.
            {" "}למוצר, למותג או לשירות שפונים לקהילה החרדית, אנחנו מציעים גם <Link className="editorial-link" href="/services/haredi-marketing">אפיון ותוכנית שיווק למגזר החרדי</Link>, עם מסר מכבד, בחירת ערוצים מתאימים ודרך ברורה לפנייה.
          </p>
        </div>
      </Section>

      <Section eyebrow="פלאגינים אישיים וחיבורי MCP" title="סביבת עבודה עם AI, לפי הדרך שבה העסק שלכם עובד">
        <p className="max-w-4xl text-lg leading-8 text-zinc-300">בונים Plugin אישי או צוותי שמרכז הוראות, תבניות וכלים, ומחברים נתונים דרך שרת MCP או Connector מורשה. מתחילים במשימה אחת, בודקים מול המקור ומגדירים הרשאות ואישורים לפני הרחבה לאוטומציה.</p>
        <Link className="btn-primary mt-6 inline-flex" href="/services/custom-ai-plugins-mcp-workspaces">לפיתוח פלאגינים, MCP וסביבות עבודה</Link>
      </Section>

      {musicDistributionService ? (
        <section className="feature-band border-y" style={{ borderColor: "var(--border)" }} aria-labelledby="music-distribution-title">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8 lg:py-16">
            <div className="max-w-4xl">
              <p className="section-eyebrow">מוזיקה, הפצה וניהול אמן</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-5xl" id="music-distribution-title">{musicDistributionService.title}</h2>
              <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-muted)" }}>מהכנת מאסטר, עטיפה ומטא־דאטה ועד בחירת מפיץ, פרופילי אמן, ספוטיפיי (Spotify), אפל מיוזיק (Apple Music), יוטיוב (YouTube), תוכן וקידום אורגני. נביא נס מנהלת את הנוכחות הדיגיטלית של הפרויקט של רננו ומציגה אותו כמקרה בוחן ציבורי.</p>
              <p className="mt-3 text-sm leading-6" style={{ color: "var(--text-soft)" }}>הפצה מקצועית מסדרת את הדרך אל הפלטפורמות; היא אינה מבטיחה השמעות, הכנסה, חשיפה או קבלה לפלייליסטים.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link className="btn-primary" href={`/services/${musicDistributionService.slug}`}>לפרטי השירות</Link>
              <a className="btn-on-dark" href="https://open.spotify.com/artist/6dAsJpPkTJK8ONY4HN1Vs7" rel="noopener noreferrer" target="_blank">רננו בספוטיפיי</a>
              <Link className="editorial-link inline-flex items-center" href="/blog/how-to-distribute-music-spotify-apple-youtube">למדריך ההפצה</Link>
            </div>
          </div>
        </section>
      ) : null}

      {robloxExperienceService ? (
        <section className="feature-band border-y" style={{ borderColor: "var(--border)" }} aria-labelledby="roblox-brand-title">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8 lg:py-16">
            <div className="max-w-4xl">
              <p className="section-eyebrow">משחקים וחוויות מותג</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-5xl" id="roblox-brand-title">{robloxExperienceService.title}</h2>
              <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-muted)" }}>הופכים סיפור, מוצר או קהילה לעולם שאפשר להיכנס אליו: קונספט, משחקיות, עיצוב, פיתוח, ביצועים והשקה. אפשר להתחיל במשחק חדש או לשפר חוויה קיימת.</p>
              <p className="mt-3 text-sm leading-6" style={{ color: "var(--text-soft)" }}>עולם נביא נס (NAVINES WORLD) הוא עולם התנסות שבנינו כדי ללמוד ולבדוק רעיונות בתוך רובלוקס (Roblox). הוא אינו מוצג כמשחק ויראלי או כהבטחה לתוצאה.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link className="btn-primary" href={`/services/${robloxExperienceService.slug}`}>לפרטי השירות</Link>
              <a className="btn-on-dark" href="https://www.roblox.com/games/8820246222/NAVINES-WORLD" rel="noopener noreferrer" target="_blank">לשחק בעולם נביא נס</a>
              <Link className="editorial-link inline-flex items-center" href="/blog/roblox-brand-experience-for-business">למדריך למותגים</Link>
            </div>
          </div>
        </section>
      ) : null}

      {affiliateProgramService ? (
        <section className="feature-band border-y" style={{ borderColor: "var(--border)" }}>
          <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:px-8 lg:py-16">
            <div className="max-w-4xl">
              <p className="section-eyebrow">צמיחה דרך שותפים ויוצרים</p>
              <h2 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-5xl">{affiliateProgramService.title}</h2>
              <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-muted)" }}>הופכים המלצות של יוצרי תוכן, לקוחות ושותפים עסקיים לתהליך מסודר: קישורים אישיים, אזור שותפים, חומרים מעודכנים, סטטוסים ובקרה שמתחברים לאתר שכבר קיים.</p>
            </div>
            <div className="mt-7 flex shrink-0 flex-wrap gap-3 lg:mt-0">
              <Link className="btn-primary" href={`/services/${affiliateProgramService.slug}`}>לפרטי השירות</Link>
              <Link className="btn-on-dark" href="/blog/affiliate-program-for-existing-website">למדריך המלא</Link>
            </div>
          </div>
        </section>
      ) : null}
      {financialReviewService ? (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-labelledby="financial-review-title">
          <div className="border-y py-7 lg:flex lg:items-end lg:justify-between lg:gap-10" style={{ borderColor: "var(--border)" }}>
            <div className="max-w-4xl">
              <p className="text-sm font-semibold text-glowred">סדר מול חיובים, זיכויים ותשלומים</p>
              <h2 className="mt-2 text-3xl font-semibold leading-tight text-white" id="financial-review-title">{financialReviewService.title}</h2>
              <p className="mt-3 text-lg leading-8 text-zinc-300">{financialReviewService.summary}</p>
            </div>
            <div className="mt-5 flex shrink-0 flex-wrap gap-3 lg:mt-0">
              <Link className="btn-primary" href={`/services/${financialReviewService.slug}`}>בדיקת כספים ללא תשלום</Link>
              <Link className="editorial-link inline-flex items-center" href="/blog/how-to-review-payments-and-refunds">למדריך המעשי</Link>
            </div>
          </div>
        </section>
      ) : null}

      <section className="feature-band">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-8 lg:py-20">
          <div>
            <p className="section-eyebrow">מהחיבור הראשון לנכס עסקי</p>
            <h2>סביבת עבודה שגדלה עם העסק שלכם</h2>
            <p>אנחנו בית תוכנה: מציעים גם מוצרים מוכנים בדמי שימוש וגם פיתוח מערכות וסביבות עבודה לפי צורכי העסק. כשהעבודה מתפזרת בין חשבוניות, לקוחות, מלאי וקבצים, נבדוק מה כבר עובד, מה כדאי לחבר ומה נכון לבנות עבורכם. לא חייבים להחליף הכול כדי להתחיל להתקדם.</p>
            <p>אפשר להתחיל בתהליך אחד ולהוסיף יכולות לאורך זמן, עם הרשאות ובקרה שמשאירות את ההחלטות בידי הצוות. בפיתוח ייעודי מגדירים מראש בהסכם את הגישה לקוד ולנתונים, התיעוד ותנאי הזכויות, כדי שהמערכת תוכל להתפתח יחד עם העסק.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="btn-primary" href="/services/web-development">לבניית מערכת מותאמת</Link>
              <Link className="btn-secondary" href="/blog/build-your-own-business-workspace">מתי בונים סביבת עבודה משלכם?</Link>
              <Link className="btn-secondary" href="/services/business-systems-chatgpt-integration">לחיבור מערכות קיימות</Link>
              <Link className="btn-secondary" href="/products">למוצרים שלנו</Link>
            </div>
          </div>
          <dl className="feature-specs">
            <div><dt>מתחילים</dt><dd>ממפים תהליך אחד ובודקים אם כלי קיים, חיבור מורשה או פיתוח מותאם הוא הצעד הנכון.</dd></div>
            <div><dt>בונים</dt><dd>מסכים, נתונים והרשאות סביב הדרך שבה הצוות עובד, בלי להעתיק מידע רגיש למקום נוסף ללא צורך.</dd></div>
            <div><dt>גדלים</dt><dd>מוסיפים יכולות בשלבים, עם קוד מתועד, גישה מוסדרת למאגר ותוכנית תחזוקה.</dd></div>
          </dl>
        </div>
      </section>

      <section className="border-y" style={{ borderColor: "var(--border)", background: "var(--surface-soft)" }} aria-labelledby="bumpers-case-study-title">
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-4xl">
            <p className="section-eyebrow">פיתוח שנראה גם מחוץ למערכת</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight text-white md:text-5xl" id="bumpers-case-study-title">Bumpers: אתר מסחר, Club ומותג שעובדים יחד</h2>
            <p className="mt-4 text-lg leading-8" style={{ color: "var(--text-muted)" }}>פיתוח של עסק אינו רק אתר יפה או כלי אחד. עבור Bumpers נבנו שכבות שונות לקהלים ולרגעים שונים: אתר קניות ישראלי לציבור, Bumpers Club כאזור נפרד לחברי המותג, ופלטפורמה תאגידית ו־B2B לעבודה מול שווקים ושותפים. כל שכבה משרתת צורך אחר, אך כולן שומרות על שפה ומסלול ברור.</p>
          </div>
          <div className="mt-9 grid gap-5 border-y py-5 md:grid-cols-3" style={{ borderColor: "var(--border)" }}>
            <article className="min-w-0 md:border-l md:pl-5" style={{ borderColor: "var(--border)" }}>
              <p className="english-tech text-xs font-semibold text-glowred">ECOMMERCE</p>
              <h3 className="mt-2 text-xl font-semibold">Bumpers ישראל</h3>
              <p className="mt-2 leading-7" style={{ color: "var(--text-muted)" }}>חנות ציבורית שמציגה מוצרים, מידע, בחירה ורכישה לקהל הישראלי.</p>
              <a className="mt-4 inline-flex text-sm font-semibold text-glowred" href="https://www.bumpersisrael.com/" rel="noopener noreferrer" target="_blank">לפתיחת האתר</a>
            </article>
            <article className="min-w-0 md:border-l md:pl-5" style={{ borderColor: "var(--border)" }}>
              <p className="english-tech text-xs font-semibold text-glowred">MEMBER EXPERIENCE</p>
              <h3 className="mt-2 text-xl font-semibold">Bumpers Club</h3>
              <p className="mt-2 leading-7" style={{ color: "var(--text-muted)" }}>אזור נפרד שמרחיב את החוויה מעבר לרכישה, עם כניסה לחברי המותג ושירותים המוצגים בו.</p>
              <a className="mt-4 inline-flex text-sm font-semibold text-glowred" href="https://club.bumpersisrael.com/" rel="noopener noreferrer" target="_blank">לפתיחת ה־Club</a>
            </article>
            <article className="min-w-0">
              <p className="english-tech text-xs font-semibold text-glowred">GLOBAL & B2B</p>
              <h3 className="mt-2 text-xl font-semibold">Bumpers Comfort Ltd</h3>
              <p className="mt-2 leading-7" style={{ color: "var(--text-muted)" }}>פלטפורמה תאגידית שמארגנת את המותג, השווקים והמסלולים העסקיים במקור ציבורי אחד.</p>
              <Link className="mt-4 inline-flex text-sm font-semibold text-glowred" href="/blog/global-brand-b2b-platform-bumpers-case-study">למקרה הבוחן</Link>
            </article>
          </div>
          <p className="mt-5 text-sm leading-6" style={{ color: "var(--text-soft)" }}>Bumpers בחרה להציג את הפרויקטים הציבוריים האלה. לקוחות אחרים ויכולות שאינן מיועדות לפרסום נשארים חסויים.</p>
        </div>
      </section>

      <section className="border-b" style={{ borderColor: "var(--border)", background: "var(--surface-soft)" }} aria-labelledby="autonomous-seo-home-title">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:py-16">
          <div>
            <p className="section-eyebrow">SEO, AI וקוד בלופ אחד</p>
            <h2 className="mt-2 text-3xl font-semibold leading-tight text-white md:text-4xl" id="autonomous-seo-home-title">מחברים Google Search Console לצ׳ט ג׳י פי טי ובונים סוכן SEO אוטונומי</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-300">הסוכן קורא שאילתות, עמודים, חשיפות, CTR ומיקום, משלב Google Analytics, סריקות ולוגים, מכין שינוי בקוד, מריץ בדיקות, פורס Preview או שינוי מאושר ומודד שוב. במקביל אפשר לחזק נראות ב־ChatGPT, Gemini, Claude ו־Perplexity באמצעות מקור אמת, Schema, תוכן שניתן לצטט וגישה תקינה לזחלנים.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link className="btn-primary" href="/services/autonomous-seo-agent-search-console-chatgpt">לשירות סוכן SEO אוטונומי</Link>
              <Link className="btn-secondary" href="/services/ai-search-visibility-geo">לקידום במנועי AI</Link>
              <Link className="btn-secondary" href="/blog/google-search-console-chatgpt-autonomous-seo-agent">למדריך המלא</Link>
              <a className="btn-secondary" href="https://seo.navines.com/he/" rel="noopener noreferrer" target="_blank">ל־NAVINES SEO Lab</a>
            </div>
          </div>
          <dl className="feature-specs">
            <div><dt>אותות</dt><dd>Search Console, GA4, Sitemap, סריקה, ביצועים ולוגי שרת זמינים.</dd></div>
            <div><dt>פעולה</dt><dd>תוכן, קישורים, Schema, מטא־דאטה ותיקוני קוד עם בדיקות ו־Git.</dd></div>
            <div><dt>למידה</dt><dd>תיעוד השערה, דיפלוי, מדדים ותוצאה כדי לשפר את המחזור הבא.</dd></div>
          </dl>
        </div>
      </section>

      <section className="border-b" style={{ borderColor: "var(--border)" }} aria-labelledby="agi-console-home-title">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8 lg:py-16">
          <div>
            <p className="section-eyebrow">עובדי AI, דפדפן בענן ותוסף Chrome במקום אחד</p>
            <h2 className="mt-2 text-3xl font-semibold leading-tight text-white md:text-4xl" id="agi-console-home-title">אומרים מה רוצים להשיג. NAVINES עוזרת לקדם את העבודה.</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-zinc-300">ב־NAVINES AGI Console בונים סוכני AI למשימות חוזרות, חוקרים אתרים ציבוריים דרך Cloud או נעזרים בתוסף בתוך הטאב שאישרתם ב־Chrome. כותבים בשפה רגילה, עוקבים אחר העבודה ומוסיפים הנחיות תוך כדי. פחות מעבר ידני בין עמודים, יותר זמן להבין, להחליט ולהתקדם.</p>
            <p className="mt-3 max-w-3xl leading-7 text-zinc-400">ה־Cloud פועל בדפדפן נפרד; התוסף נעזר בעמוד ובהתחברות שכבר פתוחים אצלכם. אפשר להכין שדות נתמכים לאחר בדיקת הטקסט, ואת השליחה הסופית מבצעים בעצמכם. יכולות הדפדפן זמינות לחשבונות שהופעלו עבורם. אנחנו ממשיכים לשפר את המערכת, עם שאיפה גדולה וגבולות ברורים.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn-primary" href="https://console.agi.navines.com" rel="noopener noreferrer" target="_blank">לפתיחת AGI Console</a>
              <Link className="btn-secondary" href="/blog/agi-console-autonomous-ai-workers-change-how-work-gets-done">מה מתאים לי: סוכן, Cloud או תוסף?</Link>
              <a className="btn-secondary" href="https://agi.navines.com/research/the-operating-system-for-autonomous-ai-work/" rel="noopener noreferrer" target="_blank">למחקר המעמיק</a>
            </div>
          </div>
          <dl className="feature-specs">
            <div><dt>סוכני AI</dt><dd>עובדים למשימות חוזרות, עם חיבורים ונכסים שאתם בוחרים.</dd></div>
            <div><dt>Cloud</dt><dd>מחקר וניווט באתרים ציבוריים, עם תצוגת דפדפן ושיחה בקונסולה.</dd></div>
            <div><dt>תוסף Chrome</dt><dd>עזרה בטאב המאושר שלכם, גם כשהמשימה דורשת את ההתחברות הקיימת.</dd></div>
          </dl>
        </div>
      </section>

      {navinesNoiseProduct ? (
        <section className="border-y" style={{ borderColor: "var(--border)", background: "var(--surface-soft)" }} aria-labelledby="navines-noise-home-title">
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[7rem_minmax(0,1fr)_auto] lg:items-center lg:px-8 lg:py-14">
            <Image alt="האייקון של NAVINES NOISE" className="h-24 w-24" height={96} src="/products/navines-noise-icon.png" width={96} />
            <div>
              <p className="section-eyebrow">חדש מבית נביא נס ישראל בע״מ</p>
              <h2 className="mt-2 text-3xl font-semibold leading-tight text-white md:text-4xl" id="navines-noise-home-title">NAVINES NOISE: למצוא את האות בתוך הרעש</h2>
              <p className="mt-3 max-w-3xl text-lg leading-8 text-zinc-300">{navinesNoiseProduct.description}</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:max-w-56 lg:flex-col">
              <Link className="btn-primary" href="/products/navines-noise">לפלאג ולתוסף Noise</Link>
              <a className="btn-secondary" href="https://chatgpt.com/plugins/plugin_asdk_app_6adad1c405e4819199342555c9688f6e">פתיחה ב־ChatGPT</a>
              <a className="btn-secondary" href="https://chromewebstore.google.com/detail/navines-noise/nlhpkfadkikhcaplbjeaehkiajhpiigi" rel="noopener noreferrer" target="_blank">להתקנה בחנות</a>
              <Link className="editorial-link inline-flex items-center" href="/blog/noise-google-bing-yandex-chatgpt">למדריך גוגל, בינג ויאנדקס</Link>
            </div>
          </div>
        </section>
      ) : null}

      <Section id="home-products" eyebrow="מוצרים וכלים" title="מוצרים שבנינו כדי להפוך מידע לפעולה">
        <div className="product-editorial-list">
          {featuredProducts.map((product, index) => {
            const href = product.url || "/products";
            const content = <><span className="editorial-index">0{index + 1}</span><span className="product-editorial-copy"><small>{product.status}</small><strong>{product.hebrewName || product.name}</strong><span>{trimText(product.description, 180)}</span></span></>;
            return href.startsWith("http") ? <a href={href} key={product.slug} rel="noopener noreferrer" target="_blank">{content}</a> : <Link href={href} key={product.slug}>{content}</Link>;
          })}
        </div>
        <div className="mt-7 flex flex-wrap gap-3"><Link className="btn-secondary" href="/products">לכל המוצרים</Link><Link className="editorial-link inline-flex items-center gap-2" href="/blog/business-tools-built-by-navines-israel">הסיפור מאחורי הכלים</Link></div>
      </Section>

      <Section eyebrow="כלים שימושיים בעברית" title="בדיקה קטנה לפני פעולה גדולה">
        <p className="section-lead">21 כלים קצרים שפועלים בדפדפן ועוזרים לבדוק קישורים, קודי QR, כותרות אימייל, בקשות תשלום, ניסויי אתר, הפניות, קמפיינים וחשבונות לפני שמתקדמים. בלי הרשמה ובלי להעלות את הקלט לשרת.</p>
        <div className="home-tools-list">
          {featuredTools.map((tool, index) => (
            <Link href={`/tools#${tool.id}`} key={tool.id}>
              <span className="editorial-index">0{index + 1}</span>
              <span><strong>{tool.title}</strong><small>{tool.summary}</small></span>
              <span className="editorial-link">לבדיקה</span>
            </Link>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link className="btn-primary" href="/tools">לכל הכלים בעברית</Link>
          <Link className="btn-secondary" href="/blog/qr-email-and-link-safety-tools">למדריך על הכלים החדשים</Link>
          <a className="btn-secondary" href="https://checklink.ai" rel="noopener noreferrer" target="_blank">ל־CheckLink.ai המלא</a>
        </div>
      </Section>

      <Section id="home-process" eyebrow="איך עובדים איתנו" title="תהליך שקוף מהרעיון ועד למערכת פעילה">
        <ol className="process-line">
          {process.map(([title, text], index) => <li key={title}><span>0{index + 1}</span><h2>{title}</h2><p>{text}</p></li>)}
        </ol>
      </Section>

      <Section eyebrow="פתרונות לפי פעילות" title="מכירים את התהליך לפני שנוגעים בטכנולוגיה">
        <div className="solution-directory">
          {featuredSolutions.map((solution) => (
            <Link href={`/solutions/${solution.slug}`} key={solution.slug}>
              <span><small>{solution.eyebrow}</small><strong>{solution.navLabel}</strong></span>
              <p>{trimText(solution.seoDescription, 155)}</p>
            </Link>
          ))}
        </div>
        <Link className="btn-secondary mt-7" href="/solutions">לכל הפתרונות</Link>
      </Section>

      <Section eyebrow="קורסי AI מעשיים" title="לומדים לבנות, לא רק להשתמש בכלים">
        <div className="course-preview">
          <Link href="/courses/ai-for-kids"><small>מסלול לילדים</small><h2>מרעיון למוצר אמיתי</h2><p>חשיבה יצירתית, בניית פרויקטים וליווי שמאפשר להתקדם בקצב הנכון.</p><span>לפרטי המסלול</span></Link>
          <Link href="/courses/ai-for-adults"><small>מסלול לבוגרים</small><h2>מוצרים, תהליכים וכלים חכמים</h2><p>מסלול מעשי לבעלי עסקים, מנהלים, פרילנסרים ויזמים שרוצים לעבוד נכון עם AI.</p><span>לפרטי המסלול</span></Link>
        </div>
      </Section>

      <Section eyebrow="תובנות" title="מידע מעשי לפני שמקבלים החלטה">
        <div className="insights-layout">
          {latestPosts.map((post, index) => (
            <Link className={index === 0 ? "insight-featured" : "insight-secondary"} href={`/blog/${post.slug}`} key={post.slug}>
              <div><span>{post.category}</span><span>{formatBlogDate(post.publishedAt)}</span></div>
              <h2>{post.title}</h2>
              <p>{trimText(post.excerpt, index === 0 ? 210 : 130)}</p>
              <strong>לקריאת המאמר</strong>
            </Link>
          ))}
        </div>
        <Link className="btn-secondary mt-7" href="/blog">לכל המאמרים</Link>
      </Section>

      <section className="home-final-cta">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:px-8 lg:py-20">
          <div><p>הצעד הבא</p><h2>יש לכם רעיון, מערכת או תהליך שצריך לעבוד טוב יותר?</h2><span>שלחו כמה מילים. נבין את הצורך ונציע נקודת התחלה מעשית.</span></div>
          <div className="mt-8 flex shrink-0 flex-wrap gap-3 lg:mt-0"><a className="btn-primary" href={site.whatsappHref} rel="noopener noreferrer" target="_blank">דברו איתנו בוואטסאפ</a><Link className="btn-on-dark" href="/contact">אפשרויות יצירת קשר</Link></div>
        </div>
      </section>
    </HomeExperience>
  );
}
