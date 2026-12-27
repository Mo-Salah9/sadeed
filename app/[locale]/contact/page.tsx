import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Contact } from "@/components/sections/Contact";
import type { Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { PageJsonLd } from "@/components/ui/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "/contact",
    title: t("contactTitle"),
    description: t("contactDescription"),
    siteName: t("siteName"),
    ogAlt: t("ogAlt"),
    absoluteTitle: true,
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });

  return (
    <div className="bg-bg pt-18">
      <PageJsonLd locale={locale} path="/contact" title={t("contactTitle")} description={t("contactDescription")} />
      <Contact headingLevel="h1" />
    </div>
  );
}
