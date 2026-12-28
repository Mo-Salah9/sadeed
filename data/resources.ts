import type { Solution } from "./solutions";

/** Practical resources share the guide layout, but are not service offers. */
export const resources = [
  {
    slug: "medical-simulation", service: "vr", project: "dental-skills-vr",
    image: "/projects/dental-skills-vr/stop.webp", related: "healthcare-simulation-qatar",
    copy: {
      en: {
        label: "Medical simulation",
        title: "VR medical simulation for dental skills training",
        summary: "Run a virtual patient session with a dental class. Use the observation sheet to discuss communication, instrument handling and a missed patient cue.",
        scene: "What happened when Adam raised his hand?",
        example: "In Dental Skills VR the learner is looking into a dental mirror when the patient signals for a pause. Play the scene without telling the observer when the signal will come. Ask the observer to describe the learner’s first action after the signal, then compare that account with what the learner remembers.",
        exercise: "An observation sheet for the instructor",
        steps: [
          "Before the examination, record the words the learner used to agree a pause signal with the patient.",
          "During the examination, note when the hand went up, where the learner was looking and what they did with the mirror.",
          "After the pause, write down how the learner checked readiness to continue. Repeat once and compare the two attempts."
        ],
        question: "How do you assess the second attempt?",
        answer: "Mark each observation as independent, prompted or not observed. Ask the learner to explain one change in their behaviour using an example from the replay. Keep communication separate from manual technique. Use a supervised practical session to assess touch and pressure."
      },
      ar: {
        label: "المحاكاة الطبية",
        title: "المحاكاة الطبية بالواقع الافتراضي لتدريب طلبة طب الأسنان",
        summary: "نظّم جلسة فحص لمريض افتراضي واستخدم بطاقة الملاحظة لمناقشة التواصل مع المريض والتعامل مع مرآة الأسنان والانتباه لإشارة التوقف.",
        scene: "ماذا حدث عندما رفع آدم يده؟",
        example: "أثناء تركيز الطالب على الصورة في مرآة الأسنان، يرفع المريض يده طالبًا استراحة. اعرض مشهد العيادة دون إخبار زميله المراقب بوقت الإشارة. اطلب منه وصف أول تصرّف للطالب بعد رفع اليد، ثم قارن وصفه بما يتذكّره الطالب.",
        exercise: "بطاقة ملاحظة للمدرّس",
        steps: [
          "قبل الفحص، دوّن العبارة التي استخدمها الطالب للاتفاق مع المريض على إشارة التوقف.",
          "أثناء الفحص، سجّل متى رفع المريض يده، وإلى أين كان الطالب ينظر، وماذا فعل بالمرآة.",
          "بعد الاستراحة، دوّن كيف تأكد الطالب من استعداد المريض للمتابعة. أعد التجربة مرة وقارن المحاولتين."
        ],
        question: "كيف تقيّم المحاولة الثانية؟",
        answer: "صنّف كل سلوك ضمن ثلاث حالات. نفّذه الطالب بمفرده، أو بعد تلميح، أو لم تلاحظه. اطلب منه وصف تغيير واحد في تصرّفه مستشهدًا بموقف من المشهد. قيّم التواصل بشكل مستقل عن المهارة اليدوية، وخصّص تدريبًا عمليًا بإشراف المدرّس لتقييم اللمس والضغط."
      }
    }
  },
  {
    slug: "vr-training-cost", service: "other", project: "hplc-virtual-lab",
    image: "/projects/hplc/lab.jpg", related: "virtual-labs",
    copy: {
      en: {
        label: "VR training calculator",
        title: "VR training cost and headset calculator",
        summary: "Plan a virtual reality lab for a class or training centre. Estimate the headsets, session time and cost per learner using your own equipment and content budget.",
        scene: "Can 24 students finish a virtual lab in two hours?",
        example: "Allow 15 minutes for a virtual HPLC exercise and five minutes for handover. Four headsets give six rounds of four students in two hours. If the instructor needs 20 minutes of that time for discussion, just five rounds fit. You need five headsets or another session.",
        exercise: "Build a comparable training budget",
        steps: [
          "Time a complete attempt, including setup and handover. Deduct group briefing and discussion from the time available for rotations.",
          "Add the price of each headset and its accessories. Enter content development, licences, support and instructor time once for the whole period.",
          "Use the same class size and number of classes when comparing a physical and virtual lab. Include consumables and equipment time in the physical lab estimate."
        ],
        question: "What changes the cost of a custom VR simulation?",
        answer: "A guided laboratory tour and an interactive instrument require different work. List the controls a student can operate, the mistakes that change the result, the languages required and how the instructor will review a session. For an HPLC exercise, decide whether learners only read a chromatogram or also prepare samples and run standards."
      },
      ar: {
        label: "حاسبة تكلفة التدريب",
        title: "حاسبة تكلفة التدريب بالواقع الافتراضي وعدد النظارات",
        summary: "خطّط لتجهيز مختبر واقع افتراضي في جامعة أو مركز تدريب. احسب عدد النظارات ومدة الجلسة والتكلفة لكل متدرّب حسب ميزانيتك للأجهزة والمحتوى.",
        scene: "هل تكفي ساعتان لتدريب ٢٤ طالبًا في مختبر افتراضي؟",
        example: "خصّص ١٥ دقيقة لتمرين على جهاز HPLC وخمس دقائق لتبديل النظارة وتهيئتها. بأربع نظارات تتسع الساعتان لست جولات من أربعة طلاب. إذا حجزت ٢٠ دقيقة للنقاش، تتسع الجلسة لخمس جولات فقط. عندها تحتاج إلى خمس نظارات أو جلسة إضافية.",
        exercise: "كيف تقارن ميزانيتي تدريب؟",
        steps: [
          "قِس زمن المحاولة مع تجهيز النظارة وتسليمها للطالب التالي. اطرح وقت الشرح والنقاش الجماعي من المدة المتاحة للجولات.",
          "أدخل سعر النظارة مع ملحقاتها. اجمع تكلفة تطوير المحتوى والتراخيص والدعم ووقت المدرّس للفترة بأكملها مرة واحدة.",
          "ثبّت عدد الطلبة والشعب عند مقارنة المختبر الافتراضي بالمختبر الفعلي. أضف تكلفة المواد المستهلكة ووقت تشغيل الجهاز إلى ميزانية المختبر الفعلي."
        ],
        question: "ما الذي يؤثر في سعر تطوير تجربة واقع افتراضي مخصّصة؟",
        answer: "يختلف الجهد بين جولة تعريفية في المختبر ومحاكاة جهاز تفاعلي. حدّد عناصر التحكّم والأخطاء التي تغيّر النتيجة واللغات المطلوبة وكيفية مراجعة أداء الطالب. في تجربة HPLC مثلًا، هل يقرأ الطالب المخطط فقط أم يحضّر العيّنات ويشغّل المحاليل القياسية أيضًا؟"
      }
    }
  },
  {
    slug: "vr-vs-ar", service: "other", project: "tablet-manufacturing-vr",
    image: "/projects/tablet/die.jpg", related: "augmented-reality-training",
    copy: {
      en: {
        label: "VR vs AR",
        title: "VR vs AR for training and education",
        summary: "Compare virtual reality, augmented reality and interactive 3D on a screen. Choose a training format for an equipment demonstration or a practical class.",
        scene: "Teach the same tablet press three ways",
        example: "Ask a trainee to point out the die on a physical press and a tablet camera can overlay a label in augmented reality. Ask what happens inside the press as the punches move and a virtual reality headset can place them beside an enlarged cutaway. Ask them to put the stages in order and a browser exercise may be enough.",
        exercise: "Choose the first prototype",
        steps: [
          "Use VR if the learner must move, reach or change viewpoint inside a simulated space. Test whether a first-time user can find and operate one control.",
          "Use AR if the task depends on seeing the real object. Test alignment from two angles and check that the label leaves the control visible.",
          "Use interactive 3D on the web if a group needs to rotate a model, compare two states or practise a decision without a headset."
        ],
        question: "How do you compare two proposals?",
        answer: "Give both developers the same task and the same equipment constraints. Ask learners to identify where the powder enters the die and predict what moves next. Record the number of prompts, the time to set up and which explanation learners can repeat afterwards."
      },
      ar: {
        label: "مقارنة الواقع الافتراضي والمعزز",
        title: "ما الفرق بين الواقع الافتراضي والواقع المعزز في التدريب والتعليم؟",
        summary: "قارن بين الواقع الافتراضي VR والواقع المعزز AR والنماذج التفاعلية ثلاثية الأبعاد على الشاشة. اختر التقنية المناسبة لشرح جهاز أو تصميم حصة عملية.",
        scene: "ثلاث طرق لشرح آلة كبس الأقراص",
        example: "لتحديد موقع القالب على آلة حقيقية، يمكن إظهار اسمه فوق صورته عبر كاميرا جهاز لوحي بالواقع المعزز. ولرؤية ما يحدث داخل الآلة أثناء حركة المكابس، يستطيع الطالب بالنظارة الوقوف بجانب مقطع مكبّر بالواقع الافتراضي. أمّا لترتيب المراحل فقد يكفي تمرين تفاعلي في المتصفّح.",
        exercise: "كيف تختار النموذج الأولي؟",
        steps: [
          "اختر الواقع الافتراضي إذا تطلّب التدريب الحركة أو مدّ اليد أو تغيير زاوية الرؤية داخل بيئة محاكاة. اختبر قدرة الطالب على إيجاد مفتاح وتشغيله من المحاولة الأولى.",
          "اختر الواقع المعزز إذا احتاج المتدرّب إلى رؤية الجهاز الحقيقي. اختبر ثبات التسمية من زاويتين وتأكد من أنها لا تحجب المفتاح.",
          "استخدم نموذجًا تفاعليًا ثلاثي الأبعاد على الويب إذا احتاجت المجموعة إلى تدوير مجسّم أو مقارنة حالتين أو اتخاذ قرار دون نظارة."
        ],
        question: "كيف تقارن بين عرضين لتطوير المحاكاة؟",
        answer: "قدّم للفريقين المهمة نفسها وحدّد الأجهزة المتاحة. اطلب من المتدرّبين تحديد مكان دخول المسحوق إلى القالب وتوقّع الجزء الذي سيتحرّك بعد ذلك. سجّل عدد التلميحات ووقت التجهيز وما استطاع المتدرّب شرحه بعد التجربة."
      }
    }
  }
] as const satisfies (Solution & { related: string })[];
