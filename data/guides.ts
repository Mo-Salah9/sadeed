import { solutionList, solutions, type Solution } from "./solutions";
import { resources } from "./resources";
import type { Locale } from "@/i18n/routing";

type Guide = Solution & {
  reference?: { url: string; name: Record<Locale, string> };
  related?: string;
  brief?: Record<Locale, { title: string; text: string }>;
};

export const regionalGuides = [
  {
    slug: "vr-training-saudi-arabia", service: "vr", image: "/projects/dental-skills-vr/adam-task.webp",
    project: "dental-skills-vr", related: solutions.vr.slug,
    brief: {
      en: {
        title: "Choosing VR or AR for a Saudi skills centre",
        text: "An instructor can use augmented reality to label a physical dental unit, then use virtual patients for the part of the encounter that needs repetition. For a custom XRStep pilot, share the learning outcome, the preferred interface language and the number of students who need a turn each hour."
      },
      ar: {
        title: "كيف يختار مركز مهارات في السعودية بين الواقع الافتراضي والمعزز؟",
        text: "يمكن استخدام الواقع المعزز لتعريف الطلبة بأجزاء كرسي الأسنان في المعمل، ثم تدريبهم على حوار متكرر مع مرضى افتراضيين. لتطوير تجربة مخصّصة مع XRStep، حدّد المهارة المطلوبة ولغة الواجهة وعدد الطلبة الذين سيستخدمون النظارة خلال الساعة."
      }
    },
    reference: {
      url: "https://pnu.edu.sa/ar/Agencies/PostgraduateStudies/OpenAccessResearch/Pages/Health.aspx",
      name: { en: "Princess Nourah bint Abdulrahman University", ar: "جامعة الأميرة نورة بنت عبدالرحمن" },
    },
    copy: {
      en: {
        label: "Saudi Arabia",
        title: "VR training for universities in Saudi Arabia",
        summary: "Plan a clinical simulation pilot for a Saudi university. Try a three-station dental skills session and use a simple observation sheet for instructor feedback.",
        scene: "A skills lab with three stations",
        example: "In Riyadh, Princess Nourah bint Abdulrahman University describes progressive exercises in its surgical VR lab. For a dental teaching pilot, we suggest a similar progression in a different subject. Start by orienting the student in the clinic, then add mirror handling and finally a conversation with a patient.",
        exercise: "A 30-minute dental simulation pilot",
        steps: [
          "Station one, 8 minutes. Watch the dental clip. Have each pair name the controls they expect to use and agree on the signal that means the patient wants a pause.",
          "Station two, 12 minutes. Take turns in the headset. One student sets up the chair and mirror while the other marks whether each action was independent, prompted or missed.",
          "Station three, 10 minutes. Revisit the patient cue. Compare the two observation sheets and select one action each student should repeat."
        ],
        question: "How would a faculty team in Riyadh or Jeddah evaluate a trial?",
        answer: "Record equipment setup time separately from practice time. Ask instructors whether the three observation categories produced consistent judgements. Decide which tasks deserve headset time before planning a larger cohort."
      },
      ar: {
        label: "السعودية",
        title: "التدريب بالواقع الافتراضي للجامعات في السعودية",
        summary: "خطة تجربة لمراكز المحاكاة السريرية في السعودية. وزّع تدريب طلبة طب الأسنان على ثلاث محطات واستخدم بطاقة ملاحظة بسيطة لتقييم الأداء.",
        scene: "ثلاث محطات في معمل المهارات السريرية",
        example: "تصف جامعة الأميرة نورة بنت عبدالرحمن في الرياض تمارين تتدرّج في الصعوبة داخل معمل الواقع الافتراضي للتدريب الجراحي. نقترح تطبيق فكرة التدرّج في مجال آخر هو تعليم طب الأسنان. يبدأ الطالب بالتعرّف على العيادة، ثم يضبط المرآة، ثم يجمع بين استخدام الأداة والتواصل مع المريض.",
        exercise: "خطة حصة محاكاة أسنان مدتها ٣٠ دقيقة",
        steps: [
          "المحطة الأولى، ٨ دقائق. شاهدوا مقطع العيادة. يحدّد كل طالبين عناصر التحكم التي سيستخدمانها والإشارة التي يطلب بها المريض التوقف.",
          "المحطة الثانية، ١٢ دقيقة. يتناوب الطالبان على النظارة. يضبط أحدهما الكرسي والمرآة ويسجّل الآخر أمام كل مهمة إن أتمّها زميله وحده أو بمساعدة أو أغفلها.",
          "المحطة الثالثة، ١٠ دقائق. أعيدوا مشهد إشارة المريض. قارِنوا بطاقتي الملاحظة واختاروا مهارة واحدة يعيد كل طالب ممارستها."
        ],
        question: "كيف يقيّم فريق التدريس في الرياض أو جدة التجربة؟",
        answer: "افصلوا زمن تجهيز المعدات عن وقت الممارسة. تحقّقوا من اتساق التقييم بين المدرّسين عند استخدام الفئات الثلاث، ثم حدّدوا المهام التي تستحق تخصيص وقت النظارة لها قبل زيادة أعداد المتدرّبين."
      }
    }
  },
  {
    slug: "healthcare-simulation-qatar", service: "vr", image: "/projects/dental-skills-vr/adam.webp",
    project: "dental-skills-vr", related: solutions.games.slug,
    brief: {
      en: {
        title: "Designing VR and AR learning materials for a team in Doha",
        text: "For a custom healthcare or pharmacy module in Qatar, separate the language of the patient from the language of the assessment. Collect one approved term for each instrument in Arabic and English. Use that same vocabulary in the virtual clinic, an augmented reality equipment guide and the tutor's marking sheet."
      },
      ar: {
        title: "تطوير مواد تعليمية بالواقع الافتراضي والمعزز في الدوحة",
        text: "عند تصميم وحدة تدريبية مخصّصة لكليات الصحة أو الصيدلة في قطر، حدّد لغة حوار المريض ولغة التقييم كلًا على حدة. اختر مصطلحًا معتمدًا لكل أداة بالعربية والإنجليزية، واستخدمه في العيادة الافتراضية ودليل الأجهزة بالواقع المعزز وبطاقة تقييم المدرّس."
      }
    },
    reference: {
      url: "https://www.qu.edu.qa/en-us/Colleges/health/clinical-affairs/tamayuz-center",
      name: { en: "Qatar University", ar: "جامعة قطر" },
    },
    copy: {
      en: {
        label: "Qatar",
        title: "Healthcare simulation and VR training in Qatar",
        summary: "A bilingual workshop plan for health educators in Doha. Combine a virtual patient encounter with role-play to practise listening, consent and handover.",
        scene: "One case, two conversations",
        example: "Qatar University describes how its Tamayuz Simulation Center uses people trained to portray patients. In this independent workshop plan, a recorded VR encounter gives everyone the same starting point. A second conversation with a classmate lets students respond to an unexpected answer.",
        exercise: "An English and Arabic communication workshop",
        steps: [
          "Play the English dental visit with Arabic subtitles. Ask students to separate the words the patient actually used from the conclusions they drew.",
          "Switch to Arabic for the role-play. One student plays the patient, another asks a follow-up question and a third records whether permission was requested before the next action.",
          "Give a short handover in English. Have the observer identify one detail that changed meaning in translation, then replay the relevant part of the video."
        ],
        question: "Does this exercise need a bilingual VR application?",
        answer: "The Dental Skills VR experience runs in English. The website walkthrough has Arabic subtitles. The tutor leads the Arabic role-play outside the headset and can adapt the dialogue to the language used in the programme."
      },
      ar: {
        label: "قطر",
        title: "المحاكاة الصحية والتدريب بالواقع الافتراضي في قطر",
        summary: "ورشة ثنائية اللغة لكليات العلوم الصحية في الدوحة تجمع بين زيارة مريض افتراضي ولعب الأدوار للتدرّب على الاستماع وطلب الموافقة وتسليم الحالة.",
        scene: "حالة واحدة وحواران",
        example: "تشرح جامعة قطر كيف يستعين مركز تميّز للمحاكاة بأشخاص مدرّبين على أداء دور المريض. في هذه الورشة التي نقترحها، يبدأ الطلبة بمشاهدة الزيارة الافتراضية نفسها. ثم يجرون حوارًا مع زميل يتقمّص دور المريض ويتدرّبون على التعامل مع إجابة لم يتوقّعوها.",
        exercise: "ورشة للتواصل بالعربية والإنجليزية",
        steps: [
          "اعرض زيارة عيادة الأسنان باللغة الإنجليزية مع الترجمة العربية. اطلب من الطلبة التمييز بين كلام المريض الفعلي واستنتاجاتهم الشخصية.",
          "انتقل إلى العربية. يؤدّي طالب دور المريض ويطرح الثاني سؤال متابعة، بينما يسجّل الثالث ما إذا طلب زميله الإذن قبل الانتقال للخطوة التالية.",
          "قدّموا ملخّصًا قصيرًا للحالة بالإنجليزية. يحدّد المراقب تفصيلًا تغيّر معناه عند الترجمة ثم تعيد المجموعة مشاهدة المقطع المعني."
        ],
        question: "هل تتطلّب الورشة تطبيق واقع افتراضي باللغتين؟",
        answer: "تعمل تجربة طب الأسنان داخل النظارة باللغة الإنجليزية. يتوفر على الموقع تسجيل للجولة مع ترجمة عربية. يدير المدرّس الحوار العربي خارج النظارة ويمكنه تكييفه مع لغة التدريس المعتمدة في الكلية."
      }
    }
  },
  {
    slug: "industrial-vr-training-uae", service: "ar", image: "/projects/tablet/coat.jpg",
    project: "tablet-manufacturing-vr", related: solutions.industry.slug,
    brief: {
      en: {
        title: "Planning a pilot across Dubai and Abu Dhabi",
        text: "For a UAE company or university comparing two training sites, use the same virtual workstation as a reference. Ask each local trainer to mark differences in panel layout, terminology and trainee access. A developer can then estimate which 3D assets can be shared and which AR labels need a site-specific version."
      },
      ar: {
        title: "تخطيط تجربة تدريبية بين دبي وأبوظبي",
        text: "يمكن لشركة أو جامعة في الإمارات استخدام محطة افتراضية واحدة مرجعًا للمقارنة بين موقعين. اطلب من المدرّبين تحديد الفروقات في ترتيب لوحة التحكم والمصطلحات وإمكانية وصول المتدرّب إلى المعدات. يستعين المطوّر بهذه الملاحظات لتحديد النماذج ثلاثية الأبعاد المشتركة وتسميات الواقع المعزز الخاصة بكل موقع."
      }
    },
    reference: {
      url: "https://www.ku.ac.ae/facilities/industrial-visualization-lab-facilities",
      name: { en: "Khalifa University", ar: "جامعة خليفة" },
    },
    copy: {
      en: {
        label: "United Arab Emirates",
        title: "Industrial VR and AR training in the UAE",
        summary: "A pilot for engineering and vocational training in Dubai and Abu Dhabi. Compare VR machine simulation with AR guidance at a real workstation.",
        scene: "Evaluate a workstation before building a full line",
        example: "Khalifa University describes using its Industrial Visualization Lab to teach workplace design and ergonomics. In this proposed training trial, use one station from a virtual pharmaceutical production line to find out where visibility and reach affect a trainee's decisions.",
        exercise: "A comparison for a technical training team",
        steps: [
          "In VR, ask trainees to locate a control, point to the material path and describe where to look for the result. Note whenever they change position to see a label.",
          "On a training mock-up, test a proposed AR label from a second angle. Record any position where the label covers a physical marking or points to the wrong component.",
          "Compare the two trials. Use a worksheet with four columns for task, viewing angle, assistance needed and suggested change. Choose one issue to fix and rerun the trial."
        ],
        question: "Which technology should a UAE training centre pilot first?",
        answer: "Start with VR when machine access limits practice or an internal mechanism is hard to see. Try an AR prototype when the physical layout matters most. The tablet manufacturing demonstration here illustrates the VR approach."
      },
      ar: {
        label: "الإمارات العربية المتحدة",
        title: "التدريب الصناعي بالواقع الافتراضي والمعزز في الإمارات",
        summary: "تجربة مقترحة للتدريب الهندسي والمهني في دبي وأبوظبي تقارن بين محاكاة الآلات بالواقع الافتراضي والإرشاد بالواقع المعزز في محطة عمل حقيقية.",
        scene: "قيّم محطة عمل قبل بناء خط افتراضي كامل",
        example: "تشرح جامعة خليفة استخدام مختبر التصوّر الصناعي في تدريس تصميم أماكن العمل وملاءمتها لحركة الإنسان. نقترح اختبار محطة واحدة من خط إنتاج دوائي افتراضي لمعرفة أثر وضوح الرؤية وسهولة الوصول إلى الأدوات في قرارات المتدرّب.",
        exercise: "مقارنة عملية لفريق التدريب التقني",
        steps: [
          "داخل الواقع الافتراضي، اطلب من المتدرّب تحديد زرّ التحكم ومسار المادة وموقع ظهور النتيجة. دوّن متى يغيّر مكانه لرؤية علامة.",
          "جرّب تسمية بالواقع المعزز على مجسّم تدريبي من زاوية ثانية. سجّل أي موضع تُخفي فيه التسمية علامة حقيقية أو تشير إلى جزء خاطئ.",
          "قارن التجربتين باستخدام ورقة من أربعة أعمدة للمهمة وزاوية النظر والمساعدة المطلوبة والتعديل المقترح. اختر مشكلة واحدة وعالجها ثم أعد الاختبار."
        ],
        question: "بأي تقنية يبدأ مركز التدريب في الإمارات؟",
        answer: "ابدأ بالواقع الافتراضي إذا كانت فرص استخدام الآلة محدودة أو كانت آليتها الداخلية صعبة الرؤية. جرّب الواقع المعزز إذا كان ترتيب الأجزاء على الآلة الحقيقية محور التدريب. يوضّح عرض تصنيع الأقراص هنا أسلوب الواقع الافتراضي."
      }
    }
  }
] as const satisfies Guide[];

export const guides: Guide[] = [...solutionList, ...regionalGuides, ...resources];
export const getSolution = (slug: string) => guides.find(item => item.slug === slug);
