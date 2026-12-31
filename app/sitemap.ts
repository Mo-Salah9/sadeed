import type { MetadataRoute } from "next";
import { projects, type Project } from "@/data/projects";
import { guides } from "@/data/guides";
import { resources } from "@/data/resources";
import { solutions } from "@/data/solutions";
import { routing } from "@/i18n/routing";
import { languageAlternates, localizedUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const xml = (value: string) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export default function sitemap(): MetadataRoute.Sitemap {
  // Editorial dates only. Rebuilding or updating the footer is not a page revision.
  const revision = "2026-12-28";
  const revisedGuides = new Set<string>([...resources.map(item => item.slug), solutions.ar.slug, solutions.custom.slug]);
  const pages: { path: string; image?: string; lastModified?: string; lesson?: Project["lesson"] | (NonNullable<Project["highlights"]> & { video: string }) }[] = [
    { path: "", image: "/brand/clinic.webp", lastModified: revision }, { path: "/contact" },
    ...projects.map(p => ({
      path: `/projects/${p.slug}`,
      image: p.cover,
      lastModified: p.slug === "dental-skills-vr" ? "2026-12-31" : undefined,
      lesson: p.highlights && { ...p.highlights, video: p.video },
    })),
    ...guides.map(item => ({
      path: `/solutions/${item.slug}`,
      image: item.image,
      lastModified: revisedGuides.has(item.slug) ? revision : undefined,
    })),
    ...projects.filter(p => p.lesson).map(p => ({ path: `/watch/${p.slug}`, lesson: p.lesson })),
  ];
  return pages.flatMap(({path, image, lesson, lastModified}) =>
    routing.locales.map(locale => ({
      url: localizedUrl(locale, path),
      lastModified,
      images: Array.from(new Set([image, lesson?.poster])).filter(Boolean).map(path => siteConfig.url + path),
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
