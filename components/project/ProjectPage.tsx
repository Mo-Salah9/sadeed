import { ArrowLeft, CheckCircle2, Lightbulb, Play, Sparkles, Target } from "lucide-react";
import { MediaGroup } from "./MediaGroup";
import { PatientPreview } from "./PatientPreview";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { projects, themeStyles, type Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { ChapterPlayer } from "./ChapterPlayer";
import { featureIcons } from "./featureIcons";
import { ProjectCard } from "./ProjectCard";

function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`inline-flex items-center gap-2.5 text-sm font-semibold text-primary ${className}`}>
      <span aria-hidden="true" className="h-1 w-8 rounded-full bg-gradient-logo" />
      {children}
    </p>
  );
}

/** Full page for one project: story, video, features, steps, value and audience. */
export function ProjectPage({ project, locale }: { project: Project; locale: Locale }) {
  const t = useTranslations("project");
  const theme = themeStyles[project.theme];
  const lessonTitle = project.patientPreview
    ? (locale === "ar" ? "الجولة الكاملة في العيادة" : "Full clinic walkthrough")
    : t("lessonTitle");
  const others = projects.filter((p) => p.slug !== project.slug);
  const L = (v: Record<Locale, string>) => v[locale];

  return (
    <article>
      {/* Hero */}
      <header className="relative isolate overflow-hidden bg-bg pt-28 pb-16 sm:pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <Image src={project.cover} alt="" fill priority sizes="256px" className="object-cover opacity-20 blur-md" />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-bg/85 to-bg" />
          <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_60%_at_50%_10%,black,transparent)]" />
          <div className={`absolute -top-40 start-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full glow ${theme.glow}`} />
        </div>

        <Container>
          <Link
            href={{ pathname: "/", hash: "portfolio" }}
            className="inline-flex items-center gap-2 text-sm font-medium text-text-secondary transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            {t("allProjects")}
          </Link>

          <div className="mx-auto mt-10 max-w-4xl text-center">
            <div className="flex flex-wrap justify-center gap-2">
              {project.flagship ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-button px-3.5 py-1.5 text-sm font-bold text-white shadow-glow-purple">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {t("flagship")}
                </span>
              ) : null}
              <span className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold ${theme.chip}`}>{L(project.kind)}</span>
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
              <span className={theme.text}>{L(project.title)}</span>
            </h1>
            <p className="mt-6 text-xl font-bold text-balance text-white sm:text-2xl">{L(project.hook)}</p>
            <p className="mx-auto mt-4 max-w-3xl text-base text-pretty text-text-secondary sm:text-lg">{L(project.tagline)}</p>
            <ul className="mt-7 flex flex-wrap justify-center gap-2.5">
              {project.platforms[locale].map((p) => (
                <li key={p} className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-text-secondary">
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#video"
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-[var(--radius-button)] bg-gradient-button px-7 text-base font-semibold text-white shadow-glow-blue transition-all duration-200 hover:-translate-y-0.5 hover:brightness-115 sm:w-auto"
              >
                <Play className="h-5 w-5" aria-hidden="true" />
                {t("watchVideo")}
              </a>
              <ButtonLink
                href={{ pathname: "/", query: { service: "demo" }, hash: "contact" }}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {t("requestDemo")}
              </ButtonLink>
            </div>
          </div>

          <MediaGroup>
            {(!project.lesson || project.highlights) && (
              <div id="video" className="mx-auto mt-14 max-w-5xl scroll-mt-28">
                <div className={`relative rounded-[calc(var(--radius-card)+4px)] p-[2px] ${theme.shadow}`}>
                  <div aria-hidden="true" className={`absolute inset-0 rounded-[calc(var(--radius-card)+4px)] bg-gradient-to-r ${theme.frame}`} />
                  <video
                    src={project.video}
                    poster={project.highlights?.poster ?? project.cover}
                    controls
                    playsInline
                    preload={project.highlights ? "metadata" : "none"}
                    aria-label={project.highlights ? L(project.highlights.title) : `${L(project.title)}: ${t("videoCaption")}`}
                    className="relative aspect-video w-full rounded-[calc(var(--radius-card)+2px)] bg-black object-contain"
                  >
                    {project.highlights && (
                      <track
                        kind={locale === "ar" ? "subtitles" : "captions"}
                        src={L(project.highlights.subtitles)}
                        srcLang={locale}
                        label={t("subtitlesLanguage")}
                        default={locale === "ar"}
                      />
                    )}
                  </video>
                </div>
                <p className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-text-muted">
                  <span className="flex items-center gap-2">
                    <Play className={`h-4 w-4 ${theme.soft}`} aria-hidden="true" />
                    {project.highlights ? L(project.highlights.title) : t("videoCaption")}
                  </span>
                  {project.lesson && (
                    <a href="#walkthrough" className={`font-bold hover:underline ${theme.soft}`}>
                      {locale === "ar" ? "شاهد الجولة الكاملة ↓" : "Watch the full walkthrough ↓"}
                    </a>
                  )}
                </p>
              </div>
            )}
            {project.lesson && (
              <div id={project.highlights ? "walkthrough" : "video"} className="mt-16 scroll-mt-24">
                <div className="mx-auto mb-8 max-w-3xl text-center">
                  <Eyebrow className="justify-center">{project.patientPreview ? (locale === "ar" ? "أربع زيارات" : "Four patient visits") : t("lessonEyebrow")}</Eyebrow>
                  <h2 className="mt-3 text-2xl font-bold text-white sm:text-4xl">{lessonTitle}</h2>
                </div>
                <ChapterPlayer
                  src={project.lesson.video}
                  poster={project.lesson.poster}
                  title={`${L(project.title)}: ${lessonTitle}`}
                  chapters={project.lesson.chapters.map((c) => ({ start: c.start, title: L(c.title) }))}
                  subtitles={{ src: project.lesson.subtitles[locale], lang: locale, label: t("subtitlesLanguage") }}
                  subtitlesOn={locale === "ar"}
                  labels={{
                    chapters: t("player.chapters"),
                    chapter: t("player.chapter"),
                    speed: t("player.speed"),
                    repeat: t("player.repeat"),
                    subtitles: t("player.subtitles"),
                    previous: t("player.previous"),
                    next: t("player.next"),
                    note: project.lesson.note ? L(project.lesson.note) : t("player.note"),
                  }}
                />
                {project.lesson.guide && (
                  <p className="mt-6 text-center">
                    <a href={project.lesson.guide.href} className="font-bold text-white underline decoration-primary underline-offset-4">
                      {L(project.lesson.guide.label)}
                    </a>
                  </p>
                )}
              </div>
            )}
            {project.patientPreview && <PatientPreview locale={locale} />}
          </MediaGroup>
        </Container>
      </header>

      {/* Challenge and solution */}
      <section className="relative isolate overflow-hidden bg-bg py-20 sm:py-24">
        <Container className="grid gap-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] p-8 sm:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                <Target className="h-6 w-6" aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">{t("challenge")}</h2>
              <p className="mt-4 text-lg leading-relaxed text-text-secondary">{L(project.challenge)}</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="relative h-full rounded-[var(--radius-card)] p-[2px]">
              <div aria-hidden="true" className={`absolute inset-0 rounded-[var(--radius-card)] bg-gradient-to-br ${theme.frame}`} />
              <div className="relative flex h-full flex-col rounded-[calc(var(--radius-card)-2px)] bg-bg-raised p-8 sm:p-10">
                <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white ${theme.dot}`}>
                  <Lightbulb className="h-6 w-6" aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">{t("solution")}</h2>
                <p className="mt-4 text-lg leading-relaxed text-text-secondary">{L(project.solution)}</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Features */}
      <section className="relative isolate overflow-hidden bg-gradient-dark py-20 sm:py-28">
        <div aria-hidden="true" className="bg-grid absolute inset-0 -z-10 opacity-60" />
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">{t("featuresEyebrow")}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-5xl">{t("featuresTitle")}</h2>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {project.features.map((f, i) => {
              const Icon = featureIcons[f.icon];
              return (
                <Reveal as="li" key={f.icon + i} delay={i * 0.08} className="h-full">
                  <div className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/25">
                    <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.frame}`} />
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${theme.dot}`}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-white">{L(f.title)}</h3>
                    <p className="mt-2 text-sm text-text-secondary">{L(f.body)}</p>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Steps + gallery */}
      <section className="bg-bg py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <Reveal>
            <Eyebrow>{L(project.steps.title)}</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{L(project.steps.heading)}</h2>
            <ol className="relative mt-10 space-y-6 border-s border-white/10 ps-8">
              {project.steps.items.map((s, i) => (
                <li key={i} className="relative">
                  <span className="absolute -start-[2.85rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-button font-heading text-sm font-bold text-white shadow-glow-blue">
                    {i + 1}
                  </span>
                  <p className="text-lg font-bold text-white">{L(s.title)}</p>
                  <p className="mt-1 text-text-secondary">{L(s.body)}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <div>
            <Eyebrow>{t("galleryEyebrow")}</Eyebrow>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.gallery.map((g, i) => (
                <Reveal as="li" key={g.src} delay={i * 0.08}>
                  <figure className="group overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03]">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={g.src}
                        alt={L(g.caption)}
                        fill
                        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-sm text-text-muted">{L(g.caption)}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Value */}
      <section className="relative isolate overflow-hidden bg-surface-light py-20 sm:py-28">
        <div aria-hidden="true" className="absolute -top-32 start-1/4 -z-10 h-96 w-96 rounded-full glow text-secondary/10" />
        <div aria-hidden="true" className="absolute bottom-0 end-[5%] -z-10 h-80 w-80 rounded-full glow text-primary/10" />
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2.5 text-sm font-semibold text-blue-ink">
              <span aria-hidden="true" className="h-1 w-8 rounded-full bg-gradient-logo" />
              {t("valueEyebrow")}
            </p>
            <h2 className="mt-4 text-3xl font-bold text-ink sm:text-5xl">{t("valueTitle")}</h2>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {project.value.map((v, i) => (
              <Reveal as="li" key={i} delay={i * 0.08} className="h-full">
                <div className="flex h-full gap-5 rounded-[var(--radius-card)] border border-line bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8">
                  <span className="font-heading text-4xl font-extrabold text-transparent bg-gradient-logo bg-clip-text" dir="ltr">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-ink">{L(v.title)}</h3>
                    <p className="mt-2 text-ink-muted">{L(v.body)}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>

          <div className="mx-auto mt-14 max-w-4xl text-center">
            <h3 className="text-lg font-bold text-ink">{t("audienceTitle")}</h3>
            <ul className="mt-5 flex flex-wrap justify-center gap-3">
              {project.audience[locale].map((a) => (
                <li key={a} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink-secondary shadow-soft">
                  <CheckCircle2 className="h-4 w-4 text-teal-ink" aria-hidden="true" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Motto + call to action */}
      <section className="bg-bg py-20 sm:py-24">
        <Container>
          <Reveal className="relative overflow-hidden rounded-[calc(var(--radius-card)+8px)] border border-white/10 bg-gradient-dark px-6 py-16 text-center sm:px-12">
            <div aria-hidden="true" className={`pointer-events-none absolute -bottom-24 start-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full glow ${theme.glow}`} />
            <Sparkles className={`relative mx-auto h-8 w-8 ${theme.soft}`} aria-hidden="true" />
            <p className="relative mx-auto mt-5 max-w-3xl font-heading text-3xl font-extrabold text-balance text-white sm:text-5xl">
              {L(project.motto)}
            </p>
            <p className="relative mx-auto mt-5 max-w-2xl text-lg text-text-secondary">{t("ctaText")}</p>
            <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink href={{ pathname: "/", query: { service: "demo" }, hash: "contact" }} size="lg" className="w-full sm:w-auto">
                {t("requestDemo")}
              </ButtonLink>
              <a
                href="#video"
                className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-[var(--radius-button)] border border-primary/70 bg-bg/40 px-7 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/10 sm:w-auto"
              >
                <Play className="h-5 w-5" aria-hidden="true" />
                {t("watchAgain")}
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* More projects */}
      <section className="border-t border-white/5 bg-bg pb-24 pt-4">
        <Container>
          <Eyebrow>{t("moreEyebrow")}</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">{t("moreTitle")}</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} locale={locale} labels={{ view: t("viewProject"), flagship: t("flagship") }} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </article>
  );
}
