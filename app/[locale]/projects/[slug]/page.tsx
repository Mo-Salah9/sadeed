import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { ProjectPage } from "@/components/project/ProjectPage";
import { getProject, projects } from "@/data/projects";
import { routing, type Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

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
    title: `${project.title[locale]} | ${t("siteName")}`,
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
  return <ProjectPage project={project} locale={locale} />;
}
