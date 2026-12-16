import { ArrowRight, Play, Sparkles } from "lucide-react";
import Image from "next/image";
import { themeStyles, type Project } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

/** Clickable project card that opens the project's full page. `wide` lays it out side by side on large screens. */
export function ProjectCard({
  project,
  locale,
  labels,
  wide = false,
}: {
  project: Project;
  locale: Locale;
  labels: { view: string; flagship: string };
  wide?: boolean;
}) {
  const theme = themeStyles[project.theme];

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative block h-full overflow-hidden rounded-[var(--radius-card)] p-[2px] transition-all duration-300 hover:-translate-y-1.5 ${theme.shadow}`}
    >
      {/* Gradient frame */}
      <span aria-hidden="true" className={`absolute inset-0 bg-gradient-to-br opacity-70 transition-opacity group-hover:opacity-100 ${theme.frame}`} />
      <article
        className={`relative grid h-full overflow-hidden rounded-[calc(var(--radius-card)-2px)] bg-bg ${
          wide ? "lg:grid-cols-[1.45fr_1fr]" : "grid-rows-[auto_1fr]"
        }`}
      >
        <div className={`relative overflow-hidden ${wide ? "aspect-[16/9] lg:aspect-auto lg:min-h-[24rem]" : "aspect-[16/10]"}`}>
          <Image
            src={project.cover}
            alt={project.title[locale]}
            fill
            sizes={wide ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          {project.flagship ? (
            <span className="absolute top-4 start-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-button px-3.5 py-1.5 text-xs font-bold text-white shadow-glow-purple">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {labels.flagship}
            </span>
          ) : null}
          <span className="absolute bottom-4 start-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-white/25">
            <Play className="h-5 w-5 fill-current" aria-hidden="true" />
          </span>
        </div>

        <div className={`flex flex-col ${wide ? "justify-center p-7 sm:p-10" : "p-6 sm:p-7"}`}>
          <span className={`text-sm font-semibold ${theme.soft}`}>{project.kind[locale]}</span>
          <h3 className={`mt-2 font-extrabold text-white ${wide ? "text-2xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>
            {project.title[locale]}
          </h3>
          <p className={`mt-3 text-text-secondary ${wide ? "sm:text-lg" : "text-sm sm:text-base"}`}>{project.tagline[locale]}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.platforms[locale].map((p) => (
              <li key={p} className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
                {p}
              </li>
            ))}
          </ul>
          <span className={`mt-auto inline-flex items-center gap-2 pt-7 font-bold ${theme.soft}`}>
            {labels.view}
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
          </span>
        </div>
      </article>
    </Link>
  );
}
