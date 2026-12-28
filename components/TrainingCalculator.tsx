"use client";

import { useState } from "react";
import type { Locale } from "@/i18n/routing";

const defaults = { learners: "24", minutes: "120", turn: "20", classes: "1", unit: "", fixed: "" };
const fields = [
  ["learners", "Learners per class", "الطلبة في كل شعبة"],
  ["minutes", "Available minutes per class", "الدقائق المتاحة لكل شعبة"],
  ["turn", "Minutes per turn with handover", "دقائق الجولة مع التبديل"],
  ["classes", "Classes sharing the headsets", "الشعب التي تتشارك النظارات"],
  ["unit", "Cost per headset", "تكلفة النظارة الواحدة"],
  ["fixed", "All other costs for all classes", "باقي التكاليف لكل الشعب معًا"],
] as const;

function parseValue(text: string, money: boolean) {
  const normalized = text.trim().replace(/[٠-٩]/g, digit => String(digit.charCodeAt(0) - 1632)).replace("٫", ".");
  if (money) return /^\d{1,10}(\.\d{1,3})?$/.test(normalized) ? Number(normalized) : NaN;
  return /^\d{1,6}$/.test(normalized) && Number(normalized) > 0 ? Number(normalized) : NaN;
}

export function TrainingCalculator({ locale }: { locale: Locale }) {
  const ar = locale === "ar";
  const [values, setValues] = useState(defaults);
  const [learners, minutes, turn, classes, unit, fixed] = fields.map(([id]) =>
    parseValue(values[id], id === "unit" || id === "fixed"));
  const rounds = Math.floor(minutes / turn);
  const devices = rounds > 0 ? Math.ceil(learners / rounds) : 0;
  const total = devices * unit + fixed;
  const format = new Intl.NumberFormat(ar ? "ar-JO-u-nu-arab" : "en-US", { maximumFractionDigits: 3 });
  const validSession = [learners, minutes, turn, classes].every(Number.isFinite);
  const invalidPrice = (values.unit && isNaN(unit)) || (values.fixed && isNaN(fixed));

  return (
    <section className="guide-case" id="calculator" aria-labelledby="estimate-title">
      <div>
        <h2 id="estimate-title">{ar ? "خطّط لجلسة التدريب" : "Plan a training session"}</h2>
        <p className="mt-4">{ar
          ? "لكل طالب محاولة واحدة، والشعب تتدرّب بالتتابع. أدخل المبلغين بالعملة نفسها أو اتركهما فارغين لحساب عدد النظارات فقط. الأرقام تبقى على جهازك."
          : "Each learner takes one turn. Classes run one after another. Enter both costs in the same currency or leave them blank to plan headsets only. Your figures stay on this device."}</p>
      </div>
      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-2">
          {fields.map(([id, en, arabic]) => {
            const money = id === "unit" || id === "fixed";
            return <label className="flex flex-col justify-between gap-2 text-sm text-text-secondary" key={id}>
              {ar ? arabic : en}
              <input className="w-full rounded-lg border border-border bg-bg px-3 py-2.5 text-lg text-white focus:border-primary"
                dir="ltr" inputMode={money ? "decimal" : "numeric"} value={values[id]} name={id}
                aria-invalid={!(money && !values[id]) && isNaN(parseValue(values[id], money))}
                onChange={event => setValues({ ...values, [id]: event.target.value })} />
            </label>;
          })}
        </div>
        <div className="mt-6 space-y-3 border-t border-border pt-5" aria-live="polite" aria-atomic="true">
          {!validSession ? <p>{ar ? "أدخل أعدادًا صحيحة موجبة حتى ست خانات للطلبة والشعب والأوقات." : "Use positive whole numbers up to six digits for people, classes and times."}</p>
            : !rounds ? <p>{ar ? "مدة الجولة أطول من الوقت المتاح. زد وقت الجلسة." : "One turn exceeds the available time. Allow a longer session."}</p>
            : <>
              <dl className="space-y-3">
                {[
                  [ar ? "أقل عدد نظارات" : "Minimum headsets", devices],
                  [ar ? "مدة التدريب لكل شعبة بالدقائق" : "Minutes used per class", Math.ceil(learners / devices) * turn],
                  [ar ? "التكلفة الإجمالية" : "Total cost", total],
                  [ar ? "التكلفة لكل متدرّب" : "Cost per learner", total / (learners * classes)],
                ].map(([label, value]) => <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-2">
                  <dt>{label}</dt>
                  <dd className="text-xl font-bold text-primary">{typeof value === "number" && Number.isFinite(value) ? format.format(value) : "—"}</dd>
                </div>)}
              </dl>
              {invalidPrice && <p>{ar ? "اكتب مبلغًا موجبًا أو صفرًا دون فواصل الآلاف، وحتى ثلاث منازل عشرية." : "Enter a non-negative cost with up to three decimal places and no thousands separators."}</p>}
            </>}
        </div>
        <button type="button" className="mt-5 text-sm underline underline-offset-4" onClick={() => setValues(defaults)}>
          {ar ? "إعادة ضبط المثال" : "Reset example"}
        </button>
      </div>
    </section>
  );
}
