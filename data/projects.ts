import type { Locale } from "@/i18n/routing";

/**
 * Published projects appear on the home page and get a page at /[locale]/projects/<slug>.
 * Text is bilingual inline so each project lives in one place; media lives in /public/projects/<slug-folder>.
 * Interface labels (headings like "The challenge") live under `project` in messages/*.json.
 */
type Localized = Record<Locale, string>;

export type FeatureIcon = "hand" | "flask" | "eye" | "voice" | "landmark" | "route" | "devices" | "book" | "users" | "moon";

/** Color theme per project, used for its gradients and accents. */
export type ProjectTheme = "teal" | "gold" | "amber";

export type Project = {
  slug: string;
  archived?: boolean;
  theme: ProjectTheme;
  /** The headline project: featured on the home page right after the hero. Set on one project only. */
  flagship?: boolean;
  searchTitle?: Localized;
  cover: string;
  /** Short video. Setting highlights features it above the full lesson as well. */
  video: string;
  highlights?: { poster: string; subtitles: Localized; title: Localized; summary: Localized; seconds: number; published: string };
  patientPreview?: boolean;
  /** Full lesson with chapters and subtitles, shown in a chapter player on the project page. */
  lesson?: {
    title: Localized;
    summary: Localized;
    published: string;
    seconds: number;
    video: string;
    poster: string;
    note?: Localized;
    guide?: { href: string; label: Localized };
    chapters: { start: number; title: Localized }[];
    subtitles: Record<Locale, string>;
  };
  gallery: { src: string; caption: Localized }[];
  title: Localized;
  /** Short type label, e.g. "VR science simulation". */
  kind: Localized;
  /** One-sentence summary for cards. */
  tagline: Localized;
  /** The opening question on the project page. */
  hook: Localized;
  challenge: Localized;
  solution: Localized;
  features: { icon: FeatureIcon; title: Localized; body: Localized }[];
  /** Ordered steps or stations of the experience. */
  steps: { title: Localized; heading: Localized; items: { title: Localized; body: Localized }[] };
  /** The benefit and value of the project. */
  value: { title: Localized; body: Localized }[];
  audience: Record<Locale, string[]>;
  platforms: Record<Locale, string[]>;
  motto: Localized;
};

const catalog: Project[] = [
  {
    slug: "hplc-virtual-lab",
    searchTitle: { en: "Virtual HPLC Lab for Pharmacy and Analytical Chemistry", ar: "مختبر HPLC افتراضي لتدريب طلبة الصيدلة والكيمياء" },
    theme: "teal",
    flagship: true,
    cover: "/projects/hplc/cover.jpg",
    video: "/projects/hplc/preview.mp4",
    highlights: {
      poster: "/projects/hplc/preview.webp",
      subtitles: { en: "/projects/hplc/preview.en.vtt", ar: "/projects/hplc/preview.ar.vtt" },
      title: { en: "HPLC Virtual Lab · 48-second preview", ar: "مختبر HPLC · إعلان مدته ٤٨ ثانية" },
      summary: { en: "See students prepare a sample, check repeatability and connect the motion of sugars inside a virtual HPLC column with peaks on a chromatogram in 48 seconds.", ar: "شاهد في ٤٨ ثانية كيف يربط الطالب بين تحضير العيّنة وفحص تكرارية القياس وحركة السكريات داخل عمود الفصل والقمم على الكروماتوغرام في مختبر HPLC الافتراضي." },
      seconds: 48, published: "2026-12-27T14:50:00Z",
    },
    lesson: {
      video: "/projects/hplc/lesson.mp4",
      title: { en: "HPLC video lesson on sugar analysis in apple juice", ar: "درس فيديو عن تحليل السكريات في عصير التفاح بجهاز HPLC" },
      summary: {
        en: "Follow an HPLC run from sample filtration and degassing to system suitability, calibration curves and reading the chromatogram in a virtual chemistry lab.",
        ar: "شاهد تجربة الكروماتوغرافيا السائلة من تحضير العينة والترشيح وإزالة الغازات إلى اختبار ملاءمة النظام ورسم منحنيات المعايرة وقراءة مخطط الفصل."
      },
      published: "2026-12-20T18:18:01+03:00",
      seconds: 561,
      poster: "/projects/hplc/lesson-poster.jpg",
      subtitles: { ar: "/projects/hplc/lesson.ar.vtt", en: "/projects/hplc/lesson.en.vtt" },
      chapters: [
        { start: 0, title: { en: "Apple juice by HPLC", ar: "عصير التفاح بتقنية HPLC" } },
        { start: 22, title: { en: "Preparing the mobile phase", ar: "تحضير الطور المتحرّك" } },
        { start: 38, title: { en: "Ultrasonic degassing", ar: "إزالة الغازات بالموجات فوق الصوتية" } },
        { start: 91, title: { en: "Pump and flow rate", ar: "المضخّة ومعدّل التدفّق" } },
        { start: 102, title: { en: "Column and detector", ar: "العمود والكاشف" } },
        { start: 145, title: { en: "System suitability", ar: "ملاءمة النظام" } },
        { start: 224, title: { en: "Calibration standards", ar: "محاليل المعايرة القياسية" } },
        { start: 262, title: { en: "Programming the sequence", ar: "برمجة تسلسل التحليل" } },
        { start: 292, title: { en: "Building three calibration curves", ar: "بناء ثلاثة منحنيات معايرة" } },
        { start: 353, title: { en: "Diluting the juice", ar: "تخفيف العصير" } },
        { start: 379, title: { en: "Syringe filtration", ar: "الترشيح بالمحقنة" } },
        { start: 418, title: { en: "Loading the sample", ar: "تحميل العيّنة" } },
        { start: 440, title: { en: "Injection and the sample loop", ar: "الحقن وحلقة العيّنة" } },
        { start: 465, title: { en: "How the column separates sugars", ar: "كيف يفصل العمود السكّريات" } },
        { start: 488, title: { en: "Reading the chromatogram", ar: "قراءة الكروماتوغرام" } },
        { start: 523, title: { en: "Results and interpretation", ar: "النتائج وتفسيرها" } },
      ],
    },
    gallery: [
      { src: "/projects/hplc/lab.jpg", caption: { en: "The virtual analytical sciences laboratory", ar: "مختبر العلوم التحليلية الافتراضي" } },
      { src: "/projects/hplc/column.jpg", caption: { en: "Sugars separating inside the column", ar: "انفصال السكّريات داخل العمود" } },
      { src: "/projects/hplc/pump.jpg", caption: { en: "Pump panel and instrument controls, operated by hand", ar: "لوحة المضخّة وأدوات التحكّم، تُشغَّل باليد" } },
      { src: "/projects/hplc/results.jpg", caption: { en: "Live chromatogram and results", ar: "كروماتوغرام مباشر والنتائج" } },
    ],
    title: { en: "HPLC Virtual Laboratory", ar: "مختبر HPLC الافتراضي" },
    kind: { en: "VR science simulation", ar: "محاكاة علمية بالواقع الافتراضي" },
    tagline: {
      en: "An immersive VR lab where pharmacy students operate a realistic HPLC with their own hands and watch molecules separate inside the column.",
      ar: "مختبر واقع افتراضي يشغّل فيه طلبة الصيدلة جهاز HPLC واقعيًا بأيديهم، ويشاهدون انفصال الجزيئات داخل العمود.",
    },
    hook: {
      en: "What if every pharmacy student could have their own HPLC laboratory?",
      ar: "ماذا لو امتلك كل طالب صيدلة مختبر HPLC خاصًا به؟",
    },
    challenge: {
      en: "HPLC is one of the most challenging topics in pharmacy education. The instruments cost tens of thousands of dollars, so students rarely get hands-on time: they watch a demonstration, then try to understand a process they can't see.",
      ar: "يُعدّ HPLC من أصعب مواضيع تعليم الصيدلة. تكلّف أجهزته عشرات آلاف الدولارات، فنادرًا ما يتدرّب الطلبة عليه بأيديهم: يشاهدون عرضًا توضيحيًا، ثم يحاولون فهم عملية لا يرونها.",
    },
    solution: {
      en: "A complete virtual HPLC laboratory on Meta Quest 3. Students prepare a real sample, set up and run the instrument with tracked hands, follow the separation inside the column and read the resulting chromatogram, guided by voice in Arabic or English.",
      ar: "مختبر HPLC افتراضي كامل على نظّارة Meta Quest 3. يحضّر الطالب عيّنة حقيقية، ويجهّز الجهاز ويشغّله بيديه، ويتابع الانفصال داخل العمود، ويقرأ الكروماتوغرام الناتج، بإرشاد صوتي بالعربية أو الإنجليزية.",
    },
    features: [
      {
        icon: "hand",
        title: { en: "Operate it with your hands", ar: "شغّل الجهاز بيديك" },
        body: {
          en: "Press buttons, turn dials and valves, slide the column into place and use the pipette. No controllers needed.",
          ar: "اضغط الأزرار، وأدِر المقابض والصمّامات، وثبّت العمود في مكانه، واستخدم الماصّة، دون الحاجة إلى وحدات تحكّم.",
        },
      },
      {
        icon: "flask",
        title: { en: "Prepare real samples", ar: "حضّر العيّنات بنفسك" },
        body: {
          en: "Pipette, dilute, mix, filter and cap the sample, then load the vial and run a complete analysis.",
          ar: "اسحب العيّنة بالماصّة، ثم خفّفها واخلطها ورشّحها وأغلقها، ثم حمّل القارورة ونفّذ تحليلًا كاملًا.",
        },
      },
      {
        icon: "eye",
        title: { en: "See the invisible", ar: "شاهد ما لا يُرى" },
        body: {
          en: "Watch molecules separate inside the column and reach the detector as peaks on a live chromatogram.",
          ar: "تابع انفصال الجزيئات داخل العمود ووصولها إلى الكاشف على شكل قمم في كروماتوغرام مباشر.",
        },
      },
      {
        icon: "voice",
        title: { en: "Arabic & English guidance", ar: "إرشاد بالعربية والإنجليزية" },
        body: {
          en: "Spoken instructions in both languages, switchable at any moment without losing progress.",
          ar: "تعليمات صوتية باللغتين، يمكن التبديل بينهما في أي لحظة دون فقدان التقدّم.",
        },
      },
    ],
    steps: {
      title: { en: "The practical", ar: "التجربة العملية" },
      heading: { en: "A complete HPLC analysis, step by step", ar: "تحليل HPLC كامل، خطوة بخطوة" },
      items: [
        {
          title: { en: "Power on", ar: "تشغيل الجهاز" },
          body: { en: "Switch on the instrument, then start the water supply and degassing on the pump.", ar: "شغّل الجهاز، ثم شغّل تزويد الماء وإزالة الغازات من المضخّة." },
        },
        {
          title: { en: "Set the flow", ar: "ضبط معدّل التدفّق" },
          body: { en: "Turn the flow knob by hand until the display reads 0.60 mL/min.", ar: "أدِر مقبض التدفّق بيدك حتى تقرأ الشاشة 0.60 مل/دقيقة." },
        },
        {
          title: { en: "Install the column", ar: "تركيب العمود" },
          body: { en: "Open the oven, slide the column cartridge into its seat and set the temperature.", ar: "افتح الفرن، وأدخل خرطوشة العمود في مكانها، واضبط درجة الحرارة." },
        },
        {
          title: { en: "Prepare the sample", ar: "تحضير العيّنة" },
          body: { en: "Pipette, dilute, mix, filter and cap the apple juice sample.", ar: "اسحب عيّنة عصير التفاح بالماصّة، ثم خفّفها واخلطها ورشّحها وأغلقها." },
        },
        {
          title: { en: "Load and inject", ar: "التحميل والحقن" },
          body: { en: "Place the vial in the autosampler, set the volume and turn the injection valve.", ar: "ضع القارورة في جهاز أخذ العيّنات، واضبط الحجم، وأدِر صمّام الحقن." },
        },
        {
          title: { en: "Read the results", ar: "قراءة النتائج" },
          body: { en: "Follow the bands through the column and identify each peak on the chromatogram.", ar: "تابع الحِزم عبر العمود، وحدّد كل قمّة على الكروماتوغرام." },
        },
      ],
    },
    value: [
      {
        title: { en: "A lab for every student", ar: "مختبر لكل طالب" },
        body: {
          en: "Every student runs the full analysis themselves, instead of crowding around one instrument to watch.",
          ar: "ينفّذ كل طالب التحليل كاملًا بنفسه، بدل أن يتجمّع الطلبة حول جهاز واحد للمشاهدة.",
        },
      },
      {
        title: { en: "Lower training costs", ar: "تكلفة تدريب أقل" },
        body: {
          en: "No instrument time, solvents, columns or repairs: practice as often as needed for the price of a headset.",
          ar: "لا حجز للأجهزة، ولا مذيبات أو أعمدة أو صيانة: تدرّب كلما احتجت بتكلفة نظّارة واحدة.",
        },
      },
      {
        title: { en: "Safe to make mistakes", ar: "الخطأ آمن" },
        body: {
          en: "Students learn from errors without damaging equipment or wasting materials, and can repeat any step.",
          ar: "يتعلّم الطالب من أخطائه دون إتلاف المعدّات أو هدر المواد، ويستطيع إعادة أي خطوة.",
        },
      },
      {
        title: { en: "Deeper understanding", ar: "فهم أعمق" },
        body: {
          en: "Seeing the separation inside the column turns an abstract process into something students remember.",
          ar: "رؤية الانفصال داخل العمود تحوّل عملية مجرّدة إلى مشهد يبقى في ذاكرة الطالب.",
        },
      },
    ],
    audience: {
      en: ["Pharmacy faculties", "Chemistry departments", "Biotechnology programs", "Food science programs", "Training centres"],
      ar: ["كلّيات الصيدلة", "أقسام الكيمياء", "برامج التقنيات الحيوية", "برامج علوم الغذاء", "مراكز التدريب"],
    },
    platforms: { en: ["Meta Quest 3", "Hand tracking", "Unity"], ar: ["Meta Quest 3", "تتبّع اليدين", "Unity"] },
    motto: {
      en: "Making the invisible visible, and the expensive accessible.",
      ar: "نجعل غير المرئي مرئيًا، والمكلف في متناول الجميع.",
    },
  },
  {
    slug: "tablet-manufacturing-vr",
    searchTitle: { en: "Tablet Manufacturing VR for Pharmaceutical Training", ar: "محاكاة تصنيع الأقراص الدوائية بالواقع الافتراضي" },
    theme: "teal",
    cover: "/projects/tablet/cover.jpg",
    video: "/projects/tablet/preview.mp4",
    highlights: {
      poster: "/projects/tablet/preview.webp",
      subtitles: { en: "/projects/tablet/preview.en.vtt", ar: "/projects/tablet/preview.ar.vtt" },
      title: { en: "Tablet Manufacturing · 48-second preview", ar: "تصنيع الأقراص · إعلان مدته ٤٨ ثانية" },
      summary: { en: "Preview a VR tablet production line for pharmacy students. Follow a batch through granulation, inspect the press in motion and see how a learner checks the final pack.", ar: "جولة قصيرة لطلبة الصيدلة في خط إنتاج افتراضي. تابع دفعة الأقراص خلال التحبيب، وشاهد المكبس أثناء الحركة وفحص العبوة النهائية." },
      seconds: 48, published: "2026-12-27T14:50:00Z",
    },
    lesson: {
      guide: {
        href: "/projects/tablet/factory.html",
        label: { en: "Explore the interactive station guide", ar: "استكشف دليل المحطات التفاعلي" },
      },
      video: "/projects/tablet/lesson.mp4",
      title: { en: "How tablets are made in a virtual pharmaceutical factory", ar: "فيديو مراحل تصنيع الأقراص في مصنع أدوية افتراضي" },
      summary: {
        en: "Watch a batch move through weighing, mixing, drying, tablet compression, coating and packaging in a chapter-by-chapter VR production tour.",
        ar: "تابع دفعة دوائية من وزن المساحيق وخلطها وتجفيفها إلى كبس الأقراص وتغليفها وتعبئتها في جولة مصوّرة داخل خط إنتاج افتراضي."
      },
      published: "2026-12-23T16:07:56+03:00",
      seconds: 424,
      poster: "/projects/tablet/cover.jpg",
      subtitles: {
        ar: "/projects/tablet/ar.vtt",
        en: "/projects/tablet/en.vtt"
      },
      chapters: [
        {
          start: 0,
          title: {
            en: "Introduction",
            ar: "المقدّمة"
          }
        },
        {
          start: 10.37,
          title: {
            en: "Airlock",
            ar: "غرفة الدخول"
          }
        },
        {
          start: 23.43,
          title: {
            en: "Dispensing",
            ar: "وزن المواد"
          }
        },
        {
          start: 44.17,
          title: {
            en: "Granulation",
            ar: "التحبيب"
          }
        },
        {
          start: 65.37,
          title: {
            en: "Fluid bed drying",
            ar: "التجفيف بالطبقة المميّعة"
          }
        },
        {
          start: 99.27,
          title: {
            en: "Sizing",
            ar: "توحيد حجم الحبيبات"
          }
        },
        {
          start: 116.67,
          title: {
            en: "Final blend",
            ar: "المزج النهائي"
          }
        },
        {
          start: 141.1,
          title: {
            en: "Compression",
            ar: "كبس الأقراص"
          }
        },
        {
          start: 241.6,
          title: {
            en: "Film coating",
            ar: "التغليف الفيلمي"
          }
        },
        {
          start: 267.43,
          title: {
            en: "Physical tests",
            ar: "الفحوص الفيزيائية"
          }
        },
        {
          start: 291.83,
          title: {
            en: "Friability",
            ar: "الهشاشة"
          }
        },
        {
          start: 317.87,
          title: {
            en: "Disintegration",
            ar: "التفتّت"
          }
        },
        {
          start: 336.2,
          title: {
            en: "Dissolution",
            ar: "الانحلال"
          }
        },
        {
          start: 367.97,
          title: {
            en: "Blister packing",
            ar: "تعبئة الشريط وتغليفه"
          }
        },
        {
          start: 411.17,
          title: {
            en: "Batch record",
            ar: "سجلّ الدفعة"
          }
        }
      ],
      note: {
        en: "Select a chapter to replay a station. The walkthrough uses English narration and simulated readings for training only.",
        ar: "اختر فصلًا لإعادة مشاهدة أي محطة. التعليق الصوتي بالإنجليزية مع ترجمة عربية، وجميع القراءات محاكاة للتدريب فقط."
      }
    },
    gallery: [
      {
        src: "/projects/tablet/pour.jpg",
        caption: {
          en: "Adding a measured portion to the balance cup",
          ar: "وزن المكوّن على الميزان"
        }
      },
      {
        src: "/projects/tablet/die.jpg",
        caption: {
          en: "A cutaway of a die during filling",
          ar: "مقطع داخل القالب أثناء التعبئة"
        }
      },
      {
        src: "/projects/tablet/coat.jpg",
        caption: {
          en: "Tablets tumbling in the coating pan",
          ar: "دوران الأقراص في حوض التغليف"
        }
      },
      {
        src: "/projects/tablet/carton.jpg",
        caption: {
          en: "The sealed pouch inside its carton",
          ar: "الكيس المحكم داخل العلبة"
        }
      }
    ],
    title: {
      en: "Tablet Manufacturing VR",
      ar: "تصنيع الأقراص الدوائية بالواقع الافتراضي"
    },
    kind: {
      en: "Pharmacy training",
      ar: "تدريب صيدلاني"
    },
    tagline: {
      en: "Follow one batch through 14 stations, from weighing powder to sealing a six-tablet blister.",
      ar: "تتبّع دفعة واحدة عبر ١٤ محطة، من وزن المسحوق إلى إغلاق شريط يحتوي على ستة أقراص."
    },
    hook: {
      en: "Would you let a batch move forward if its moisture reading was too high?",
      ar: "هل تسمح بانتقال الدفعة إلى المرحلة التالية إذا تجاوزت رطوبتها الحدّ المطلوب؟"
    },
    challenge: {
      en: "On a factory visit, students can watch the line run. They rarely get to stop it, investigate a failed check and try again.",
      ar: "في الزيارة الميدانية يشاهد الطلبة خطّ الإنتاج، لكن نادرًا ما تتاح لهم فرصة إيقافه وفهم سبب إخفاق الفحص ثم إعادة المحاولة."
    },
    solution: {
      en: "In this Meta Quest 3 simulation, students take responsibility for batch B04. They operate the machines, read the results and decide when to proceed or hold the batch.",
      ar: "في هذه المحاكاة على Meta Quest 3 يتولّى الطلبة مسؤولية الدفعة B04. يشغّلون الآلات ويقرؤون النتائج ويقرّرون متى يتابعون العمل ومتى يوقفون الدفعة مؤقتًا."
    },
    features: [
      {
        icon: "hand",
        title: {
          en: "Handle the equipment",
          ar: "شغّل المعدات بيديك"
        },
        body: {
          en: "Weigh materials, tilt a scoop and load the press using tracked hands or controllers.",
          ar: "زِن المواد وأمِل المغرفة ولقّم المكبس باستخدام تتبّع اليدين أو وحدات التحكّم."
        }
      },
      {
        icon: "eye",
        title: {
          en: "Look inside the press",
          ar: "شاهد ما يحدث داخل المكبس"
        },
        body: {
          en: "Slow down the rotary press. Follow a single die as the punches compress the powder and eject the tablet.",
          ar: "أبطئ حركة المكبس الدوّار وتابع قالبًا واحدًا أثناء ضغط المسحوق وإخراج القرص."
        }
      },
      {
        icon: "flask",
        title: {
          en: "Make a quality decision",
          ar: "اتخذ قرارًا بناءً على القياسات"
        },
        body: {
          en: "A sample reads 5% moisture against a 3% training limit. Hold the batch, dry it again and check the new reading.",
          ar: "تبلغ رطوبة العيّنة ٥٪ والحدّ التدريبي ٣٪. أوقف الدفعة مؤقتًا وأعد التجفيف ثم تحقّق من القراءة الجديدة."
        }
      },
      {
        icon: "book",
        title: {
          en: "Trace the batch",
          ar: "تتبّع الدفعة"
        },
        body: {
          en: "Check the printed code against the order. Catch the mismatch before packing and signing the training record.",
          ar: "قارِن الرمز المطبوع بأمر التصنيع واكتشف الخطأ قبل التغليف وتوقيع سجلّ التدريب."
        }
      }
    ],
    steps: {
      title: {
        en: "The process",
        ar: "مراحل التصنيع"
      },
      heading: {
        en: "From powder to a packed carton",
        ar: "من المسحوق إلى العلبة النهائية"
      },
      items: [
        {
          title: {
            en: "Enter and weigh",
            ar: "الدخول والوزن"
          },
          body: {
            en: "Check line clearance, scan a pass and weigh the ingredients.",
            ar: "تحقّق من خلوّ الخط وامسح بطاقة الدخول وزِن المكوّنات."
          }
        },
        {
          title: {
            en: "Form the granules",
            ar: "التحبيب والتجفيف"
          },
          body: {
            en: "Add binder, start the mixer and sample the dried granules.",
            ar: "أضف المادة الرابطة وشغّل الخلّاط وخذ عيّنة من الحبيبات المجفّفة."
          }
        },
        {
          title: {
            en: "Size and blend",
            ar: "الطحن والمزج"
          },
          body: {
            en: "Fit the screen, mill the granules and compare three blend samples.",
            ar: "ركّب المنخل واطحن الحبيبات ثم قارن نتائج ثلاث عيّنات من الخليط."
          }
        },
        {
          title: {
            en: "Press and coat",
            ar: "الكبس والتغليف الفيلمي"
          },
          body: {
            en: "Follow a tablet through compression, ejection and film coating.",
            ar: "تابع القرص أثناء الكبس والإخراج ثم تغليفه بطبقة رقيقة."
          }
        },
        {
          title: {
            en: "Test the tablets",
            ar: "فحص الأقراص"
          },
          body: {
            en: "Check mass, thickness, breaking force, friability, disintegration and dissolution.",
            ar: "افحص الكتلة والسماكة وقوة الكسر والهشاشة والتفتّت والانحلال."
          }
        },
        {
          title: {
            en: "Pack and sign",
            ar: "التعبئة والتوثيق"
          },
          body: {
            en: "Seal six tablets in a blister, correct the lot code and close the carton.",
            ar: "أحكم إغلاق شريط الستة أقراص وصحّح رقم الدفعة وأغلق العلبة."
          }
        }
      ]
    },
    value: [
      {
        title: {
          en: "Repeat a difficult step",
          ar: "إعادة الخطوات الصعبة"
        },
        body: {
          en: "Repeat a run without consuming materials or taking a production machine offline.",
          ar: "أعد التجربة دون استهلاك مواد أو تعطيل آلة إنتاج."
        }
      },
      {
        title: {
          en: "Discuss the evidence",
          ar: "مناقشة النتائج"
        },
        body: {
          en: "Use the signed training record to review decisions and retries with an instructor.",
          ar: "راجِع القرارات والمحاولات مع المدرّس بالاستعانة بسجلّ التدريب الموقّع."
        }
      }
    ],
    audience: {
      en: [
        "Pharmacy students",
        "Pharmacy educators",
        "Graduate trainees"
      ],
      ar: [
        "طلبة الصيدلة",
        "مدرّسو الصيدلة",
        "المتدرّبون حديثو التخرّج"
      ]
    },
    platforms: {
      en: [
        "Meta Quest 3",
        "Hand tracking",
        "Controllers"
      ],
      ar: [
        "Meta Quest 3",
        "تتبّع اليدين",
        "وحدات التحكّم"
      ]
    },
    motto: {
      en: "Every batch decision starts with a measurement.",
      ar: "كلّ قرار بشأن الدفعة يبدأ بقياس."
    }
  },
  {
    slug: "dental-skills-vr",
    searchTitle: { en: "Dental Skills VR Simulation for Dental Students", ar: "محاكاة عيادة الأسنان بالواقع الافتراضي للطلبة" },
    theme: "teal",
    cover: "/projects/dental-skills-vr/cover.webp",
    patientPreview: true,
    video: "/projects/dental-skills-vr/showcase.mp4",
    highlights: {
      poster: "/projects/dental-skills-vr/showcase-poster.webp",
      subtitles: { en: "/projects/dental-skills-vr/showcase.en.vtt", ar: "/projects/dental-skills-vr/showcase.ar.vtt" },
      title: { en: "Dental Skills VR · 52-second preview", ar: "عيادة الأسنان · إعلان مدته ٥٢ ثانية" },
      summary: {
        en: "Meet four patients in Dental Skills VR. Watch a student examine Adam’s chipped tooth, match Omar’s crown shade, remove plaque and chart gum pocket depths.",
        ar: "تعرّف على أربعة مرضى في عيادة الأسنان الافتراضية. شاهد كيف يفحص الطالب سنّ آدم المكسورة، ويطابق لون تاج عمر، ويزيل اللويحة السنية، ويسجّل أعماق الجيوب اللثوية.",
      },
      seconds: 52, published: "2026-12-26T17:38:35+03:00",
    },
    lesson: {
      video: "/projects/dental-skills-vr/walkthrough.mp4",
      title: { en: "Four virtual patient visits in Dental Skills VR", ar: "جولة مصوّرة مع أربعة مرضى في عيادة الأسنان الافتراضية" },
      summary: {
        en: "Watch four dental patient simulations with English dialogue. Jump to patient communication, mirror practice, tool handling or the end-of-visit review.",
        ar: "شاهد أربع حالات محاكاة لمرضى الأسنان بترجمة عربية وانتقل بين فصول التواصل مع المريض والتدريب على المرآة واستخدام الأدوات ومراجعة الزيارة."
      },
      published: "2026-12-26T17:38:35+03:00",
      seconds: 137,
      poster: "/projects/dental-skills-vr/poster.webp",
      subtitles: { en: "/projects/dental-skills-vr/en.vtt", ar: "/projects/dental-skills-vr/ar.vtt" },
      note: { en: "Captured in Unity with simulated controls and synthetic English voices.", ar: "سُجّلت هذه الجولة داخل Unity باستخدام محاكاة لأدوات التحكم وأصوات إنجليزية مولّدة." },
      chapters: [
        { start: 0, title: { en: "Inside the virtual clinic", ar: "داخل العيادة الافتراضية" } },
        { start: 7.2, title: { en: "Adam’s chipped tooth", ar: "آدم وكسر السنّ الأمامية" } },
        { start: 21.48, title: { en: "Mirror and camera", ar: "المرآة والكاميرا" } },
        { start: 31.12, title: { en: "Consent and the stop signal", ar: "الموافقة وإشارة التوقّف" } },
        { start: 52, title: { en: "Restoration and review", ar: "الترميم ومراجعة النتيجة" } },
        { start: 75.32, title: { en: "Omar’s crown shade", ar: "اختيار لون تاج عمر" } },
        { start: 90.32, title: { en: "Daniel’s plaque check", ar: "فحص اللويحة عند دانيال" } },
        { start: 106.56, title: { en: "Samir’s periodontal chart", ar: "مخطّط دواعم الأسنان لسمير" } },
        { start: 123.08, title: { en: "Feedback and handover", ar: "التقييم وتسليم الحالة" } },
      ],
    },
    title: { en: "Dental Skills VR", ar: "عيادة طب الأسنان الافتراضية" },
    kind: { en: "VR clinical training", ar: "تدريب سريري بالواقع الافتراضي" },
    tagline: {
      en: "Four patients visit a virtual dental clinic. Students take a history, work with instruments and discuss their decisions with a tutor.",
      ar: "أربعة مرضى يزورون عيادة أسنان افتراضية. يستمع الطالب إلى شكوى كل مريض، ويستخدم الأدوات، ويناقش قراراته مع المشرف.",
    },
    hook: {
      en: "Adam raises his hand while you’re repairing his tooth. What do you do next?",
      ar: "رفع آدم يده وأنت ترمّم سنّه. ما الخطوة التالية؟",
    },
    challenge: {
      en: "During an examination, students must keep the tooth in view, control an instrument and stay alert to the patient. Practising these skills together takes repeated time at the chair.",
      ar: "على الطالب أن يحافظ على وضوح الرؤية ويتحكّم بالأداة وينتبه للمريض في الوقت نفسه. ويحتاج الجمع بين هذه المهارات إلى تكرار التدريب على كرسي العيادة.",
    },
    solution: {
      en: "Dental Skills VR brings those tasks into one visit on Meta Quest 3. Each fictional patient has a different concern. Learners can repeat the encounter and review their first decisions with an instructor.",
      ar: "تجمع المحاكاة هذه المهام في زيارة واحدة على نظارة Meta Quest 3. لكل مريض افتراضي شكوى مختلفة، ويستطيع الطالب إعادة الزيارة ومراجعة اختياراته الأولى مع المدرّس.",
    },
    features: [
      {
        icon: "users",
        title: { en: "Patient communication", ar: "التواصل مع المريض" },
        body: { en: "Listen to a spoken concern, ask a follow-up question and request consent. Pause when Adam signals for a break.", ar: "استمع إلى الشكوى، واطرح سؤالاً إضافياً واطلب الموافقة. توقّف عندما يرفع آدم يده طالباً الاستراحة." },
      },
      {
        icon: "hand",
        title: { en: "Chairside controls", ar: "أجهزة العيادة" },
        body: { en: "Adjust the chair and light. Pick up an instrument with a tracked hand or the controller grip and guide its tip with your wrist.", ar: "اضبط الكرسي والمصباح. أمسك الأداة بيدك أو بقبضة وحدة التحكّم ووجّه طرفها بحركة معصمك." },
      },
      {
        icon: "eye",
        title: { en: "Indirect vision", ar: "الرؤية غير المباشرة" },
        body: { en: "Tilt the dental mirror to find the inner edge of a tooth. A magnified live view helps students see how small movements change the result.", ar: "أمِل المرآة لرؤية الحافة الداخلية للسن، وراقب على الشاشة المكبّرة كيف تتغيّر الصورة مع كل حركة دقيقة." },
      },
      {
        icon: "book",
        title: { en: "Instructor review", ar: "المراجعة مع المشرف" },
        body: { en: "Review first choices, interruptions and elapsed time. Each patient also has three follow-up questions with a separate score.", ar: "راجع الإجابات الأولى ومرات فقدان الثبات وزمن الزيارة. لكل حالة ثلاثة أسئلة إضافية بدرجة منفصلة." },
      },
    ],
    steps: {
      title: { en: "Four appointments", ar: "أربع زيارات" },
      heading: { en: "What students practise", ar: "مهارات يتدرّب عليها الطالب" },
      items: [
        {
          title: { en: "Adam · A chipped incisor", ar: "آدم • كسر في القاطع" },
          body: { en: "Photograph the edge, identify the tooth and carry out a simulated composite restoration under supervision.", ar: "صوّر الحافة وحدّد رقم السن، ثم تدرّب على ترميمه بالكومبوزيت تحت الإشراف." },
        },
        {
          title: { en: "Omar · A new crown", ar: "عمر • تاج جديد" },
          body: { en: "Compare three shade tabs under consistent light and prepare a note for the laboratory.", ar: "قارن ثلاث عينات لونية تحت إضاءة ثابتة واكتب ملاحظة للمختبر." },
        },
        {
          title: { en: "Daniel · Bleeding on brushing", ar: "دانيال • نزف عند التفريش" },
          body: { en: "Reveal plaque, brush the stained areas, use suction and compare two full-mouth records.", ar: "اكشف اللويحة بالصبغة ونظّف البقع بالفرشاة واستخدم الشفّاط، ثم قارن سجلّين لكامل الفم." },
        },
        {
          title: { en: "Samir · Gum recession", ar: "سمير • انحسار اللثة" },
          body: { en: "Position a UNC-15 probe, read a six-site chart and explain the findings to a tutor.", ar: "وجّه مسبار UNC-15، واقرأ قياسات ستة مواضع واشرح النتائج للمشرف." },
        },
      ],
    },
    gallery: [
      { src: "/projects/dental-skills-vr/clinic.webp", caption: { en: "Chair, delivery unit and examination light", ar: "الكرسي ووحدة الأدوات ومصباح الفحص" } },
      { src: "/projects/dental-skills-vr/stop.webp", caption: { en: "Adam signals for a break", ar: "آدم يطلب التوقّف بإشارة من يده" } },
      { src: "/projects/dental-skills-vr/monitor.webp", caption: { en: "Before and after the simulated repair", ar: "مقارنة قبل الترميم الافتراضي وبعده" } },
      { src: "/projects/dental-skills-vr/review.webp", caption: { en: "An end-of-visit review question", ar: "سؤال للمراجعة في نهاية الزيارة" } },
    ],
    value: [
      { title: { en: "Repeat a difficult movement", ar: "تكرار الحركة الصعبة" }, body: { en: "Repeat the appointment and compare how often the instrument lost its position.", ar: "أعد الزيارة وقارن عدد المرات التي فقدت فيها ثبات الأداة." } },
      { title: { en: "Explain a decision", ar: "تفسير القرار" }, body: { en: "An instructor can revisit the first answer even after a learner corrects it.", ar: "يستطيع المشرف مناقشة الإجابة الأولى حتى بعد أن يصحّحها الطالب." } },
      { title: { en: "Connect practice to coursework", ar: "ربط التدريب بالمساق" }, body: { en: "The cases support supervised teaching in restorative dentistry, crown work and periodontology. Measurements and patient findings are simulated.", ar: "تدعم الحالات التدريس بإشراف المدرّس في طب الأسنان التحفّظي والتيجان وأمراض اللثة. القياسات والنتائج افتراضية." } },
    ],
    audience: { en: ["Dental students", "Clinical instructors", "University simulation labs"], ar: ["طلبة طب الأسنان", "المشرفون السريريّون", "مختبرات المحاكاة الجامعية"] },
    platforms: { en: ["Meta Quest 3", "English audio and interface"], ar: ["Meta Quest 3", "الصوت والواجهة بالإنجليزية"] },
    motto: { en: "A precise hand still needs to notice a raised hand.", ar: "مهما دقّت حركة يدك، انتبه ليد المريض حين ترتفع." },
  },
  {
    slug: "hajj-umrah-vr",
    archived: true,
    theme: "gold",
    cover: "/projects/hajj/cover.jpg",
    video: "/projects/hajj/video.mp4",
    gallery: [
      { src: "/projects/hajj/kaaba.jpg", caption: { en: "Tawaf around the Kaaba in the Masjid al-Haram", ar: "الطواف حول الكعبة المشرّفة في المسجد الحرام" } },
      { src: "/projects/hajj/masaa.jpg", caption: { en: "The Mas'a, between Safa and Marwa", ar: "المسعى بين الصفا والمروة" } },
      { src: "/projects/hajj/mina.jpg", caption: { en: "The tents of Mina", ar: "خيام مِنى" } },
      { src: "/projects/hajj/arafat.jpg", caption: { en: "Mount Arafat", ar: "جبل عرفات" } },
    ],
    title: { en: "Hajj & Umrah VR Experience", ar: "تجربة الحج والعمرة بالواقع الافتراضي" },
    kind: { en: "Immersive VR journey", ar: "رحلة تفاعلية بالواقع الافتراضي" },
    tagline: {
      en: "Walk through the holy sites and the rites of Hajj and Umrah, from the Masjid al-Haram to Mount Arafat, before you ever travel.",
      ar: "تجوّل في المشاعر المقدّسة وتعرّف على مناسك الحج والعمرة، من المسجد الحرام إلى جبل عرفات، قبل أن تسافر.",
    },
    hook: {
      en: "What if every pilgrim could walk through the rites before they travel?",
      ar: "ماذا لو استطاع كل حاجّ ومعتمر أن يعيش المناسك قبل أن يسافر؟",
    },
    challenge: {
      en: "For most pilgrims, Hajj is a journey of a lifetime that happens once. They prepare from books, lectures and videos, then arrive at vast, crowded sites where knowing where to go and what comes next is hard.",
      ar: "الحج عند أغلب الناس رحلة العمر التي تكون مرة واحدة. يستعدّ لها الحاجّ من الكتب والمحاضرات والفيديوهات، ثم يصل إلى مشاعر واسعة ومزدحمة يصعب فيها أن يعرف أين يذهب وما الخطوة التالية.",
    },
    solution: {
      en: "A first-person virtual journey through faithfully recreated holy sites. Pilgrims and learners stand in the Masjid al-Haram, perform tawaf around the Kaaba, walk the Mas'a, and visit Mina and Arafat, so the places and the order of the rites feel familiar before the trip.",
      ar: "رحلة افتراضية بمنظور الشخص الأول في مشاعر مقدّسة أُعيد بناؤها بعناية. يقف الحاجّ أو المتعلّم في المسجد الحرام، ويطوف حول الكعبة، ويسعى في المسعى، ويزور مِنى وعرفات، فتصبح الأماكن وترتيب المناسك مألوفة قبل السفر.",
    },
    features: [
      {
        icon: "landmark",
        title: { en: "The holy sites, recreated", ar: "المشاعر المقدّسة كما هي" },
        body: {
          en: "The Masjid al-Haram, the Kaaba, the Mas'a, Mina and Arafat, rebuilt in 3D to scale.",
          ar: "المسجد الحرام والكعبة المشرّفة والمسعى ومِنى وعرفات، مبنيّة بأبعاد ثلاثية وبمقاييسها.",
        },
      },
      {
        icon: "route",
        title: { en: "The rites in order", ar: "المناسك بالترتيب" },
        body: {
          en: "Move from station to station and understand what pilgrims do at each place.",
          ar: "انتقل من محطّة إلى أخرى، وافهم ما يؤدّيه الحاجّ في كل مكان.",
        },
      },
      {
        icon: "eye",
        title: { en: "Stand inside the scene", ar: "كأنك هناك" },
        body: {
          en: "A first-person view among pilgrims in ihram gives a real sense of space and atmosphere.",
          ar: "منظور الشخص الأول بين الحجّاج بلباس الإحرام يمنح إحساسًا حقيقيًا بالمكان وأجوائه.",
        },
      },
      {
        icon: "devices",
        title: { en: "Web and standalone apps", ar: "على الويب وكتطبيقات" },
        body: {
          en: "Runs in the browser and as standalone apps, so it reaches pilgrims wherever they are.",
          ar: "يعمل في المتصفّح وكتطبيقات مستقلة، فيصل إلى الحجّاج أينما كانوا.",
        },
      },
    ],
    steps: {
      title: { en: "The journey", ar: "الرحلة" },
      heading: { en: "Stations of the experience", ar: "محطّات التجربة" },
      items: [
        {
          title: { en: "Masjid al-Haram & Tawaf", ar: "المسجد الحرام والطواف" },
          body: { en: "Enter the Haram and circle the Kaaba among pilgrims in ihram.", ar: "ادخل الحرم وطُف حول الكعبة المشرّفة بين الحجّاج بلباس الإحرام." },
        },
        {
          title: { en: "Sa'i between Safa and Marwa", ar: "السعي بين الصفا والمروة" },
          body: { en: "Walk the Mas'a, the covered corridor between the two hills.", ar: "امشِ في المسعى، الممرّ المسقوف بين الجبلين." },
        },
        {
          title: { en: "Mina", ar: "مِنى" },
          body: { en: "Walk between the rows of white tents where pilgrims stay.", ar: "تجوّل بين صفوف الخيام البيضاء التي يقيم فيها الحجّاج." },
        },
        {
          title: { en: "Arafat", ar: "عرفات" },
          body: { en: "Climb Mount Arafat, the site of the greatest day of Hajj.", ar: "اصعد جبل عرفات، موضع الركن الأعظم من أركان الحج." },
        },
      ],
    },
    value: [
      {
        title: { en: "Confident pilgrims", ar: "حاجّ أكثر ثقة" },
        body: {
          en: "Knowing the sites and the sequence of rites in advance reduces confusion and anxiety on the trip.",
          ar: "معرفة الأماكن وترتيب المناسك مسبقًا تقلّل الارتباك والقلق أثناء الرحلة.",
        },
      },
      {
        title: { en: "Better preparation programs", ar: "برامج توعية أفضل" },
        body: {
          en: "A practical tool for Hajj and Umrah operators and awareness campaigns, beyond lectures and leaflets.",
          ar: "أداة عملية لشركات الحج والعمرة وحملات التوعية، تتجاوز المحاضرات والنشرات.",
        },
      },
      {
        title: { en: "Learning for every age", ar: "تعلّم لكل الأعمار" },
        body: {
          en: "Students and children understand the fifth pillar of Islam by seeing and visiting it, not only reading.",
          ar: "يفهم الطلبة والأطفال الركن الخامس من أركان الإسلام بالمشاهدة والزيارة، لا بالقراءة فقط.",
        },
      },
      {
        title: { en: "Closer to the holy sites", ar: "قريبًا من المشاعر" },
        body: {
          en: "People who can't travel yet can still experience the places they long to visit.",
          ar: "من لم يتيسّر له السفر بعد، يستطيع أن يعيش أجواء الأماكن التي يشتاق إليها.",
        },
      },
    ],
    audience: {
      en: ["Pilgrims", "Hajj & Umrah operators", "Awareness campaigns", "Schools", "Islamic centres"],
      ar: ["الحجّاج والمعتمرون", "شركات الحج والعمرة", "حملات التوعية", "المدارس", "المراكز الإسلامية"],
    },
    platforms: { en: ["Web", "Standalone apps", "Unity"], ar: ["الويب", "تطبيقات مستقلة", "Unity"] },
    motto: {
      en: "Live the journey before the journey.",
      ar: "عِش الرحلة قبل أن تبدأ الرحلة.",
    },
  },
  {
    slug: "hijra-vr",
    archived: true,
    theme: "amber",
    cover: "/projects/hijra/cover.jpg",
    video: "/projects/hijra/video.mp4",
    gallery: [
      { src: "/projects/hijra/makkah.jpg", caption: { en: "Makkah at the time of the Hijra", ar: "مكّة في زمن الهجرة" } },
      { src: "/projects/hijra/night.jpg", caption: { en: "The night of the Hijra", ar: "ليلة الهجرة" } },
      { src: "/projects/hijra/cave.jpg", caption: { en: "The Cave of Thawr", ar: "غار ثور" } },
      { src: "/projects/hijra/madinah.jpg", caption: { en: "Arriving in Madinah", ar: "الوصول إلى المدينة المنوّرة" } },
    ],
    title: { en: "Hijra VR Experience", ar: "تجربة الهجرة النبوية بالواقع الافتراضي" },
    kind: { en: "Story-driven VR experience", ar: "تجربة قصصية بالواقع الافتراضي" },
    tagline: {
      en: "Relive the Hijra of Prophet Muhammad (PBUH) from Makkah to Madinah through interactive historical environments and storytelling.",
      ar: "عِش هجرة النبي ﷺ من مكّة إلى المدينة عبر بيئات تاريخية تفاعلية وسرد قصصي.",
    },
    hook: {
      en: "What if students could live the Hijra, not just read about it?",
      ar: "ماذا لو عاش الطلبة أحداث الهجرة النبوية، بدل أن يقرؤوها فقط؟",
    },
    challenge: {
      en: "The Seerah is usually taught through text and lectures. Students memorise names, dates and places, but find it hard to picture the events, the distances and what the journey really meant.",
      ar: "تُدرَّس السيرة النبوية غالبًا بالنصوص والمحاضرات. يحفظ الطلبة الأسماء والتواريخ والأماكن، لكن يصعب عليهم تخيّل الأحداث والمسافات وما عنته تلك الرحلة حقًّا.",
    },
    solution: {
      en: "A story-driven VR journey that follows the Hijra event by event, from Makkah to the Cave of Thawr to Madinah, in recreated historical environments with characters and narration.",
      ar: "رحلة قصصية بالواقع الافتراضي تتتبّع الهجرة حدثًا بعد حدث، من مكّة إلى غار ثور إلى المدينة المنوّرة، في بيئات تاريخية مُعاد بناؤها مع شخصيات وسرد صوتي.",
    },
    features: [
      {
        icon: "book",
        title: { en: "Storytelling", ar: "سرد قصصي" },
        body: {
          en: "The events unfold in order with narration, so the story is easy to follow and remember.",
          ar: "تتوالى الأحداث بترتيبها مع سرد صوتي، فتسهل متابعة القصة وتذكّرها.",
        },
      },
      {
        icon: "landmark",
        title: { en: "Historical environments", ar: "بيئات تاريخية" },
        body: {
          en: "Makkah, the desert route, the Cave of Thawr and Madinah, recreated as they were 1,400 years ago.",
          ar: "مكّة وطريق الصحراء وغار ثور والمدينة المنوّرة، كما كانت قبل 1400 عام.",
        },
      },
      {
        icon: "moon",
        title: { en: "Key moments", ar: "لحظات فارقة" },
        body: {
          en: "Stand in the scene on the night of the Hijra, inside the cave and on arrival in Madinah.",
          ar: "قف في قلب المشهد ليلة الهجرة، وداخل الغار، ولحظة الوصول إلى المدينة.",
        },
      },
      {
        icon: "devices",
        title: { en: "Web and standalone apps", ar: "على الويب وكتطبيقات" },
        body: {
          en: "Runs in the browser and as standalone apps for classrooms, events and exhibitions.",
          ar: "يعمل في المتصفّح وكتطبيقات مستقلة، للصفوف والفعاليات والمعارض.",
        },
      },
    ],
    steps: {
      title: { en: "The journey", ar: "الرحلة" },
      heading: { en: "From Makkah to Madinah", ar: "من مكّة إلى المدينة المنوّرة" },
      items: [
        {
          title: { en: "Makkah", ar: "مكّة" },
          body: { en: "Explore Makkah and its streets at the time of the Prophet (PBUH).", ar: "تجوّل في مكّة وطرقاتها في زمن النبي ﷺ." },
        },
        {
          title: { en: "The night of the Hijra", ar: "ليلة الهجرة" },
          body: { en: "Witness the night the Quraysh gathered outside the house.", ar: "اشهد الليلة التي تجمّعت فيها قريش أمام البيت." },
        },
        {
          title: { en: "The Cave of Thawr", ar: "غار ثور" },
          body: { en: "Step inside the cave where the Prophet (PBUH) and Abu Bakr took refuge.", ar: "ادخل الغار الذي آوى إليه النبي ﷺ وأبو بكر رضي الله عنه." },
        },
        {
          title: { en: "Arriving in Madinah", ar: "الوصول إلى المدينة" },
          body: { en: "Reach Madinah among its palm groves at the end of the journey.", ar: "اختتم الرحلة بالوصول إلى المدينة المنوّرة بين بساتين النخيل." },
        },
      ],
    },
    value: [
      {
        title: { en: "Lessons that stay", ar: "دروس تبقى في الذاكرة" },
        body: {
          en: "Living the events in place makes the Seerah memorable far beyond a textbook page.",
          ar: "عيش الأحداث في أماكنها يجعل السيرة النبوية حاضرة في الذاكرة أكثر بكثير من صفحة في كتاب.",
        },
      },
      {
        title: { en: "Curriculum brought to life", ar: "منهج ينبض بالحياة" },
        body: {
          en: "A ready-made companion for Islamic education and history lessons in schools.",
          ar: "رفيق جاهز لدروس التربية الإسلامية والتاريخ في المدارس.",
        },
      },
      {
        title: { en: "Values, not just facts", ar: "قيم لا معلومات فقط" },
        body: {
          en: "Sacrifice, trust and companionship become real when students see the journey unfold.",
          ar: "التضحية والثقة والصحبة تصبح قيمًا حيّة حين يرى الطلبة الرحلة أمامهم.",
        },
      },
      {
        title: { en: "Engaging for every audience", ar: "جاذبة لكل الفئات" },
        body: {
          en: "Suited to Hijri New Year events, museums, exhibitions and family programs.",
          ar: "مناسبة لفعاليات رأس السنة الهجرية والمتاحف والمعارض والبرامج العائلية.",
        },
      },
    ],
    audience: {
      en: ["Schools", "Islamic education teachers", "Islamic centres", "Museums & exhibitions", "Families"],
      ar: ["المدارس", "معلّمو التربية الإسلامية", "المراكز الإسلامية", "المتاحف والمعارض", "العائلات"],
    },
    platforms: { en: ["Web", "Standalone apps", "Unity"], ar: ["الويب", "تطبيقات مستقلة", "Unity"] },
    motto: {
      en: "History you don't just read. History you live.",
      ar: "تاريخ لا تقرؤه فقط، بل تعيشه.",
    },
  },
];

// Only published entries feed the sitemap, static routes and project cards.
export const projects = catalog.filter((project) => !project.archived);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Gradient and accent classes per theme. */
export const themeStyles: Record<
  ProjectTheme,
  { text: string; frame: string; glow: string; soft: string; chip: string; dot: string; shadow: string }
> = {
  teal: {
    text: "text-gradient-immersive",
    frame: "from-teal/60 via-teal-soft/50 to-teal/30",
    glow: "text-teal/20",
    soft: "text-teal-soft",
    chip: "border-teal/40 bg-teal/10 text-teal-soft",
    dot: "from-teal/50 to-teal/10",
    shadow: "shadow-[0_28px_90px_-40px_rgb(20_184_166/0.35)]",
  },
  gold: {
    text: "bg-gradient-to-r from-[#fde68a] via-[#fbbf24] to-[#f59e0b] bg-clip-text text-transparent",
    frame: "from-[#fde68a] via-orange to-[#b45309]",
    glow: "text-orange/20",
    soft: "text-[#fcd34d]",
    chip: "border-orange/40 bg-orange/10 text-[#fcd34d]",
    dot: "from-[#fbbf24] to-orange",
    shadow: "shadow-[0_40px_120px_-30px_rgb(245_158_11/0.5)]",
  },
  amber: {
    text: "bg-gradient-to-r from-[#fdba74] via-[#fb923c] to-pink bg-clip-text text-transparent",
    frame: "from-[#fdba74] via-[#fb923c] to-pink",
    glow: "text-[#fb923c]/20",
    soft: "text-[#fdba74]",
    chip: "border-[#fb923c]/40 bg-[#fb923c]/10 text-[#fdba74]",
    dot: "from-[#fb923c] to-pink",
    shadow: "shadow-[0_40px_120px_-30px_rgb(251_146_60/0.5)]",
  },
};
