import type { Locale } from "@/i18n/routing";

/**
 * Portfolio projects. To add a project:
 *  1. Put an image in /public/projects, ideally 1200×800 (.webp or .jpg)
 *  2. Add an entry below. Text is bilingual inline so each project lives in one place.
 *
 * The flagship project (HPLC Virtual Laboratory) also has its own section: components/sections/Flagship.tsx.
 */
export type ProjectCategory = "vr" | "simulation" | "ar" | "game" | "platform";

type Localized = Record<Locale, string>;

export type ProjectLinkKind = "video" | "live" | "store" | "flagship";

export type Project = {
  slug: string;
  category: ProjectCategory;
  /** Omit for a branded gradient cover. */
  image?: string;
  /** "contain" for letterboxed art (e.g. YouTube thumbnails): shown whole over a blurred backdrop. */
  imageFit?: "cover" | "contain";
  title: Localized;
  description: Localized;
  tags: Record<Locale, string[]>;
  link?: { kind: ProjectLinkKind; href: string };
  /** Shown first, as a wide highlighted card. */
  flagship?: boolean;
};

export const projects: Project[] = [
  {
    slug: "hplc-virtual-lab",
    category: "simulation",
    flagship: true,
    image: "/projects/hplc/cover.jpg",
    title: { en: "HPLC Virtual Laboratory", ar: "مختبر HPLC الافتراضي" },
    description: {
      en: "An immersive VR lab where pharmacy students prepare samples, operate a realistic HPLC with their own hands and watch molecules separate inside the column, with Arabic and English voice guidance.",
      ar: "مختبر واقع افتراضي غامر يحضّر فيه طلبة الصيدلة العيّنات، ويشغّلون جهاز HPLC واقعيًا بأيديهم، ويشاهدون انفصال الجزيئات داخل العمود، مع إرشاد صوتي بالعربية والإنجليزية.",
    },
    tags: {
      en: ["VR", "Pharmacy", "Hand tracking", "Meta Quest 3"],
      ar: ["واقع افتراضي", "صيدلة", "تتبّع اليدين", "Meta Quest 3"],
    },
    link: { kind: "flagship", href: "#hplc" },
  },
  {
    slug: "hajj-vr",
    category: "vr",
    image: "/projects/hajj.jpg",
    title: { en: "Hajj VR Experience", ar: "تجربة الحج بالواقع الافتراضي" },
    description: {
      en: "An immersive walkthrough of the Hajj pilgrimage, including the Masjid al-Haram and the Kaaba, for the web and as standalone apps.",
      ar: "جولة غامرة في مناسك الحج، تشمل المسجد الحرام والكعبة المشرّفة، على الويب وكتطبيقات مستقلة.",
    },
    tags: { en: ["VR", "Islamic heritage", "Web & apps"], ar: ["واقع افتراضي", "تراث إسلامي", "ويب وتطبيقات"] },
    link: { kind: "video", href: "/projects/hajj.mp4" },
  },
  {
    slug: "hijra-vr",
    category: "vr",
    image: "/projects/hijra.jpg",
    title: { en: "Hijra VR Experience", ar: "تجربة الهجرة النبوية بالواقع الافتراضي" },
    description: {
      en: "A story-driven VR journey that follows the Hijra of Prophet Muhammad (PBUH) from Makkah to Madinah through interactive historical environments.",
      ar: "رحلة قصصية بالواقع الافتراضي تتتبّع هجرة النبي ﷺ من مكة إلى المدينة عبر بيئات تاريخية تفاعلية.",
    },
    tags: { en: ["VR", "History", "Storytelling"], ar: ["واقع افتراضي", "تاريخ", "سرد قصصي"] },
    link: { kind: "video", href: "/projects/hijra.mp4" },
  },
  {
    slug: "webxr-science-labs",
    category: "simulation",
    image: "/projects/chemistry.jpg",
    imageFit: "contain",
    title: { en: "WebXR Science Simulations", ar: "محاكاة العلوم عبر WebXR" },
    description: {
      en: "Physics, chemistry and biology VR simulations that run straight in the Meta Quest browser, with no installation.",
      ar: "محاكاة واقع افتراضي في الفيزياء والكيمياء والأحياء تعمل مباشرة في متصفّح Meta Quest، دون أي تثبيت.",
    },
    tags: { en: ["VR", "Science", "WebXR"], ar: ["واقع افتراضي", "علوم", "WebXR"] },
    link: { kind: "video", href: "https://youtu.be/sJeJFmW6sQ0" },
  },
  {
    slug: "digestive-system",
    category: "simulation",
    title: { en: "Digestive System Simulation", ar: "محاكاة الجهاز الهضمي" },
    description: {
      en: "An interactive biology simulation that follows food through the digestive system, running in the browser.",
      ar: "محاكاة أحياء تفاعلية تتتبّع رحلة الطعام عبر الجهاز الهضمي، وتعمل مباشرة في المتصفّح.",
    },
    tags: { en: ["Simulation", "Biology", "Web"], ar: ["محاكاة", "أحياء", "ويب"] },
    link: {
      kind: "live",
      href: "https://ula-material-media-dev.s3.amazonaws.com/Food%20Digestion%20Simulation/index.html",
    },
  },
  {
    slug: "meta-mall",
    category: "vr",
    image: "/projects/meta-mall.jpg",
    imageFit: "contain",
    title: { en: "Meta Mall", ar: "ميتا مول" },
    description: {
      en: "A standalone multiplayer VR mall with real estate and home décor showrooms that visitors explore together.",
      ar: "مول افتراضي متعدّد المستخدمين بمعارض للعقارات والديكور المنزلي يتجوّل فيها الزوّار معًا.",
    },
    tags: { en: ["VR", "Multiplayer", "Meta Quest"], ar: ["واقع افتراضي", "متعدّد المستخدمين", "Meta Quest"] },
    link: { kind: "video", href: "https://youtu.be/d43BAZKLBVw" },
  },
  {
    slug: "web-ar-atom",
    category: "ar",
    image: "/projects/atom.jpg",
    imageFit: "contain",
    title: { en: "Web AR Atom Visualizer", ar: "مستكشف الذرّة بالواقع المعزّز" },
    description: {
      en: "Students place interactive 3D atom models in their room from a mobile browser and explore protons, neutrons and electrons.",
      ar: "يضع الطلبة نماذج ذرّات تفاعلية ثلاثية الأبعاد في غرفتهم من متصفّح الهاتف، ويستكشفون البروتونات والنيوترونات والإلكترونات.",
    },
    tags: { en: ["AR", "Chemistry", "WebAR"], ar: ["واقع معزّز", "كيمياء", "WebAR"] },
    link: { kind: "video", href: "https://www.youtube.com/shorts/vuz7TPo7Q8g" },
  },
  {
    slug: "interactive-ar-book",
    category: "ar",
    image: "/projects/ar-book.jpg",
    imageFit: "contain",
    title: { en: "Interactive AR Book Platform", ar: "منصّة الكتاب التفاعلي بالواقع المعزّز" },
    description: {
      en: "Upload a PDF book and link AR experiences to its pages, so images come alive in a 3D viewer or in AR.",
      ar: "ارفع كتابًا بصيغة PDF واربط صفحاته بتجارب واقع معزّز، لتتحوّل صوره إلى مجسّمات ثلاثية الأبعاد أو تجارب واقع معزّز.",
    },
    tags: { en: ["AR", "Textbooks", "Web"], ar: ["واقع معزّز", "كتب مدرسية", "ويب"] },
    link: { kind: "live", href: "https://mo-salah9.github.io/Interactive-book/" },
  },
  {
    slug: "sejal",
    category: "game",
    image: "/projects/sejal.jpg",
    imageFit: "contain",
    title: { en: "Sejal Trivia", ar: "سجال" },
    description: {
      en: "A cross-platform Arabic trivia game for iOS, Android and the web, with sign-in and in-app purchases.",
      ar: "لعبة أسئلة ومعلومات عامة بالعربية على iOS، Android، والويب، مع تسجيل دخول ومشتريات داخل التطبيق.",
    },
    tags: { en: ["Game", "Trivia", "iOS · Android · Web"], ar: ["لعبة", "معلومات عامة", "iOS · Android · ويب"] },
    link: { kind: "live", href: "https://playsejal.com" },
  },
  {
    slug: "delivery-hero",
    category: "game",
    image: "/projects/delivery-hero.png",
    title: { en: "Delivery Hero", ar: "Delivery Hero" },
    description: {
      en: "A 3D driving and delivery game built in Unity and published on Google Play and itch.io.",
      ar: "لعبة قيادة وتوصيل ثلاثية الأبعاد مطوّرة بمحرّك Unity، ومنشورة على متجر Google Play وموقع itch.io.",
    },
    tags: { en: ["Game", "Unity", "Android · Web"], ar: ["لعبة", "Unity", "Android · ويب"] },
    link: { kind: "store", href: "https://play.google.com/store/apps/details?id=com.MohammadSalah.DeliveryHero" },
  },
  {
    slug: "modular-games-platform",
    category: "platform",
    title: { en: "Interactive Learning Content Platform", ar: "منصّة المحتوى التعليمي التفاعلي" },
    description: {
      en: "A web platform that hosts Unity WebGL games, SCORM lessons and VR simulations, with one-step upload, custom branding and Meta Quest launch.",
      ar: "منصّة ويب لاستضافة ألعاب Unity WebGL ودروس SCORM ومحاكاة الواقع الافتراضي، مع رفع بخطوة واحدة وهوية قابلة للتخصيص وتشغيل على Meta Quest.",
    },
    tags: { en: ["Platform", "SCORM", "Next.js"], ar: ["منصّة", "SCORM", "Next.js"] },
  },
];
