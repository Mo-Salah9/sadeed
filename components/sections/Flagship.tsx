import { ArrowRight, Play, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { featureIcons } from "@/components/project/featureIcons";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { projects, themeStyles } from "@/data/projects";
import type { Locale } from "@/i18n/routing";

/**
 * The flagship project, featured right after the hero. Content comes from data/projects.ts
 * (the project with `flagship: true`); its full page lives at /projects/<slug>.
 */
export function Flagship() {
  const t = useTranslations("project");
  const locale = useLocale() as Locale;
  const project = projects.find((p) => p.flagship);
  if (!project) return null;
  const theme = themeStyles[project.theme];

  return (
    <section id="hplc" aria-labelledby="hplc-title" className="relative isolate overflow-hidden bg-bg py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_20%,black,transparent)]" />
        <div className={`animate-drift absolute -top-40 start-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full blur-[140px] ${theme.glow}`} />
        <div className="animate-drift-slow absolute top-[40%] -start-40 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-[130px]" />
        <div className="animate-drift absolute bottom-0 -end-32 h-[26rem] w-[26rem] rounded-full bg-secondary/20 blur-[130px]" />
      </div>

      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <p className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-semibold ${theme.chip}`}>
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {t("flagship")}
            <span className="rounded-full bg-gradient-button px-2 py-0.5 text-xs font-bold text-white">{t("new")}</span>
          </p>
          <h2 id="hplc-title" className="mt-6 text-4xl font-extrabold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            <span className={theme.text}>{project.title[locale]}</span>
          </h2>
          <p className="mt-6 text-xl font-semibold text-balance text-white sm:text-2xl">{project.hook[locale]}</p>
          <p className="mx-auto mt-4 max-w-3xl text-base text-pretty text-text-secondary sm:text-lg">{project.challenge[locale]}</p>
        </div>

        <Reveal className="mx-auto mt-14 max-w-5xl">
          <div className={`relative rounded-[calc(var(--radius-card)+4px)] p-[2px] ${theme.shadow}`}>
            <div aria-hidden="true" className="bg-gradient-logo absolute inset-0 rounded-[calc(var(--radius-card)+4px)]" />
            <video
              src={project.video}
              poster={project.cover}
              controls
              playsInline
              preload="metadata"
              aria-label={`${project.title[locale]}: ${t("videoCaption")}`}
              className="relative aspect-video w-full rounded-[calc(var(--radius-card)+2px)] bg-black object-contain"
            />
          </div>
          <p className="mt-4 flex items-center justify-center gap-2 text-sm text-text-muted">
            <Play className={`h-4 w-4 ${theme.soft}`} aria-hidden="true" />
            {t("videoCaption")}
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {project.features.map((f, i) => {
            const Icon = featureIcons[f.icon];
            return (
              <Reveal as="li" key={f.icon + i} delay={i * 0.08} className="h-full">
                <div className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/25">
                  <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.frame}`} />
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-lg ${theme.dot}`}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">{f.title[locale]}</h3>
                  <p className="mt-2 text-sm text-text-secondary">{f.body[locale]}</p>
                </div>
              </Reveal>
            );
          })}
        </ul>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href={`/projects/${project.slug}`} size="lg" className="w-full sm:w-auto">
            {t("exploreFull")}
            <ArrowRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink
            href={{ pathname: "/", query: { service: "demo" }, hash: "contact" }}
            variant="secondary"
            size="lg"
            className="w-full sm:w-auto"
          >
            {t("requestDemo")}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
