import type { MetadataRoute } from "next";
import { projects, type Project } from "@/data/projects";
import { guides } from "@/data/guides";
import { routing } from "@/i18n/routing";
import { languageAlternates, localizedUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const xml = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; lesson?: Project["lesson"] | (NonNullable<Project["highlights"]> & { video: string }) }[] = [
    { path: "" }, { path: "/contact" },
    ...projects.map(p => ({
      path: `/projects/${p.slug}`,
      lesson: p.highlights && { ...p.highlights, video: p.video },
    })),
    ...guides.map(item => ({ path: `/solutions/${item.slug}` })),
    ...projects.filter(p => p.lesson).map(p => ({ path: `/watch/${p.slug}`, lesson: p.lesson })),
  ];
  return pages.flatMap(({path, lesson}) =>
    routing.locales.map(locale => ({
      url: localizedUrl(locale, path),
      alternates: { languages: languageAlternates(path) },
      ...(lesson && { videos: [{
        title: xml(lesson.title[locale]),
        description: xml(lesson.summary[locale]),
        thumbnail_loc: siteConfig.url + lesson.poster,
        content_loc: siteConfig.url + lesson.video,
        duration: lesson.seconds,
        publication_date: lesson.published,
      }] }),
    })),
  );
}
