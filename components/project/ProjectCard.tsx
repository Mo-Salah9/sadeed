import { ArrowUpRight, FlaskConical, Pill, Landmark, Route } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/data/projects";
import { featured } from "@/data/showcase";

function Tooth() {
  return <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
    <path d="M12 4C7 1 3 3.5 3 8c0 2.7 2 4.2 2.4 8 .3 3.2 1.5 5.5 3 5.5C10.5 21.5 9.4 14 12 14s1.5 7.5 3.6 7.5c1.5 0 2.7-2.3 3-5.5.4-3.8 2.4-5.3 2.4-8C21 3.5 17 1 12 4Z" />
    <path d="M9 3c1.4.3 2.6 1.5 5 2" />
  </svg>;
}

const icons = { dental: Tooth, hplc: FlaskConical, tablet: Pill, hajj: Landmark, hijra: Route };

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = useTranslations("portfolio");
  const entry = featured.find(f => f.project.slug === project.slug);
  const category = entry?.key ?? (project.slug === "hajj-umrah-vr" ? "hajj" : "hijra");
  const Icon = icons[category];
  return (
    <Link className="sim-card" href={`/projects/${project.slug}`} prefetch={false}>
      <div className="sim-art">
        <Image src={entry ? `/brand/${category}.webp` : project.cover}
          alt="" fill sizes="(min-width: 1440px) 430px, (min-width: 850px) 31vw, 90vw" />
        <span className="discipline"><Icon size={16} aria-hidden="true" /> {t(`category.${category}`)}</span>
      </div>
      <div className="sim-info">
        <h3>{project.title[locale]}</h3>
        <ArrowUpRight size={21} aria-hidden="true" className="rtl:-scale-x-100" />
        <p>{t(`description.${category}`)}</p>
      </div>
    </Link>
  );
}
