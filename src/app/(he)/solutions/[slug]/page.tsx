import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandInline } from "@/components/BrandInline";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { Section } from "@/components/Section";
import { solutionPages } from "@/data/solutions";
import { site } from "@/data/site";
import { breadcrumbSchema, createMetadata } from "@/lib/seo";

type AccountantConnection = NonNullable<(typeof solutionPages)[number]["accountantConnection"]>;

export function generateStaticParams() {
  return solutionPages.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutionPages.find((item) => item.slug === slug);
  if (!solution) return {};

  return createMetadata({
    title: solution.metaTitle || solution.title,
    description: solution.seoDescription,
    path: `/solutions/${solution.slug}`,
  });
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutionPages.find((item) => item.slug === slug);
  if (!solution) notFound();
  const isAmazonSellerSolution = solution.slug === "amazon-sellers";
  const isFreelancerSolution = solution.slug === "freelancers";
  const isAccountantSolution = solution.slug === "accountants";
  const showStandaloneTalkToData = solution.slug !== "freelancers" && !isAmazonSellerSolution;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: solution.faq.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: solution.title,
    description: solution.seoDescription,
    provider: { "@type": "Organization", name: site.hebrewLegalName, url: site.url },
    areaServed: "IL",
    serviceType: solution.navLabel,
    url: `${site.url}/solutions/${solution.slug}`,
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "בית", href: "/" },
          { name: "פתרונות", href: "/solutions" },
          { name: solution.navLabel, href: `/solutions/${solution.slug}` },
        ])}
      />

      <Section eyebrow={solution.eyebrow} title={solution.title} titleAs="h1" className="py-8 lg:py-12">
        <div className="grid gap-5 lg:grid-cols-[1fr_0.72fr] lg:items-start">
          <div>
            <p className="max-w-4xl text-lg leading-8 text-zinc-300">
              <BrandInline text={solution.summary} />
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn-primary" href={isAccountantSolution ? `${site.whatsappHref}?text=${encodeURIComponent("שלום, נשמח לייעוץ על אוטומציה במשרד הנהלת חשבונות או רואי חשבון. התהליך שנרצה לבדוק הוא: ")}` : site.whatsappHref}>
                {isAccountantSolution ? "ייעוץ חינם לאוטומציה במשרד" : "דברו איתנו בוואטסאפ"}
              </a>
              <Link className="btn-secondary" href="/services/chatgpt-business-data">
                לדבר עם הנתונים
              </Link>
            </div>
          </div>
          <div className="command-glass rounded-[1.55rem] p-5">
            <p className="text-sm font-semibold text-glowred">ממשק חכם לעסק</p>
            <h2 className="mt-2 text-2xl font-semibold leading-tight text-white">{solution.talkToData.title}</h2>
            <p className="mt-3 text-base leading-7 text-zinc-300">
              <BrandInline text={solution.talkToData.text} />
            </p>
          </div>
        </div>
      </Section>

      {isFreelancerSolution ? <FreelancerCrmSection /> : null}

      {isAccountantSolution ? (
        <Section eyebrow="תהליך העבודה במשרד" title="מהמסמך שהגיע עד המשימה שנסגרה" className="py-5 lg:py-8">
          <div className="max-w-4xl space-y-5 text-lg leading-8 text-zinc-300">
            <p>מגדירים לכל לקוח מקורות מידע מורשים, אחראי טיפול וסטטוס ברור. מסמך חדש משויך לתיק, חומר חסר מופיע ברשימת השלמות, והצוות רואה מה מוכן לבדיקה ומה עדיין ממתין. תזכורת או תשובה ללקוח נשלחת רק לפי כללי האישור שנקבעו עם המשרד.</p>
            <p>כאשר צוואר הבקבוק הוא הקלדת מסמכים, מתחילים ב<Link className="editorial-link" href="/blog/ai-invoice-scanning-and-filtering">סריקת חשבוניות, סינון ואימות שדות</Link>. כשהבעיה רחבה יותר, <Link className="editorial-link" href="/services/ai-automation">שירות האוטומציה העסקית</Link> מחבר בין השלבים, ההתראות ואנשי הצוות.</p>
            <h3 className="text-2xl font-semibold text-white">מיפוי לפני שמתחברים</h3>
            <p>בשיחת האפיון מתארים את המערכות, מי עובד בכל תיק ואילו משימות מתעכבות. חיבור ל־Morning, ריווחית או מערכת אחרת נבחן לפי המוצר המדויק, הגרסה וההרשאות; עצם קיום API אצל הספק אינו אומר שקיים חיבור מוכן או שכל פעולה נתמכת. אין צורך לשלוח סיסמאות או מסמכי לקוח בשיחה הראשונה.</p>
            <p>לצורך שאלות על מידע שכבר נמצא בתוכנה, בודקים <Link className="editorial-link" href="/services/business-systems-chatgpt-integration">חיבור מורשה של מערכות המשרד ל־ChatGPT</Link>. קריאה וסיכום אינם אישור לרישום, תשלום או דיווח חשבונאי.</p>
            <h3 className="text-2xl font-semibold text-white">איך בוחנים אם הפתרון מתאים?</h3>
            <p>בחרו משימה אחת, למשל הכנת רשימת מסמכים חסרים בסוף החודש. לשיחת האפיון מספיק להגיע עם שמות התוכנות, מספר התיקים המשוער ומי שמאשר כל פנייה. אל תשלחו תיקי לקוחות, חשבוניות או פרטי כניסה.</p>
            <p>אפשר להתחיל ב<Link className="editorial-link" href="/blog/business-automation-start#automation-calculator">חישוב זמן העבודה במשרד</Link>. ספרו כמה רשימות מכינים בחודש ומה משך ההכנה והבקרה לכל תיק.</p>
            <p>מתחילים בתהליך מוגדר ובודקים זמן טיפול, מספר השלמות ותיקונים, הפרדת הרשאות ותיעוד של כל אישור. רק לאחר בדיקה מול הצוות מחליטים אם להרחיב לתיקים ולתהליכים נוספים. אין הבטחה לחיסכון קבוע או לדיוק מוחלט.</p>
            <Link className="editorial-link" href="/blog/accountants-ai-data-automation">דוגמה לתהליך עבודה מבוקר עם AI במשרד רואי חשבון</Link>
          </div>
        </Section>
      ) : null}

      {solution.urgent ? (
        <section className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="rounded-[1.6rem] border border-red-400/35 bg-gradient-to-br from-red-950/60 via-red-500/10 to-black p-5 shadow-[0_0_48px_rgba(239,68,68,0.18)]">
            <p className="text-sm font-semibold text-red-200">טיפול דחוף ומסודר</p>
            <h2 className="mt-2 text-3xl font-semibold leading-tight text-white">{solution.urgent.title}</h2>
            <p className="mt-3 max-w-5xl text-lg leading-8 text-red-50/90">
              <BrandInline text={solution.urgent.text} />
            </p>
            <a className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full border border-red-200/35 bg-red-500/22 px-6 py-3 text-base font-semibold text-white shadow-[0_0_28px_rgba(239,68,68,0.24)] transition hover:-translate-y-0.5 hover:bg-red-500/30" href={site.whatsappHref}>
              {solution.urgent.cta}
            </a>
          </div>
        </section>
      ) : null}

      {solution.highlight ? (
        <Section eyebrow="שירות מלא" title={solution.highlight.title} className="py-5 lg:py-8">
          <p className="max-w-5xl text-lg leading-8 text-zinc-300">
            <BrandInline text={solution.highlight.text} />
          </p>
        </Section>
      ) : null}

      {isAmazonSellerSolution ? <AmazonIQSolutionSection /> : null}

      {isAmazonSellerSolution ? (
        <Section eyebrow="צמיחה מחוץ ל אמזון" title="אתר SEO עצמאי שמוביל לקוחות לעמודי המוצרים" className="py-5 lg:py-8">
          <Link className="command-glass group block rounded-[1.35rem] p-5 transition hover:-translate-y-0.5 hover:border-purple-200/45" href="/services/amazon-seller-seo-website">
            <h2 className="text-2xl font-semibold text-white">אתר צמיחה אורגנית למוכרי אמזון</h2>
            <p className="mt-3 max-w-4xl text-lg leading-8 text-zinc-300">
              בונים אתר בינלאומי שמציג את המוצרים, יוצר תוכן עשיר לפי מדינה ושפה, מושך תנועה ממנועי חיפוש ומפנה לקוחות לעמודי אמזון שלכם. זה לא מחליף את אמזון, אלא מוסיף שכבת צמיחה שנמצאת בשליטת המותג.
            </p>
            <span className="mt-4 inline-flex text-base font-semibold text-silver transition group-hover:text-white">
              לעמוד השירות
            </span>
          </Link>
        </Section>
      ) : null}

      <Section eyebrow="למי זה מתאים" title="מי מרוויח מהפתרון הזה?" className="py-5 lg:py-8">
        <CompactList items={solution.whoFor} />
      </Section>

      <Section eyebrow="מה זה פותר" title="פחות עבודה ידנית, יותר סדר ושליטה" className="py-5 lg:py-8">
        <CompactList items={solution.problems} />
      </Section>

      {showStandaloneTalkToData ? (
        <Section eyebrow="לדבר עם הנתונים" title={solution.talkToData.title} className="py-5 lg:py-8">
          <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <article className="command-glass rounded-[1.6rem] p-5">
              <p className="text-lg leading-8 text-zinc-300">
                <BrandInline text={solution.talkToData.text} />
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a className="btn-primary" href={site.whatsappHref}>
                  רוצים להבין מה אפשר לשאול? כתבו לנו
                </a>
                <a className="btn-secondary" href="https://talktodata.navines.com" rel="noreferrer" target="_blank"> לצפייה ב TalkToData </a>
              </div>
            </article>
            <article className="command-glass rounded-[1.6rem] p-5">
              <h2 className="text-2xl font-semibold text-white">דוגמאות לשאלות שאפשר לשאול</h2>
              <div className="mt-4 grid gap-2">
                {solution.talkToData.examples.map((example) => (
                  <div className="dashboard-row rounded-full px-4 py-3 text-base font-semibold text-zinc-200" key={example}>
                    {example}
                  </div>
                ))}
              </div>
            </article>
          </div>
        </Section>
      ) : null}

      <Section eyebrow="מה נביא נס בונה" title="פתרון קטן או מערכת מלאה, לפי מה שהעסק באמת צריך" className="py-5 lg:py-8">
        <div className="grid gap-4 lg:grid-cols-3">
          <InfoColumn title="שימושים מעשיים" items={solution.useCases} />
          <InfoColumn title="מה בונים בפועל" items={solution.builds} />
          <InfoColumn title="איך זה חוסך זמן" items={solution.savings} />
        </div>
      </Section>

      {solution.disclaimer ? (
        <section className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="rounded-[1.25rem] border border-purple-200/18 bg-purple-500/10 p-4 text-base leading-7 text-zinc-300">
            <strong className="text-white">חשוב לדעת: </strong>
            {solution.disclaimer}
          </div>
        </section>
      ) : null}

      <Section eyebrow="קישורים שימושיים" title="המשיכו למקומות שיעזרו להבין את התמונה" className="py-5 lg:py-8">
        <div className="flex flex-wrap gap-3">
          {solution.internalLinks.map((link) => (
            <Link className="tag hover:bg-purple-500/12" href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
          <Link className="tag hover:bg-purple-500/12" href={`/blog/${solution.blogSlug}`}>
            מאמר קשור
          </Link>
        </div>
      </Section>

      <Section eyebrow="שאלות נפוצות" title="תשובות קצרות לפני שמתחילים" className="py-5 lg:py-8">
        <div className="grid gap-3">
          {solution.faq.map((faq) => (
            <details className="command-glass rounded-[1.25rem] p-4" key={faq.question}>
              <summary className="cursor-pointer text-xl font-semibold text-white">{faq.question}</summary>
              <p className="mt-3 text-base leading-7 text-zinc-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Section>

      <CTA
        title="רוצים לבדוק אם זה מתאים לעסק שלכם?"
        text="שלחו לנו הודעה קצרה בוואטסאפ: מה העסק עושה, איפה הנתונים נמצאים ומה הייתם רוצים להבין מהר יותר. נענה בצורה פשוטה, חברית ומעשית."
      />
      {solution.accountantConnection ? (
        <AccountantConnectionSection content={solution.accountantConnection} />
      ) : null}
    </>
  );
}

function FreelancerCrmSection() {
  const template = [
    "לקוח,מקור הפנייה,שירות,שלב,פעולה הבאה,תאריך מעקב,מצב תשלום",
    "לקוח לדוגמה א,המלצה,עיצוב,הצעה נשלחה,לבדוק אם יש שאלות,,טרם חויב",
    "לקוח לדוגמה ב,אתר,ייעוץ,עבודה נמסרה,לוודא קבלת חשבונית,,ממתין לתשלום",
  ].join("\r\n");
  const items = [
    "לידים שמגיעים ממקורות שונים",
    "לקוחות ופרטי קשר",
    "הצעות מחיר והסטטוס שלהן",
    "משימות ומועדי ביצוע",
    "חשבוניות ותשלומים שמחכים לטיפול",
    "תזכורות למעקב",
    "פניות מוואטסאפ, מייל וטופס האתר",
    "דוח מצב שבועי על מה פתוח ומה דחוף",
  ];

  return (
    <Section eyebrow="סדר בעבודה העצמאית" title="CRM לפרילנסרים בלי מערכת מסובכת" className="py-5 lg:py-8">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="max-w-3xl text-lg leading-8 text-zinc-300">
            CRM לפרילנסרים לא חייב להיות מערכת כבדה. אפשר לבנות סביבת ניהול לקוחות לפרילנסרים שמרכזת את המידע שכבר מגיע מהאתר, מהמייל ומוואטסאפ, ומוסיפה אוטומציה לפרילנסרים רק במקומות שבהם היא באמת חוסכת עבודה.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-400">
            התחילו עם שתי שורות לדוגמה בגיליון. החליפו אותן בפניות שלכם, קבעו פעולה ותאריך מעקב לכל לקוח ומיינו לפי התאריך הקרוב. אם אתם עדיין מעתיקים פניות ידנית מדי יום, אפשר לחבר את הטופס באתר למערכת.
          </p>
          <a className="editorial-link mt-4 inline-block" download="navines-freelance-crm.csv" href={`data:text/csv;charset=utf-8,${encodeURIComponent("\uFEFF" + template)}`}>
            הורדת תבנית מעקב לקוחות בחינם (CSV)
          </a>
        </div>
        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {items.map((item) => (
            <li className="border-r pr-4 text-base leading-7 text-zinc-300" style={{ borderColor: "var(--border-strong)" }} key={item}>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

function AmazonIQSolutionSection() {
  return (
    <Section eyebrow="AmazonIQ" title="AmazonIQ: שכבת המודיעין של פעילות אמזון" className="py-5 lg:py-8">
      <div className="grid gap-5 lg:grid-cols-[1.08fr_0.92fr]">
        <article className="command-glass rounded-xl p-5">
          <p className="max-w-4xl text-lg leading-8 text-zinc-300">
            AmazonIQ נבנה במיוחד למוכרי אמזון. הוא מחבר את החשבון בהרשאה לקריאה בלבד ומספק דשבורד מובנה לצד GPT ייעודי לחקירת הזמנות, ליסטינגים, עמלות, מלאי FBA, דוחות וסימנים שדורשים בדיקה. הוא אינו שולח הודעות לקונים, אינו מנהל השעיות ואינו מבצע פעולות בחשבון.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="btn-primary" href="/products/amazoniq">לפרטי AmazonIQ בעברית</Link>
            <a aria-label="לפתוח את AmazonIQ באתר החיצוני" className="btn-secondary" href="https://iq.navines.com/" rel="noopener noreferrer" target="_blank">לפתוח את AmazonIQ</a>
          </div>
        </article>
        <aside className="border-r-2 border-sky-400 bg-sky-50/60 p-5 dark:bg-sky-950/15">
          <p className="text-sm font-semibold text-sky-700 dark:text-sky-200">מוצר מודיעין, לא שירות ניהול</p>
          <p className="mt-3 text-lg leading-8 text-slate-700 dark:text-zinc-300">
            AmazonIQ מיועד לקריאה, חקירה והצגת מידע. שירותי הניהול והליווי של נביא נס הם שירות אנושי נפרד לתוכן, תפעול, תיעדוף וטיפול במצבים שדורשים עבודה מקצועית.
          </p>
        </aside>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {[
          ["Dashboard", "תמונה מובנית של מכירות, הזמנות, ליסטינגים, עמלות, מלאי ודוחות זמינים."],
          ["GPT", "שאלות בשפה טבעית, השוואת תקופות, בדיקת ASIN ו SKU וחקירת שינוי לפי הנתונים שהוחזרו."],
          ["What If", "בחינת תרחישי מלאי, עמלות ותרומה על בסיס הנחות מפורשות, המסומנים כהערכות בלבד."],
        ].map(([title, text]) => (
          <article className="border-t pt-4" key={title} style={{ borderColor: "var(--border)" }}>
            <h3 className="text-xl font-semibold" style={{ color: "var(--text)" }}>{title}</h3>
            <p className="mt-2 text-base leading-7" style={{ color: "var(--text-muted)" }}>{text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

function AccountantConnectionSection({ content }: { content: AccountantConnection }) {
  return (
    <>
      <Section eyebrow="חיבור לאיש מקצוע מתאים" title={content.title} className="py-5 lg:py-8">
        <div className="grid gap-5 lg:grid-cols-[1.04fr_0.96fr]">
          <article className="command-glass rounded-xl p-5">
            <div className="grid gap-4 text-lg leading-8 text-zinc-300">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>
                  <BrandInline text={paragraph} />
                </p>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="btn-primary" href={site.whatsappHref}>
                צריכים חיבור לרואה חשבון מתאים? דברו איתנו בוואטסאפ
              </a>
              <a className="btn-secondary" href={site.phoneHref}>
                התקשרו עכשיו
              </a>
            </div>
          </article>
          <aside className="rounded-xl border border-purple-200/16 bg-black/40 p-5">
            <h2 className="text-2xl font-semibold text-white">פרטי קשר מהירים</h2>
            <div className="mt-4 grid gap-3 text-base text-zinc-300">
              <a className="english-tech font-semibold text-silver hover:text-white" dir="ltr" href={site.phoneHref}>{site.phone}</a>
              <a className="english-tech font-semibold text-silver hover:text-white" dir="ltr" href={site.emailHref}>{site.email}</a>
              <p>שלחו לנו בקצרה מה סוג העסק, איפה אתם מוכרים ומה צריך לסדר, ונכוון אתכם לשלב הבא.</p>
            </div>
          </aside>
        </div>
      </Section>

      <Section eyebrow="אפיון לפני חיבור" title={content.checklistTitle} className="py-5 lg:py-8">
        <div className="grid gap-5 lg:grid-cols-[1fr_0.72fr]">
          <InfoColumn title="מה אנחנו בודקים לפני שמכוונים" items={content.checklist} />
          <InfoColumn title="למי זה יכול להתאים" items={content.audiences} />
        </div>
      </Section>

      <Section eyebrow="בחירה רגועה ומקצועית" title={content.trustTitle} className="py-5 lg:py-8">
        <div className="grid gap-5 lg:grid-cols-[0.88fr_1.12fr]">
          <article className="command-glass rounded-xl p-5">
            <p className="text-lg leading-8 text-zinc-300">
              <BrandInline text={content.trustText} />
            </p>
          </article>
          <InfoColumn title="סימנים שכדאי לבדוק לפני שמתקדמים" items={content.trustChecks} />
        </div>
      </Section>

      <Section eyebrow="תיאום ציפיות" title={content.pricingTitle} className="py-5 lg:py-8">
        <div className="rounded-xl border border-purple-200/16 bg-purple-500/8 p-5">
          <p className="max-w-5xl text-lg leading-8 text-zinc-300">
            <BrandInline text={content.pricingText} />
          </p>
        </div>
      </Section>

      <Section eyebrow="טכנולוגיה וחשבונאות" title={content.techTitle} className="py-5 lg:py-8">
        <div className="grid gap-5 lg:grid-cols-[0.86fr_1.14fr]">
          <article className="command-glass rounded-xl p-5">
            <p className="text-lg leading-8 text-zinc-300">
              <BrandInline text={content.techText} />
            </p>
            <div className="mt-5 grid gap-2 text-base font-semibold">
              <Link className="text-silver hover:text-white" href="/services/chatgpt-business-data">TalkToData וחיבור נתונים אל ChatGPT</Link>
              <Link className="text-silver hover:text-white" href="/blog/ai-invoice-scanning-and-filtering">מדריך סריקת חשבוניות עם AI</Link>
              <Link className="text-silver hover:text-white" href="/services/ai-automation">AI ואוטומציה לעסקים</Link>
              <Link className="text-silver hover:text-white" href="/solutions/amazon-sellers">פתרונות למוכרי אמזון</Link>
              <Link className="text-silver hover:text-white" href="/contact">יצירת קשר</Link>
            </div>
          </article>
          <InfoColumn title="איפה נביא נס יכולה לעזור בצד הטכנולוגי" items={content.techItems} />
        </div>
      </Section>

      <section className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="rounded-lg border border-purple-200/18 bg-black/55 p-4 text-base leading-7 text-zinc-300">
          <strong className="text-white">הבהרה חשובה: </strong>
          {content.disclaimer}
        </div>
      </section>
    </>
  );
}

function CompactList({ items }: { items: string[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <div className="dashboard-row rounded-[1.2rem] p-4 text-lg leading-8 text-zinc-200" key={item}>
          {item}
        </div>
      ))}
    </div>
  );
}

function InfoColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="command-glass rounded-[1.45rem] p-5">
      <h2 className="text-2xl font-semibold text-white">{title}</h2>
      <ul className="mt-4 grid gap-3">
        {items.map((item) => (
          <li className="rounded-[1rem] border border-white/10 bg-black/25 px-4 py-3 text-base leading-7 text-zinc-300" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
