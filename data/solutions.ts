import type { Locale } from "@/i18n/routing";
import type { ServiceOption } from "@/lib/contact-schema";

type Copy = {
  label: string;
  title: string;
  summary: string;
  scene: string;
  example: string;
  exercise: string;
  steps: [string, string, string];
  question: string;
  answer: string;
};

export type Solution = {
  slug: string;
  service: ServiceOption;
  image: string;
  project: string;
  copy: Record<Locale, Copy>;
};

export const solutions = {
  vr: {
    slug: "vr-education",
    service: "vr",
    image: "/projects/dental-skills-vr/clinic.webp",
    project: "dental-skills-vr",
    copy: {
      en: {
        label: "VR in education",
        title: "Virtual reality training for universities",
        summary: "Plan a VR class where students practise a clinical encounter, observe a partner and discuss their decisions. Explore a dental simulation on Meta Quest 3.",
        scene: "What can a partner see that the student missed?",
        example: "In Dental Skills VR, Adam raises a hand to ask for a break. A student concentrating on the mirror can miss the signal. Use that moment to teach attention and communication alongside instrument handling. The virtual clinic gives the whole group a shared case to discuss.",
        exercise: "A paired exercise for a clinical skills lab",
        steps: [
          "Before the visit, ask the student to explain how they will check that the patient is comfortable. Give their partner one thing to observe.",
          "Run the encounter. The observer notes what the student was doing when Adam raised his hand and what happened next.",
          "Swap roles and repeat the visit. Compare the two observations before revealing the review screen."
        ],
        question: "Can I teach a session with one VR headset?",
        answer: "Start with the recorded walkthrough so everyone knows the case. Rotate one pair at a time through the headset while the rest of the class reviews the same interaction on video. Use supervised practical work to assess hands-on competence."
      },
      ar: {
        label: "الواقع الافتراضي في التعليم",
        title: "التدريب بالواقع الافتراضي في الجامعات",
        summary: "صمّم حصة تطبيقية يتدرّب فيها طلبة طب الأسنان على التعامل مع المريض داخل عيادة افتراضية، ثم يناقشون قراراتهم مع زملائهم باستخدام نظارة Meta Quest 3.",
        scene: "ما الذي لاحظه الزميل وغاب عن الطالب؟",
        example: "يرفع آدم يده في عيادة الأسنان الافتراضية ليطلب استراحة. قد ينشغل الطالب بصورة السن في المرآة فلا ينتبه للإشارة. يمكن للمدرّس أن يستثمر هذه اللحظة لمناقشة التواصل مع المريض أثناء استخدام الأدوات، انطلاقًا من حالة شاهدها الجميع.",
        exercise: "تمرين ثنائي في مختبر المهارات السريرية",
        steps: [
          "قبل الزيارة، اطلب من الطالب توضيح كيف سيتأكد من راحة المريض. حدّد لزميله سلوكًا واحدًا يراقبه.",
          "يبدأ الطالب الزيارة ويسجّل زميله ما كان يفعله لحظة رفع آدم يده وكيف استجاب له.",
          "يتبادل الطالبان الدورين ويعيدان الزيارة. قارنا ملاحظاتهما قبل عرض شاشة المراجعة."
        ],
        question: "كيف أدير الحصة إذا كانت لديّ نظارة واحدة فقط؟",
        answer: "ابدأ بعرض تسجيل الزيارة ليتعرّف الجميع على الحالة. يتناوب كل طالبين على استخدام النظارة بينما يحلّل الباقون الموقف نفسه في الفيديو. خصّص التدريب العملي تحت الإشراف لتقييم إتقان المهارة باليد."
      }
    }
  },
  ar: {
    slug: "augmented-reality-training",
    service: "ar",
    image: "/brand/hardware.webp",
    project: "hplc-virtual-lab",
    copy: {
      en: {
        label: "Augmented reality guides",
        title: "Augmented reality app development for equipment training",
        summary: "Plan a mobile AR app with XRStep. Help trainees locate parts on real equipment, follow an interactive guide and practise without labels.",
        scene: "Which part is the learner looking at?",
        example: "Imagine two similar fittings on a laboratory instrument. A printed diagram shows both from the front, but a learner standing to one side sees a different arrangement. An augmented reality guide can place the name beside the component in the camera view and ask the learner to identify the connection.",
        exercise: "A first AR prototype for a laboratory",
        steps: [
          "Choose one instrument model. Photograph the panel from the positions students actually use and mark the parts they confuse.",
          "Show one label and one question at a time. Keep the physical controls and markings visible, with a labelled photo available if the camera loses its reference.",
          "Remove the labels and ask the learner to find the part again. Check the guide on the phones or tablets available in the lab."
        ],
        question: "Should we use AR or VR for an instrument lesson?",
        answer: "Choose AR when the instrument is present and students need help locating a component. Choose virtual reality when the class needs to practise the whole sequence without access to the machine. Our HPLC walkthrough shows that second approach."
      },
      ar: {
        label: "أدلة الواقع المعزز",
        title: "تطوير تطبيقات الواقع المعزز للتدريب على الأجهزة",
        summary: "خطّط مع XRStep لتطبيق واقع معزز (AR) على الهاتف أو الجهاز اللوحي. تعرّف على كيفية إظهار أسماء القطع على جهاز حقيقي واختبار المتدرّب بعد إخفائها.",
        scene: "أيّ قطعة ينظر إليها المتدرّب؟",
        example: "تخيّل وصلتين متشابهتين في جهاز مخبري. يوضّح الرسم الورقي موضعيهما من الأمام، لكن الطالب الواقف جانبًا يراهما بترتيب مختلف. يمكن لدليل الواقع المعزز أن يعرض اسم القطعة بجانبها على شاشة الهاتف، ثم يطلب من الطالب تحديد الوصلة بنفسه.",
        exercise: "تصميم نموذج أولي لدليل مخبري",
        steps: [
          "اختر طرازًا واحدًا من الجهاز. صوّر اللوحة من الزوايا التي يقف عندها الطلبة وحدّد الأجزاء التي يخلطون بينها.",
          "اعرض تسمية واحدة وسؤالًا واحدًا في كل مرة مع إبقاء الأزرار والعلامات واضحة. وفّر صورة مشروحة إذا فقدت الكاميرا موضع الجهاز.",
          "أخفِ التسميات واطلب من الطالب تحديد القطعة مرة أخرى. جرّب الدليل على الهواتف أو الأجهزة اللوحية المتاحة في المختبر."
        ],
        question: "متى أختار الواقع المعزز ومتى أختار الواقع الافتراضي؟",
        answer: "يناسب الواقع المعزز درسًا يتوفر فيه الجهاز الحقيقي ويحتاج الطالب إلى تحديد أجزائه. أما إذا كان المطلوب تكرار تجربة كاملة دون توفر الجهاز، فشاهد كيف نستخدم الواقع الافتراضي في محاكاة مختبر HPLC."
      }
    }
  },
  labs: {
    slug: "virtual-labs",
    service: "vr",
    image: "/projects/hplc/lab.jpg",
    project: "hplc-virtual-lab",
    copy: {
      en: {
        label: "Virtual laboratories",
        title: "Virtual labs for pharmacy and chemistry",
        summary: "Use a virtual HPLC laboratory to teach analytical chemistry. Trace a sample from a vial to a chromatogram and plan a pre-lab exercise for pharmacy students.",
        scene: "How does a vial become a point on a graph?",
        example: "The HPLC virtual lab follows the sugars in apple juice. Students arrange the standard vials, prepare an injection sequence and watch the autosampler work. As peak areas appear, the class can connect a physical position on the tray to a calibration point on the screen.",
        exercise: "A pre-lab exercise with the HPLC simulator",
        steps: [
          "Give each pair a sketch of the vial tray. Ask them to label the standards and the unknown sample before starting the sequence.",
          "Pause the walkthrough at the system suitability check. Ask why repeated injections of one standard answer a different question from injections at several concentrations.",
          "Pick one point on the calibration plot. Ask the group to trace it back to a peak, an injection and a vial, then explain how they would spot a mismatch."
        ],
        question: "How can I use the simulation before a booked lab session?",
        answer: "Have students bring an annotated tray map and explain one calibration point to the instructor. In the physical lab they can compare the simulated interface with their instrument and practise under supervision."
      },
      ar: {
        label: "المختبرات الافتراضية",
        title: "مختبرات افتراضية للصيدلة والكيمياء",
        summary: "استخدم مختبر HPLC الافتراضي لتدريس الكيمياء التحليلية. يتتبّع طلبة الصيدلة العيّنة من القارورة إلى مخطط الفصل ويستعدّون للتجربة المخبرية.",
        scene: "كيف تتحوّل قارورة على الحامل إلى نقطة على منحنى المعايرة؟",
        example: "تتبّع تجربة الكروماتوغرافيا السائلة عالية الأداء السكريات في عصير التفاح. يرتّب الطالب قوارير المحاليل القياسية ويحدّد تسلسل الحقن، ثم يراقب الحاقن الآلي. عند ظهور مساحات القمم يستطيع ربط موقع القارورة بنقطة على منحنى المعايرة.",
        exercise: "تمرين تحضيري باستخدام محاكي جهاز HPLC",
        steps: [
          "وزّع رسمًا لحامل القوارير على كل طالبين واطلب منهما تحديد أماكن المحاليل القياسية والعيّنة المجهولة قبل بدء الحقن.",
          "أوقف الفيديو عند اختبار ملاءمة النظام. ما الفرق بين الهدف من تكرار حقن محلول واحد والهدف من حقن محاليل بتراكيز مختلفة؟",
          "اختر نقطة على منحنى المعايرة. اطلب من الطلبة تتبّعها إلى القمة ثم الحقنة ثم القارورة، وشرح كيف يمكنهم اكتشاف خطأ في الترتيب."
        ],
        question: "كيف أستفيد من المحاكاة قبل موعد المختبر؟",
        answer: "اطلب من الطلبة إحضار مخطط الحامل وشرح نقطة واحدة من منحنى المعايرة للمدرّس. في المختبر الفعلي يقارنون واجهة المحاكاة بجهاز الجامعة ويتدرّبون على استخدامه تحت الإشراف."
      }
    }
  },
  industry: {
    slug: "industrial-training",
    service: "vr",
    image: "/projects/tablet/die.jpg",
    project: "tablet-manufacturing-vr",
    copy: {
      en: {
        label: "Industrial simulation",
        title: "Industrial VR training for production teams",
        summary: "Explore a pharmaceutical manufacturing simulation with 14 stations. Plan operator onboarding and vocational training around a virtual tablet production line.",
        scene: "What changes between two stations?",
        example: "In a virtual tablet factory, the trainee follows one batch from weighing through compression, coating and blister packaging. The batch gives a new operator a reason to look beyond a single machine. What arrived at this station, what changed here and what will the next operator receive?",
        exercise: "A handover drill on a virtual production line",
        steps: [
          "Assign two neighbouring stations to different learners. Ask the first learner to describe the material and its current state without naming the next machine.",
          "Have the second learner identify the next operation. Use the chapter on the tablet press to compare what is visible outside the machine with the movement inside the die.",
          "Replay the handover. Each learner records one observation and one question to check against the site's approved training documents."
        ],
        question: "Can the simulation match our own equipment?",
        answer: "For a custom build, start with a station layout, a reference photo and the exact handover your trainer wants to assess. Review that station with an experienced operator before modelling a full production line."
      },
      ar: {
        label: "المحاكاة الصناعية",
        title: "التدريب الصناعي بالواقع الافتراضي",
        summary: "اكتشف محاكاة مصنع أدوية يضم ١٤ محطة. استخدم خط إنتاج الأقراص الافتراضي في التدريب المهني وتهيئة مشغّلي المعدات الجدد.",
        scene: "ما الذي يتغيّر بين محطتين في المصنع؟",
        example: "يتابع المتدرّب دفعة دوائية واحدة من الوزن إلى الكبس والتغليف بطبقة خارجية ثم التعبئة في الشرائط. يربط مسار الدفعة بين الآلات المختلفة. ماذا استلم المشغّل في هذه المحطة؟ ماذا تغيّر في المنتج؟ وماذا سيتسلّم زميله في المحطة التالية؟",
        exercise: "تمرين تسليم الدفعة بين محطات الإنتاج",
        steps: [
          "وزّع محطتين متتاليتين على متدرّبين. اطلب من الأول وصف المادة وحالتها دون ذكر اسم الآلة التالية.",
          "يحدّد المتدرّب الثاني العملية التالية. اعرض فصل مكبس الأقراص لمقارنة ما يظهر خارج الآلة بحركة الأجزاء داخل القالب.",
          "أعِد تمرين التسليم. يدوّن كل متدرّب ملاحظة وسؤالًا لمراجعتهما في وثائق التدريب المعتمدة في المنشأة."
        ],
        question: "هل يمكن مطابقة المحاكاة مع معدات مصنعنا؟",
        answer: "نبدأ بمخطط محطة واحدة وصورة مرجعية وموقف التسليم الذي يريد المدرّب تقييمه. يراجع مشغّل متمرّس النموذج الأولي قبل الانتقال إلى تصميم خط الإنتاج كاملًا."
      }
    }
  },
  games: {
    slug: "serious-games",
    service: "games",
    image: "/projects/dental-skills-vr/review.webp",
    project: "dental-skills-vr",
    copy: {
      en: {
        label: "Serious games",
        title: "Educational games for scenario-based training",
        summary: "Build a serious game around a decision learners find difficult. See how a virtual patient case can support role-play, feedback and a second attempt.",
        scene: "What would you say to the patient next?",
        example: "A virtual patient describes a concern. Before reaching for an instrument, a learner has to decide what to ask. The first choice is useful to a tutor even if the learner changes their mind. Dental Skills VR gives instructors a case they can pause and discuss.",
        exercise: "Turn a case into a decision game",
        steps: [
          "Play the opening of one patient visit. Stop after the complaint and ask everyone to write down their next question privately.",
          "Pair up. One learner plays the patient while the other asks their question. Compare what each question reveals about the situation.",
          "Replay the encounter. Award credit for identifying the missing information and explaining the revised choice. Keep the first answer for the debrief."
        ],
        question: "Where does gamification help?",
        answer: "A score can give structure to a repeat attempt when the criteria are clear. For communication practice, a tutor can award a point for a relevant follow-up and another for noticing a patient cue. A countdown would reward speed instead."
      },
      ar: {
        label: "الألعاب التعليمية",
        title: "ألعاب تعليمية للتدريب على اتخاذ القرار",
        summary: "صمّم لعبة تدريبية حول قرار يصعب على المتعلّم اتخاذه. تعرّف إلى توظيف المحاكاة ولعب الأدوار والتغذية الراجعة في حالة مريض افتراضي.",
        scene: "ما السؤال الذي ستطرحه على المريض الآن؟",
        example: "يصف المريض الافتراضي شكواه. قبل أن يمدّ الطالب يده إلى الأداة عليه اختيار السؤال التالي. تكشف إجابته الأولى طريقة تفكيره حتى لو غيّر رأيه لاحقًا. تتيح زيارة عيادة الأسنان الافتراضية للمدرّس عرض هذا الموقف ومناقشته مع الطلبة.",
        exercise: "حوّل الحالة إلى لعبة لاتخاذ القرار",
        steps: [
          "اعرض بداية زيارة أحد المرضى. أوقف التسجيل بعد سماع الشكوى واطلب من كل طالب كتابة سؤاله التالي بمفرده.",
          "يؤدي أحد الطالبين دور المريض ويطرح الآخر سؤاله. قارنا المعلومات التي كشفها كل سؤال عن الحالة.",
          "أعيدا الموقف. امنح نقاطًا لتحديد المعلومة الناقصة وشرح سبب تعديل القرار، واحتفظ بالإجابة الأولى للمناقشة."
        ],
        question: "متى يفيد التلعيب في التعليم؟",
        answer: "يساعد نظام النقاط في توجيه المحاولة التالية عندما تكون معايير التقييم واضحة. في تمرين التواصل يمكن منح نقطة لسؤال متابعة مناسب وأخرى لملاحظة إشارة من المريض. أما المؤقّت فيكافئ سرعة الإجابة وقد يصرف الانتباه عن الاستماع."
      }
    }
  },
  custom: {
    slug: "custom-xr-development",
    service: "other",
    image: "/projects/tablet/coat.jpg",
    project: "tablet-manufacturing-vr",
    copy: {
      en: {
        label: "Custom XR development",
        title: "Custom VR and AR development in Jordan",
        summary: "Work with XRStep in Amman to turn a training task into an interactive 3D prototype. Define the equipment, learner actions and criteria for testing the simulation.",
        scene: "Which format suits your training problem?",
        example: "A factory wants trainees to see inside a moving tablet press. A virtual reality simulation lets them change viewpoint and follow the tooling. If they need to recognise the controls on a real press, a phone-based AR overlay may fit better. For a team practising handover decisions, a branching game can work on a shared screen.",
        exercise: "What to include in a simulation development brief",
        steps: [
          "Describe one task, the learner's starting point and a mistake an instructor regularly sees. Include a reference image or diagram you have permission to share.",
          "List the devices, space, class size and languages available. Indicate whether the learner needs hand interaction, a controller or a touchscreen.",
          "Define one observable result for the pilot. For example, ask the learner to point out the die and explain what changes during compression without a prompt."
        ],
        question: "What determines the cost of a custom VR simulation?",
        answer: "The number of interactive components, the detail of the 3D models, narration languages and the range of devices all affect scope. A short prototype of the most demanding interaction helps the team estimate the rest of the work."
      },
      ar: {
        label: "تطوير حلول الواقع الممتد",
        title: "تطوير تطبيقات الواقع الافتراضي والمعزز في الأردن",
        summary: "حوّل مهمة تدريبية إلى نموذج تفاعلي ثلاثي الأبعاد مع فريق XRStep في عمّان. حدّد الأجهزة وحركات المتدرّب ومعايير اختبار محاكاة الواقع الممتد (XR).",
        scene: "أي تقنية تناسب المهارة التي تريد تدريبها؟",
        example: "يريد مصنع أن يرى المتدرّب حركة الأجزاء داخل مكبس الأقراص. تتيح محاكاة الواقع الافتراضي تغيير زاوية النظر ومتابعة الحركة. إذا كان الهدف معرفة مواضع أزرار الآلة الحقيقية فقد يناسبه تطبيق واقع معزز على الهاتف. وللتدرّب على قرارات تسليم الدفعة يمكن استخدام لعبة تتغيّر أحداثها حسب اختيارات الفريق على شاشة مشتركة.",
        exercise: "ما المعلومات التي نحتاجها لتطوير المحاكاة؟",
        steps: [
          "صِف مهمة واحدة وخبرة المتدرّب وخطأً يلاحظه المدرّس باستمرار. أرفق صورة أو رسمًا لديك إذن بمشاركته.",
          "حدّد الأجهزة المتاحة ومساحة التدريب وعدد المتعلّمين واللغات المطلوبة. هل يحتاج المستخدم إلى التفاعل بيديه أم بوحدة تحكم أم بشاشة لمس؟",
          "اختر نتيجة يمكن ملاحظتها في التجربة الأولى. مثال ذلك أن يحدّد المتدرّب موقع القالب ويشرح ما يحدث أثناء الكبس دون تلميح."
        ],
        question: "ما الذي يحدّد تكلفة تطوير محاكاة بالواقع الافتراضي؟",
        answer: "يتأثر نطاق المشروع بعدد الأجزاء التفاعلية ودقة النماذج ثلاثية الأبعاد ولغات التعليق الصوتي والأجهزة المستهدفة. يساعد اختبار أصعب تفاعل في نموذج صغير على تقدير الجهد المطلوب لبقية المشروع."
      }
    }
  }
} as const satisfies Record<string, Solution>;

export const solutionList = Object.values(solutions);
