"use client";

import { useState } from "react";

const actions = [
  {
    name: "לקוח עוקב אחרי משלוח",
    scope: "לקרוא ממערכת ההזמנות רק את הסטטוס, מועד העדכון וקישור המעקב של ההזמנה השייכת ללקוח.",
    test: "התחברו כלקוח בדיקה ונסו לבקש מספר הזמנה של לקוח אחר. השרת צריך לסרב בלי לחשוף פרטי משלוח.",
  },
  {
    name: "לקוח יוצר הזמנה",
    scope: "לחשב את המחיר ולבדוק מלאי בשרת. לשמור מזהה קבוע לכל ניסיון רכישה ולשייך אליו את מספר ההזמנה.",
    test: "נתקו את הרשת אחרי קליטת הבקשה ושלחו אותה שוב עם אותו מזהה. ודאו שנוצרה הזמנה אחת בלבד.",
  },
  {
    name: "עובד שטח מסיים קריאת שירות",
    scope: "לאפשר לעובד לעדכן רק קריאה שהוקצתה לו. לשמור את גרסת הקריאה ואת זהות מי שסגר אותה.",
    test: "העבירו את הקריאה לעובד אחר בזמן שהמכשיר מנותק. בחזרה לרשת, ודאו שהעדכון הישן לא דורס את השינוי.",
  },
];

const interfaces = [
  { name: "עדיין לא בדקנו", step: "בקשו מספק המערכת תיעוד וחשבון בדיקה. בדקו שהגישה כוללת את הפעולה שבחרתם, ולא רק צפייה במידע כללי." },
  { name: "יש ממשק מתועד", step: "בדקו את הפעולה בסביבת ניסוי עם הרשאות מצומצמות. תעדו גם את התשובה במצב של סירוב או עומס." },
  { name: "אין ממשק מתאים", step: "בדקו אם אפשר להוסיף נקודת גישה בשרת שבשליטתכם. במערכת סגורה בררו עם הספק מה מותר לפני שמתחייבים לפיתוח." },
];

export function MobileApiPlanner({ whatsappHref }: { whatsappHref: string }) {
  const [action, setAction] = useState(actions[0]);
  const [connection, setConnection] = useState(interfaces[0]);
  const message = `שלום, אשמח לשיחת היכרות ללא עלות על חיבור אפליקציה לאתר. הפעולה: ${action.name}. מצב הממשק: ${connection.name}.`;

  return (
    <section className="not-prose my-8 border-y border-zinc-500 py-6" aria-labelledby="planner-title">
      <h2 id="planner-title" className="text-2xl font-semibold">מה צריך לבדוק בחיבור שלכם?</h2>
      <div className="my-5 grid gap-4 sm:grid-cols-2">
        <label className="min-w-0 font-semibold">
          הפעולה באפליקציה
          <select className="mt-2 block min-h-12 w-full rounded border border-zinc-500 bg-white px-2 text-base font-normal text-black" value={action.name} onChange={event => setAction(actions[event.target.selectedIndex])}>
            {actions.map(item => <option key={item.name}>{item.name}</option>)}
          </select>
        </label>
        <label className="min-w-0 font-semibold">
          מצב הממשק באתר
          <select className="mt-2 block min-h-12 w-full rounded border border-zinc-500 bg-white px-2 text-base font-normal text-black" value={connection.name} onChange={event => setConnection(interfaces[event.target.selectedIndex])}>
            {interfaces.map(item => <option key={item.name}>{item.name}</option>)}
          </select>
        </label>
      </div>
      <ol aria-live="polite" aria-atomic="true" className="mb-6 list-decimal space-y-3 ps-5 leading-7">
        <li><strong>בדיקת היתכנות: </strong>{connection.step}</li>
        <li><strong>דרישת פיתוח: </strong>{action.scope}</li>
        <li><strong>בדיקת קבלה: </strong>{action.test}</li>
      </ol>
      <a className="btn-primary" href={`${whatsappHref}?text=${encodeURIComponent(message)}`}>לשיחה חינם על החיבור בוואטסאפ</a>
      <p className="mt-3 text-sm">הקישור פותח טיוטה עם שתי הבחירות שלכם. אתם מחליטים אם לשלוח.</p>
    </section>
  );
}
