import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/data/projects";
import { featured } from "@/data/showcase";
import { localizedUrl } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const org = { "@id": siteConfig.url + "/#organization" };
const website = { "@id": siteConfig.url + "/#website" };

function Schema({ nodes }: { nodes: object[] }) {
  const graph = { "@context": "https://schema.org", "@graph": nodes };
  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />;
}

export async function OrganizationJsonLd({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "meta" });
  const name = t("siteName");
  const url = siteConfig.url;
  return <Schema nodes={[
    {
      ...org, "@type": "Organization", name, alternateName: "XR Step", url,
      logo: url + "/brand/xrstep.png", description: t("description"),
      email: siteConfig.email, telephone: siteConfig.phoneHref,
      address: {
        "@type": "PostalAddress",
        addressLocality: locale === "ar" ? "عمّان" : "Amman",
        addressCountry: "JO",
      },
      ...(siteConfig.socials.length > 0 && { sameAs: siteConfig.socials.map(s => s.href) }),
    },
    { ...website, "@type": "WebSite", name, alternateName: "XR Step", url, inLanguage: ["en", "ar"], publisher: org },
    {
      "@type": "ItemList",
      itemListElement: featured.map(({project}, index) => ({
        "@type": "ListItem", position: index + 1, name: project.title[locale],
        url: localizedUrl(locale, `/projects/${project.slug}`),
      })),
    }
  ]} />;
}

type PageProps = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
  service?: string;
  lesson?: Project["lesson"];
  preview?: NonNullable<Project["highlights"]> & { video: string };
};

export function PageJsonLd({ locale, path, title, description, image, service, lesson, preview }: PageProps) {
  const url = localizedUrl(locale, path);
  const publisher = { ...org, "@type": "Organization", name: "XRStep", url: siteConfig.url };
  const nodes: object[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "XRStep", item: localizedUrl(locale) },
        { "@type": "ListItem", position: 2, name: title, item: url },
      ],
    },
  ];
  const page = {
    "@type": path === "/contact" ? "ContactPage" : "WebPage",
    "@id": url + "#page", name: title, description, url,
    inLanguage: locale, isPartOf: website, publisher,
    ...(image && { image: siteConfig.url + image }),
  };
  if (lesson) {
    const video = {
      "@type": "VideoObject", "@id": url + "#video", name: title, description,
      thumbnailUrl: siteConfig.url + lesson.poster, uploadDate: lesson.published,
      duration: `PT${lesson.seconds}S`, contentUrl: siteConfig.url + lesson.video,
      inLanguage: "en", caption: { "@type": "MediaObject", contentUrl: siteConfig.url + lesson.subtitles[locale], inLanguage: locale, encodingFormat: "text/vtt" },
      publisher, hasPart: lesson.chapters.map(({start, title}, i) => ({
        "@type": "Clip", name: title[locale], startOffset: start,
        endOffset: lesson.chapters[i + 1]?.start ?? lesson.seconds, url: url + "?t=" + start,
      })),
    };
    nodes.push({ ...page, mainEntity: video });
  } else if (service) {
    nodes.push({ ...page, mainEntity: { "@type": "Service", name: title, serviceType: service, description, url, provider: publisher } });
  } else if (path === "/contact") {
    nodes.push({ ...page, about: publisher });
  } else {
    nodes.push({ ...page, mainEntity: {
      "@type": "LearningResource", name: title, url, description, inLanguage: locale,
      learningResourceType: path.startsWith("/projects/") ? "Simulation" : "Teaching guide",
      ...(preview && { video: {
        "@type": "VideoObject", "@id": url + "#video",
        name: preview.title[locale], description: preview.summary[locale],
        thumbnailUrl: siteConfig.url + preview.poster, uploadDate: preview.published,
        duration: `PT${preview.seconds}S`, contentUrl: siteConfig.url + preview.video, inLanguage: "en",
        caption: Object.entries(preview.subtitles).map(([inLanguage, file]) => ({
          "@type": "MediaObject", contentUrl: siteConfig.url + file, inLanguage, encodingFormat: "text/vtt",
        })), publisher,
      }}),
      publisher,
    }});
  }
  return <Schema nodes={nodes} />;
}
