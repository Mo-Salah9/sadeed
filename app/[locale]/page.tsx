import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Solutions } from "@/components/sections/Solutions";
import { OrganizationJsonLd } from "@/components/ui/JsonLd";
import type { Locale } from "@/i18n/routing";

export default function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  return (
    <>
      <OrganizationJsonLd locale={locale} />
      <Hero />
      <Portfolio />
      <Solutions />
      <About />
      <Contact />
    </>
  );
}
