import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

/** schema.org Organization data for search engines. */
export async function OrganizationJsonLd({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "meta" });
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: t("siteName"),
    alternateName: "XR Step",
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/xrstep.png`,
    description: t("description"),
    email: siteConfig.email,
    telephone: siteConfig.phoneHref,
    address: {
      "@type": "PostalAddress",
      addressLocality: locale === "ar" ? "عمّان" : "Amman",
      addressCountry: "JO",
    },
    ...(siteConfig.socials.length > 0 && { sameAs: siteConfig.socials.map((s) => s.href) }),
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" so the JSON can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify([data, {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: data.name,
        alternateName: data.alternateName,
        url: siteConfig.url,
        inLanguage: ["en", "ar"],
      }]).replace(/</g, "\\u003c") }}
    />
  );
}
