import { Section } from "@/components/Section";
import { site } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "יצירת קשר וייעוץ ראשוני חינם לפרויקט תוכנה",
  description: "יש לכם רעיון למערכת, אתר שצריך לשפר או תהליך ידני בעסק? בשיחת ייעוץ ראשונית ללא עלות עם נביא נס נבדוק מה כדאי לעשות קודם. פנו בוואטסאפ, במייל או בטלפון.",
  path: "/contact",
});

const contactActions = [
  {
    label: "בקשו ייעוץ בוואטסאפ",
    href: `${site.whatsappHref}?text=${encodeURIComponent("שלום, הגעתי מעמוד יצירת הקשר ואשמח לייעוץ ראשוני. מה שנרצה לשפר בעסק: ")}`,
    className: "btn-primary",
  },
  {
    label: "שלחו מייל",
    href: `${site.emailHref}?subject=${encodeURIComponent("בקשה לייעוץ ראשוני דרך אתר נביא נס")}`,
    className: "btn-secondary",
  },
  {
    label: "התקשרו עכשיו",
    href: site.phoneHref,
    className: "btn-secondary",
  },
];

export default function ContactPage() {
  return (
    <Section eyebrow="יצירת קשר" title="ייעוץ ראשוני חינם לפרויקט שלכם" titleAs="h1" className="lg:py-14">
      <div className="max-w-5xl border-y py-8" style={{ borderColor: "var(--border)" }}>
        <div>
          <div>
            <p className="max-w-2xl text-xl leading-9 text-zinc-200">
              איזה תהליך בעסק הייתם רוצים לקצר? ספרו לנו איך הוא עובד היום ומה הייתם רוצים שיקרה במקום. בשיחת היכרות ללא עלות נבדוק יחד אם נכון לשפר כלי קיים, לחבר בין מערכות או לפתח משהו חדש. גם רעיון שעוד לא הפך לאפיון מספיק לשיחה.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {contactActions.map((action) => {
                return (
                  <a className={`${action.className} justify-center`} href={action.href} key={action.href}>
                    {action.label}
                  </a>
                );
              })}
            </div>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">למשל: ״אנחנו מעתיקים הזמנות מהחנות למערכת המלאי בכל בוקר״. אין צורך לצרף סיסמאות, חשבוניות או פרטי לקוחות. השיחה הראשונית חינם; פיתוח או בדיקה מעמיקה מתומחרים בנפרד, רק אם מחליטים להתקדם.</p>

            <div className="mt-10 grid gap-8 border-t pt-7 text-base text-zinc-300 sm:grid-cols-2" style={{ borderColor: "var(--border)" }}>
              <div>
                <strong className="block text-lg text-white">{site.hebrewLegalName}</strong>
                <span className="mt-2 block">{site.companyNumberLabel}</span>
                <span className="mt-2 block">{site.hebrewAddress}</span>
              </div>

              <div className="sm:border-r sm:pr-8" style={{ borderColor: "var(--border)" }}>
                <a className="english-tech block font-semibold text-white transition hover:text-glowred" dir="ltr" href={site.phoneHref}>
                  {site.phone}
                </a>
                <a className="english-tech mt-2 block font-semibold text-white transition hover:text-glowred" dir="ltr" href={site.emailHref}>
                  {site.email}
                </a>
                <a
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-glowred transition hover:text-white"
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.hebrewAddress)}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  פתיחה במפה
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
