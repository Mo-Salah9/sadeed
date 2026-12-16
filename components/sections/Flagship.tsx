import { Eye, FlaskConical, Hand, Languages, Play, Sparkles, type LucideIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Flagship project: HPLC Virtual Laboratory. The headline section of the site, placed right after the hero.
 * Text lives under `flagship` in messages/*.json; media in /public/projects/hplc.
 */
const media = {
  video: "/projects/hplc/video.mp4",
  poster: "/projects/hplc/cover.jpg",
  gallery: [
    { key: "lab", src: "/projects/hplc/lab.jpg" },
    { key: "column", src: "/projects/hplc/column.jpg" },
    { key: "pump", src: "/projects/hplc/pump.jpg" },
    { key: "results", src: "/projects/hplc/results.jpg" },
  ],
} as const;

const features: { key: "hands" | "prepare" | "visualize" | "voice"; Icon: LucideIcon; tone: string }[] = [
  { key: "hands", Icon: Hand, tone: "from-cyan to-primary" },
  { key: "prepare", Icon: FlaskConical, tone: "from-teal to-cyan" },
  { key: "visualize", Icon: Eye, tone: "from-primary to-secondary" },
  { key: "voice", Icon: Languages, tone: "from-secondary to-pink" },
];

const chips = ["quest", "hands", "voice", "workflow"] as const;
const steps = ["power", "flow", "column", "sample", "inject", "results"] as const;

export function Flagship() {
  const t = useTranslations("flagship");

  return (
    <section id="hplc" aria-labelledby="hplc-title" className="relative isolate overflow-hidden bg-bg py-24 sm:py-32">
      {/* Background light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_20%,black,transparent)]" />
        <div className="animate-drift absolute -top-40 start-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-teal/20 blur-[140px]" />
        <div className="animate-drift-slow absolute top-[40%] -start-40 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[130px]" />
        <div className="animate-drift absolute bottom-0 -end-32 h-[26rem] w-[26rem] rounded-full bg-secondary/20 blur-[130px]" />
      </div>

      <Container>
        {/* Heading */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-4 py-1.5 text-sm font-semibold text-teal-soft">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {t("eyebrow")}
            <span className="rounded-full bg-gradient-button px-2 py-0.5 text-xs font-bold text-white">{t("badge")}</span>
          </p>
          <h2
            id="hplc-title"
            className="mt-6 text-4xl font-extrabold tracking-tight text-balance text-white sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient-immersive">{t("title")}</span>
          </h2>
          <p className="mt-6 text-xl font-semibold text-balance text-white sm:text-2xl">{t("question")}</p>
          <p className="mx-auto mt-4 max-w-3xl text-base text-pretty text-text-secondary sm:text-lg">{t("problem")}</p>

          <ul className="mt-8 flex flex-wrap justify-center gap-2.5">
            {chips.map((c) => (
              <li
                key={c}
                className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-text-secondary backdrop-blur"
              >
                {t(`chips.${c}`)}
              </li>
            ))}
          </ul>
        </div>

        {/* Film */}
        <Reveal className="mx-auto mt-14 max-w-5xl">
          <div id="hplc-video" className="relative scroll-mt-28 rounded-[calc(var(--radius-card)+4px)] p-[2px] shadow-[0_40px_120px_-30px_rgb(20_184_166/0.55)]">
            <div aria-hidden="true" className="bg-gradient-logo absolute inset-0 rounded-[calc(var(--radius-card)+4px)]" />
            <video
              src={media.video}
              poster={media.poster}
              controls
              playsInline
              preload="metadata"
              aria-label={t("videoLabel")}
              className="relative aspect-video w-full rounded-[calc(var(--radius-card)+2px)] bg-black object-contain"
            />
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-text-muted">
            <Play className="h-4 w-4 text-teal-soft" aria-hidden="true" />
            {t("videoCaption")}
          </p>
        </Reveal>

        {/* Features */}
        <ul className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ key, Icon, tone }, i) => (
            <Reveal as="li" key={key} delay={i * 0.08} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/25">
                <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tone}`} />
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${tone}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{t(`features.${key}.title`)}</h3>
                <p className="mt-2 text-sm text-text-secondary">{t(`features.${key}.description`)}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* Workflow + gallery */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <Reveal>
            <p className="inline-flex items-center gap-2.5 text-sm font-semibold text-primary">
              <span aria-hidden="true" className="h-1 w-8 rounded-full bg-gradient-logo" />
              {t("workflowEyebrow")}
            </p>
            <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">{t("workflowTitle")}</h3>
            <ol className="relative mt-8 space-y-5 border-s border-white/10 ps-8">
              {steps.map((s, i) => (
                <li key={s} className="relative">
                  <span className="absolute -start-[2.85rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-button font-heading text-sm font-bold text-white shadow-glow-blue">
                    {i + 1}
                  </span>
                  <p className="font-bold text-white">{t(`steps.${s}.title`)}</p>
                  <p className="mt-1 text-sm text-text-secondary">{t(`steps.${s}.description`)}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2">
            {media.gallery.map((g, i) => (
              <Reveal as="li" key={g.key} delay={i * 0.08}>
                <figure className="group overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03]">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={g.src}
                      alt={t(`gallery.${g.key}`)}
                      fill
                      sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="px-4 py-3 text-sm text-text-muted">{t(`gallery.${g.key}`)}</figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Closing line + calls to action */}
        <Reveal className="relative mt-20 overflow-hidden rounded-[calc(var(--radius-card)+8px)] border border-white/10 bg-gradient-dark px-6 py-14 text-center sm:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 start-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-teal/25 blur-[100px]" />
          <Sparkles className="relative mx-auto h-8 w-8 text-teal-soft" aria-hidden="true" />
          <p className="relative mx-auto mt-5 max-w-3xl font-heading text-2xl font-extrabold text-balance text-white sm:text-4xl">
            {t("motto")}
          </p>
          <p className="relative mx-auto mt-4 max-w-2xl text-text-secondary">{t("audience")}</p>
          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={{ pathname: "/", query: { service: "demo" }, hash: "contact" }} size="lg" className="w-full sm:w-auto">
              {t("ctaDemo")}
            </ButtonLink>
            <a
              href="#hplc-video"
              className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-[var(--radius-button)] border border-primary/70 bg-bg/40 px-7 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/10 sm:w-auto"
            >
              <Play className="h-5 w-5" aria-hidden="true" />
              {t("ctaWatch")}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
