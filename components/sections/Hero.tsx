import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Reel } from "./Reel";
import { featured } from "@/data/showcase";

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-art">
        <Image src="/brand/clinic.webp" fill sizes="100vw" alt={t("visualAlt")} priority unoptimized />
        <div className="scan" aria-hidden="true" />
      </div>
      <Container className="hero-body">
        <div className="hero-copy">
          <p className="kicker">{t("eyebrow")}</p>
          <h1 id="hero-title">{t("titleStart")}{" "}<br /><span>{t("titleHighlight")}</span></h1>
          <p className="hero-description">{t("description")}</p>
          <div className="hero-actions">
            <a className="btn-main" href="#portfolio">{t("ctaPrimary")} <ArrowDown size={18} aria-hidden="true" /></a>
            <Reel
              locale={locale}
              labels={{ play: t("ctaSecondary"), close: t("close"), title: t("reel"), more: t("open") }}
              chapters={featured.map(({project, start}) => ({
                start, slug: project.slug, title: project.title[locale],
              }))}
            />
          </div>
        </div>
        <Link href="/projects/dental-skills-vr" className="hero-caption">
          <span className="focus-dot" aria-hidden="true" />
          {featured[0].project.title[locale]}
          <ArrowUpRight size={15} className="rtl:-scale-x-100" aria-hidden="true" />
        </Link>
      </Container>
    </section>
  );
}
