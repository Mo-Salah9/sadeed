import { useLocale, useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { ProjectCard } from "@/components/project/ProjectCard";
import { featured, moreProjects } from "@/data/showcase";
import { GalleryToggle } from "./GalleryToggle";

export function Portfolio() {
  const locale = useLocale();
  const t = useTranslations("portfolio");
  const hasMore = moreProjects.length > 0;
  return (
    <section className="showcase" id="portfolio" aria-labelledby="simulations">
      <Container>
        <div className="gallery-heading" id="sectors">
          <h2 id="simulations">{t("title")}<span>.</span></h2>
          {hasMore && <GalleryToggle more={t("all")} less={t("less")} />}
        </div>
        <ul className="sim-grid">
          {featured.map(({project, key}) =>
            <li key={project.slug} id={key}>
              <ProjectCard project={project} locale={locale} />
            </li>
          )}
        </ul>
        {hasMore && (
          <ul className="sim-grid more-projects" id="more-projects">
            {moreProjects.map(project =>
              <li key={project.slug}><ProjectCard project={project} locale={locale} /></li>
            )}
          </ul>
        )}
      </Container>
    </section>
  );
}
