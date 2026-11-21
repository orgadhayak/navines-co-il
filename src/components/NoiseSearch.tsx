import Link from "next/link";

export const noisePluginUrl = "https://chatgpt.com/plugins/plugin_asdk_app_6adad1c405e4819199342555c9688f6e";
export const noiseDashboardUrl = "https://talktodata.navines.com/noise/dashboard";
export const noiseArticlePath = "/blog/noise-google-bing-yandex-chatgpt";

export function NoiseSearchOverview() {
  return <section className="border-y" style={{ borderColor: "var(--border)", background: "var(--surface-soft)" }} aria-labelledby="noise-search-title">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <p className="section-eyebrow">Noise מבית TalkToData · פלאג ל־ChatGPT</p>
      <h2 id="noise-search-title" className="mt-3 max-w-4xl text-3xl font-semibold leading-tight text-white md:text-4xl">גוגל, בינג ויאנדקס. להבין את החיפוש בשיחה אחת.</h2>
      <p className="mt-5 max-w-4xl text-lg leading-8 text-zinc-300">מחברים חשבון מורשה, בוחרים את האתר בדשבורד וממשיכים בצ׳ט שכבר התחלתם. אפשר לחקור שאילתות, עמודים, קליקים, חשיפות, אינדוקס ומפות אתר, ולבקש פעולות ניהול נתמכות לפי הרשאות הספק. אפשר להתחיל עם מקור אחד ולצרף את האחרים בהמשך.</p>
      <div className="mt-7 flex flex-wrap gap-3"><a className="btn-primary" href={noisePluginUrl}>פתיחת Noise ב־ChatGPT</a><a className="btn-secondary" href={noiseDashboardUrl}>כניסה לדשבורד Noise</a><Link className="editorial-link inline-flex items-center" href={noiseArticlePath}>למדריך בעברית</Link></div>
      <div className="mt-10 grid gap-7 md:grid-cols-3">
        {[
          ["Google Search Console", "ביצועי חיפוש לפי שאילתות ועמודים, בדיקת כתובות ואינדוקס ומפות אתר לפי המידע שגוגל מחזיר."],
          ["Microsoft Bing Webmaster", "תנועה ושאילתות בחיפוש בינג, אותות סריקה, קישורים והגדרות נתמכות. אפשר לבקש הגשת כתובות לסריקה בהתאם להרשאות."],
          ["Yandex Webmaster", "פרטי אתר מאומת, אבחון, דוחות חיפוש ואינדוקס זמינים, מפות אתר ובקשות סריקה נתמכות. חשבון מחובר אינו מבטיח שהספק כבר הכין דוחות."]
        ].map(([title, text]) => <article key={title} className="border-t pt-5" style={{ borderColor: "var(--border)" }}><h3 className="text-xl font-semibold text-white" dir="ltr">{title}</h3><p className="mt-3 leading-8 text-zinc-300">{text}</p></article>)}
      </div>
      <p className="mt-8 max-w-4xl leading-8 text-zinc-300"><strong className="text-white">3 ימי ניסיון לחשבונות זכאים.</strong> הניסיון מתחיל אחרי קישור הפלאג ושמירת הנכס המורשה הראשון. לאחר מכן: 20 דולר לחודש או 50 דולר לשלושה חודשים, במנוי Noise נפרד. החלפת נכס אינה מאפסת את הניסיון.</p>
      <p className="mt-3 max-w-4xl leading-8 text-zinc-400">הפלאג והתוסף לכרום מותקנים בנפרד. הפלאג עובד מול שירותי החיפוש דרך TalkToData; התוסף בודק את העמוד שנבחר בדפדפן. אין העברת דוחות אוטומטית ביניהם, ואין הבטחה לאינדוקס או לשיפור דירוג.</p>
    </div>
  </section>;
}

export function NoiseSearchArticleBody() {
  return <div className="prose prose-invert mt-10 max-w-none prose-headings:font-semibold prose-headings:text-white prose-p:leading-8 prose-p:text-zinc-300 prose-li:text-zinc-300 prose-a:text-glowred">
    <h2>להתחיל בשאלה עסקית, ולהגיע לנתוני המקור</h2>
    <p>עמוד חשוב איבד כניסות, מוצר מקבל חשיפות בלי קליקים, או אתר חדש עדיין לא מציג דוחות. במקום להעתיק מספרים מכמה מסכים, Noise מבית TalkToData מאפשר לשאול על נתוני החיפוש המורשים שלכם בתוך ChatGPT. הפלאג מחבר את Google Search Console, Microsoft Bing Webmaster ו־Yandex Webmaster, ושומר על ההקשר של האתר ומנוע החיפוש בכל תשובה.</p>
    <p>אפשר לעבוד בעברית או באנגלית. המוצר מתאים לבעלי אתרים וחנויות, אנשי SEO, צוותי תוכן, מפתחים וגם סטודנטים שלומדים לנתח אתר שיש להם הרשאה אליו. הנתונים מגיעים מחשבונות החיפוש, ולכן האתר יכול להיות בנוי ב־WordPress, Wix, Shopify או מערכת אחרת. זו אינה הרשאת ניהול למערכת האתר עצמה.</p>
    <div className="not-prose my-7 flex flex-wrap gap-3"><a className="btn-primary" href={noisePluginUrl}>פתיחת הפלאג ב־ChatGPT</a><a className="btn-secondary" href={noiseDashboardUrl}>חיבור האתר בדשבורד</a></div>

    <h2>כך מתחברים וחוזרים לאותה שיחה</h2>
    <ol>
      <li>פותחים את Noise ב־ChatGPT ומבקשים לבדוק את החיבור. הפלאג מספק קישור אישי להמשך ההגדרה.</li>
      <li>נרשמים או מתחברים ל־TalkToData. משם ממשיכים לדשבורד Noise ומאשרים את הגישה אצל ספק החיפוש הרצוי.</li>
      <li>בוחרים ושומרים את הנכס המורשה בדשבורד. אפשר לחבר מקור אחד או כמה מקורות; לכל ספק בחירה נפרדת.</li>
      <li>חוזרים לשיחה הקיימת וכותבים: ״חיברתי את האתר ב־Noise. בדוק את החיבור וציין איזה נכס נבחר בכל מקור לפני שתציג נתונים.״</li>
    </ol>
    <p>לא צריך להתחיל צ׳ט חדש אחרי כל חיבור. הבחירה בדשבורד מספקת נקודת בקרה ברורה כשמנהלים כמה אתרים. שינוי הבחירה ב־Noise אינו מחליף את החיבורים של פלאגים אחרים ב־TalkToData.</p>

    <h2>מה אפשר לשאול על כל מנוע חיפוש?</h2>
    <ul>
      <li><strong>גוגל:</strong> בקשו להשוות תקופות, לבדוק שאילתות ועמודים, להפריד בין מכשירים ומדינות, לבדוק כתובת או לעיין במפות האתר.</li>
      <li><strong>בינג:</strong> חקרו תנועה, שאילתות, עמודים, קישורים ומצב סריקה. זמינות הדוחות וטווחי הזמן נקבעים על ידי Bing Webmaster.</li>
      <li><strong>יאנדקס:</strong> בדקו פרטי נכס, אבחון, היסטוריית חיפוש ואינדוקס, שאילתות ומפות אתר כאשר הנתונים זמינים ב־Yandex Webmaster.</li>
    </ul>
    <p>אין לחבר את מספרי שלושת המנועים אוטומטית לדוח אחד כאילו נמדדו באותה שיטה. בקשו לציין מקור, נכס, תקופה, פילטרים ומגבלות. אם ספק מחזיר שהנתונים טרם נטענו, זו אינה תוצאה של אפס קליקים ואינה הוכחה שהחיבור נכשל.</p>

    <h2>שלוש בקשות שאפשר להתחיל מהן</h2>
    <blockquote><p>״בגוגל, השווה את 28 הימים המלאים האחרונים לתקופה הקודמת. אילו עמודים איבדו קליקים? ציין את הנכס ואת התאריכים, והפרד בין נתונים לבין השערות.״</p></blockquote>
    <blockquote><p>״בדוק את מפות האתר ואת אותות הסריקה הזמינים בבינג וביאנדקס. ציין מה דורש בדיקה, בלי לשנות שום הגדרה.״</p></blockquote>
    <blockquote><p>״הכן תדריך למפתח על העמוד שבחרתי: מה הנתונים מראים, מה עדיין לא ידוע, ואיך נמדוד אם שינוי עזר.״</p></blockquote>

    <h2>גם פעולות ניהול, כשהספק וההרשאות מאפשרים</h2>
    <p>Noise כולל פעולות נתמכות כגון הגשת מפות אתר, בקשות סריקה בבינג וביאנדקס וניהול הגדרות מסוימות אצל הספק. מבקשים פעולה מפורשת עם האתר והיעד המדויקים, ומאשרים כשנדרש. קבלת הבקשה אצל מנוע החיפוש אינה אישור שהעמוד כבר נסרק או אונדקס. הפלאג אינו משנה את תוכן האתר או מפרסם קוד.</p>

    <h2>איך משלבים את התוסף לכרום, כלי SEO ו־Codex?</h2>
    <p>הפלאג עוזר לזהות עמוד שדורש תשומת לב מתוך נתוני החיפוש. <a href="https://chromewebstore.google.com/detail/navines-noise/nlhpkfadkikhcaplbjeaehkiajhpiigi">תוסף NAVINES NOISE לכרום</a> בודק את העמוד הפעיל לאחר לחיצה ומציג אותות של SEO, תוכן, ביצועים, אמון ונגישות. אלו שני מוצרים משלימים, עם התקנות וזרימות מידע נפרדות.</p>
    <p>ב־<a href="https://seo.navines.com/he/">NAVINES SEO Lab</a> אפשר להמשיך לכלים חינמיים: תצוגת כותרת ותיאור בתוצאות, בדיקת מפת XML, עבודה עם robots.txt ובדיקת נתונים מובנים. כל כלי מסביר את גבולות הבדיקה שלו.</p>
    <p>אפשר להעביר ממצאים שבחרתם ל־Codex או למפתח מורשה כדי לתכנן ולבדוק שינוי באתר. הגישה למאגר הקוד, הבדיקות והפריסה הן הרשאה נפרדת. אין העברה אוטומטית של דוח התוסף לפלאג, ואין צורך לתת שליטה במסך עבור בקשה שהפלאג כבר תומך בה דרך API. משימות מתוזמנות תלויות בכלים שהסביבה המארחת מציעה; Noise עצמו אינו מפעיל מתזמן רקע עצמאי.</p>

    <h2>פרטיות, מחיר והגבולות שכדאי להכיר</h2>
    <p>הנתונים המבוקשים עוברים מספק החיפוש דרך שרתי TalkToData אל הצ׳ט. הרשאות החיבור נשמרות באופן מוצפן לצורך המשך הגישה. מדיניות התוסף המקומי לכרום אינה זהה למדיניות הפלאג המקוון; עיינו ב־<a href="https://talktodata.navines.com/noise/privacy">מדיניות הפרטיות של Noise</a> לפני החיבור, ואל תשלחו סיסמאות או מפתחות בצ׳ט.</p>
    <p>המחיר הוא 20 דולר לחודש או 50 דולר לשלושה חודשים. לחשבונות זכאים יש 3 ימי ניסיון, שמתחילים לאחר קישור הפלאג ושמירת הנכס המורשה הראשון. החלפת אתר אינה מתחילה ניסיון חדש. דוחות עשויים להתעכב, להיות חלקיים או לא להיות זמינים בגלל תנאי הספק. אין הבטחה לדירוג, לאינדוקס או לתוצאה עסקית.</p>

    <h2>מקורות וקריאה נוספת</h2>
    <ul>
      <li><a href="https://talktodata.navines.com/noise">Noise: המוצר, היכולות ותהליך החיבור</a></li>
      <li><a href="https://developers.google.com/webmaster-tools">Google Search Console API</a></li>
      <li><a href="https://www.bing.com/webmasters/">Microsoft Bing Webmaster Tools</a></li>
      <li><a href="https://yandex.com/dev/webmaster/doc/en/reference/errors">Yandex: משמעות מצבי הנתונים וקודי השגיאה</a></li>
    </ul>
    <p>מדריך מאת צוות NAVINES ISRAEL LTD, עודכן ב־21 בנובמבר 2026. תיאור יכולות המוצר מבוסס על המימוש הקיים; הזמינות בפועל תלויה בחיבור, בהרשאות, בספק ובכלים שפורסמו בסביבת השיחה.</p>
    <p><Link href="/products/navines-noise">לעמוד Noise בעברית</Link> · <Link href="/blog/navines-noise-website-intelligence-extension">המדריך הנפרד לתוסף לכרום</Link></p>
  </div>;
}
