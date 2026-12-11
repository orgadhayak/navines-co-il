"use client";

import { useState } from "react";

const fields = [
  { label: "פעולות בחודש", initial: "100", min: 1 },
  { label: "דקות לפעולה היום", initial: "6", min: 0 },
  { label: "דקות לבדיקה אחרי האוטומציה", initial: "2", min: 0 },
  { label: "דקות תחזוקה וחריגים בחודש", initial: "120", min: 0 },
];

function duration(minutes: number) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const h = hours === 1 ? "שעה" : hours === 2 ? "שעתיים" : hours + " שעות";
  const m = rest === 1 ? "דקה" : rest + " דקות";
  return hours === 0 ? m : rest === 0 ? h : h + " ועוד " + m;
}

export function AutomationTimeCalculator({ whatsappHref }: { whatsappHref: string }) {
  const [values, setValues] = useState(fields.map(field => field.initial));
  const [count, before, review, maintenance] = values.map(Number);
  const errors = values.map((v, i) => !/^\d{1,6}$/.test(v) || Number(v) < fields[i].min);
  const current = count * before;
  const planned = count * review + maintenance;
  const difference = current - planned;
  const message = "שלום, ניסיתי את מחשבון האוטומציה. אשמח לשיחת היכרות ללא עלות כדי לבדוק תהליך שחוזר אצלנו בעסק.";

  return (
    <section id="automation-calculator" aria-labelledby="calc-title" className="not-prose my-8 scroll-mt-32 border-y border-zinc-500 py-6">
      <h2 id="calc-title" className="text-2xl font-semibold">מחשבון אוטומציה: כמה זמן יתפנה בחודש?</h2>
      <p className="mt-3 leading-7">החליפו את נתוני הדוגמה במספרים של תהליך אחד. ספרו בדיקה שגרתית לכל פעולה בנפרד מזמן התחזוקה החודשי, כדי לא לספור את אותה עבודה פעמיים.</p>
      <div className="my-5 grid gap-4 sm:grid-cols-2">
        {fields.map((field, i) => (
          <label key={field.label} className="flex min-w-0 flex-col justify-between gap-2 font-semibold">
            {field.label}
            <input type="text" inputMode="numeric" dir="ltr"
              className="min-h-12 w-full rounded border border-zinc-500 bg-white px-3 text-right text-base text-black"
              value={values[i]} aria-invalid={errors[i]}
              onChange={event => setValues(values.map((v, index) => i === index ? event.target.value : v))} />
          </label>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true" className="space-y-2 leading-7">
        {!errors.includes(true) ? (
          <>
            <p>היום: {duration(current)} בחודש. אחרי השינוי: {duration(planned)} בחודש.</p>
            <p className="text-xl font-semibold">
              {difference === 0 ? "זמן העבודה לא משתנה" : (difference > 0 ? "חיסכון משוער: " : "תוספת עבודה משוערת: ") + duration(Math.abs(difference)) + " בחודש"}
            </p>
            {difference <= 0 && <p>לפי הנתונים האלה אין חיסכון בזמן. כדאי לבדוק אם שלב אחר בתהליך מתאים יותר או אם המטרה היא דווקא צמצום טעויות.</p>}
          </>
        ) : <p>הזינו מספרים שלמים מ־0 עד 999999. נדרשת לפחות פעולה אחת בחודש.</p>}
      </div>
      <p className="my-4 text-sm leading-6">האומדן אינו כולל זמן הקמה או עלויות כספיות. החישוב מתבצע בדפדפן והמספרים לא נכללים בהודעת הוואטסאפ.</p>
      <a className="btn-primary" href={`${whatsappHref}?text=${encodeURIComponent(message)}`}>לבדיקת התאמה חינם בוואטסאפ</a>
    </section>
  );
}
