"use client";

import Image from "next/image";
import { useState } from "react";

export function PatientPreview({ locale }: { locale: "ar" | "en" }) {
  const ar = locale === "ar";
  const patients = [
    {
      id: "adam",
      name: ar ? "آدم" : "Adam",
      topic: ar ? "كسر في القاطع" : "Chipped incisor",
      line: ar ? "مرحباً، أنا آدم. اصطدم سنّي الأمامي بالكوب أمس وفقدت جزءاً صغيراً منه، هنا بالضبط." : "Hi, I’m Adam. I knocked my front tooth on a mug yesterday. There’s a little piece missing, just here.",
      task: ar ? "صوّر الحافة المكسورة وحدّد رقم السن. أثناء محاكاة الترميم يرفع آدم يده. هل تتوقف وتطمئن عليه قبل المتابعة؟" : "Photograph the chipped edge and identify the tooth. During the simulated repair, Adam raises his hand. Can you stop and check on him before resuming?",
      alt: ar ? "آدم يرتدي نظارات الحماية أثناء محاكاة الترميم" : "Adam wearing protective glasses during the simulated restoration",
    },
    {
      id: "omar",
      name: ar ? "عمر" : "Omar",
      topic: ar ? "لون التاج" : "Crown shade",
      line: ar ? "مرحباً، أنا عمر. جئت لأتأكد من لون تاجي الجديد." : "Hi, I’m Omar. I’m here to have the colour of my new crown checked.",
      task: ar ? "أبعد المصباح وضع كل عينة بجانب السن المرجعي نفسه. أي عينة ستعرضها على عمر قبل كتابة ملاحظات المختبر؟" : "Move the lamp away and hold each shade tab beside the same reference tooth. Which sample would you show Omar before writing the lab note?",
      alt: ar ? "عينة لون بجانب قواطع عمر العلوية" : "A shade tab held beside Omar’s upper incisors",
    },
    {
      id: "daniel",
      name: ar ? "دانيال" : "Daniel",
      topic: ar ? "نزف اللثة" : "Bleeding gums",
      line: ar ? "مرحباً، أنا دانيال. تنزف لثتي كلما فرّشت أسناني. هل يمكنك فحصها؟" : "Hi, I’m Daniel. My gums keep bleeding when I brush my teeth. Could you have a look?",
      task: ar ? "ابحث بالمرآة عن مواضع اللويحة المصبوغة ونظّفها بالفرشاة. قارن بين سجلّين للويحة. ماذا يخبرك التغيّر عن شكوى دانيال؟" : "Use the mirror to find stained patches and brush them away. Compare two plaque records. What does the change tell you about Daniel’s original concern?",
      alt: ar ? "صورة مكبّرة للمواضع التي لم تصل إليها فرشاة دانيال" : "A live magnified view of the areas Daniel missed when brushing",
    },
    {
      id: "samir",
      name: ar ? "سمير" : "Samir",
      topic: ar ? "انحسار اللثة" : "Gum recession",
      line: ar ? "يبدو أحد أسناني الأمامية أطول من قبل. أنا قلق على لثتي." : "One of my front teeth looks longer than it used to. I’m worried about my gums.",
      task: ar ? "ضع المسبار في ثلاثة مواضع وارفعه بين القراءات. استخدم السجل الذي أكمله المشرف لحساب فقد الارتباط وشرح ما يحتاج إلى فحص إضافي." : "Position the probe at three sites and lift it between readings. Use the tutor’s completed chart to calculate attachment loss and explain what still needs checking.",
      alt: ar ? "موضع السبر على شاشة التكبير بجوار كرسي سمير" : "Samir’s probe target on the magnified chairside display",
    },
  ];
  const [selected, setSelected] = useState(0);
  const [showTask, setShowTask] = useState(false);
  const patient = patients[selected];
  const src = "/projects/dental-skills-vr/" + patient.id;

  return (
    <section id="patients" aria-labelledby="patients-heading" className="mx-auto mt-12 max-w-5xl scroll-mt-28 rounded-3xl border border-teal-200/25 bg-[#081620] p-4 text-start shadow-2xl sm:p-7">
      <h2 id="patients-heading" className="mb-4 text-xl font-semibold text-white">
        {ar ? "اختر مريضاً" : "Choose a patient"}
      </h2>
      <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {patients.map((p, i) => (
          <button
            type="button"
            key={p.id}
            aria-pressed={i === selected}
            onClick={() => { setSelected(i); setShowTask(false); }}
            className={`cursor-pointer rounded-xl border px-3 py-3 text-start transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              i === selected
                ? "border-teal-300 bg-teal-200 text-slate-950"
                : "border-white/15 bg-white/5 text-white hover:border-teal-200"
            }`}
          >
            <span className="block font-semibold">{p.name}</span>
            <span className="text-sm opacity-85">{p.topic}</span>
          </button>
        ))}
      </div>
      <div className="grid items-center gap-6 lg:grid-cols-[1.55fr_1fr]">
        <Image
          width={1280}
          height={800}
          src={src + (showTask ? "-task" : "") + ".webp"}
          alt={showTask ? patient.alt : ar ? patient.name + " في كرسي العيادة" : patient.name + " in the dental chair"}
          className="aspect-[8/5] w-full rounded-xl object-cover"
          sizes="(min-width: 1024px) 570px, 95vw"
          priority
        />
        <div className="min-w-0 space-y-4 text-white">
          <div aria-live="polite" aria-atomic="true" className="space-y-2">
            <h3 className="text-sm font-semibold text-teal-200">
              {showTask ? (ar ? "مهمة الطالب" : "Student task") : patient.name}
            </h3>
            <p className="text-lg leading-relaxed">{showTask ? patient.task : ar ? "«" + patient.line + "»" : "“" + patient.line + "”"}</p>
          </div>
          <div>
            <p className="mb-2 text-xs text-slate-300">{ar ? "حوار افتراضي بصوت مولّد بالإنجليزية" : "Simulated patient · English audio · Synthetic voice"}</p>
            <audio key={patient.id} controls preload="none" src={src + ".wav"} aria-label={patient.name + (ar ? "، صوت المريض" : " patient audio")} className="h-10 w-full" />
          </div>
          <button
            type="button"
            aria-pressed={showTask}
            onClick={() => setShowTask(!showTask)}
            className="w-full cursor-pointer rounded-xl border border-teal-200/50 px-4 py-3 font-semibold text-teal-200 hover:bg-teal-200/10"
          >
            {showTask ? (ar ? "العودة إلى شكوى المريض" : "Back to the patient") : (ar ? "شاهد مهمة الطالب" : "See the student task")}
          </button>
        </div>
      </div>
    </section>
  );
}
