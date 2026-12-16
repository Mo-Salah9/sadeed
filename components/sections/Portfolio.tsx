import { useLocale, useTranslations } from "next-intl";
import { ProjectCard } from "@/components/project/ProjectCard";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import type { Locale } from "@/i18n/routing";

/** Our projects: the flagship as a wide card, the others below. Each card opens the project's full page. */
export function Portfolio() {
  const t = useTranslations("portfolio");
  const p = useTranslations("project");
  const locale = useLocale() as Locale;
  const labels = { view: p("viewProject"), flagship: p("flagship") };
  const ordered = [...projects].sort((a, b) => Number(Boolean(b.flagship)) - Number(Boolean(a.flagship)));

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="relative isolate overflow-hidden bg-surface-light py-24 sm:py-32"
    >
      <div aria-hidden="true" className="absolute -top-40 start-1/4 -z-10 h-96 w-96 rounded-full bg-secondary/10 blur-[120px]" />
      <div aria-hidden="true" className="absolute top-1/3 end-[5%] -z-10 h-80 w-80 rounded-full bg-orange/10 blur-[100px]" />
      <Container>
        <SectionHeading id="portfolio-title" tone="light" eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} />
        <ul className="mt-14 grid gap-7 md:grid-cols-2">
          {ordered.map((project, i) => (
            <Reveal as="li" key={project.slug} delay={i * 0.08} className={project.flagship ? "md:col-span-2" : undefined}>
              <ProjectCard project={project} locale={locale} labels={labels} wide={project.flagship} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
