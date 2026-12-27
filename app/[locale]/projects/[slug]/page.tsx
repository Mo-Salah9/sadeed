import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ProjectPage } from "@/components/project/ProjectPage";
import { getProject, projects } from "@/data/projects";
import { routing, type Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/ui/JsonLd";

type Params = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: `/projects/${slug}`,
    title: `${(project.searchTitle ?? project.title)[locale]} | ${t("siteName")}`,
    imagePath: project.cover,
    description: project.tagline[locale],
    siteName: t("siteName"),
    ogAlt: project.title[locale],
    absoluteTitle: true,
  });
}

export default function ProjectRoute({ params }: Params) {
  const { locale, slug } = use(params);
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project) notFound();
  return (
    <>
      <PageJsonLd locale={locale} path={`/projects/${slug}`} title={project.title[locale]}
        description={project.tagline[locale]} image={project.cover}
        preview={project.highlights && { ...project.highlights, video: project.video }} />
      <ProjectPage project={project} locale={locale} />
    </>
  );
}
