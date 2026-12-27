import { useLocale, useTranslations } from "next-intl";
import { regionalGuides } from "@/data/guides";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Link } from "@/i18n/navigation";
import { solutions } from "@/data/solutions";

export function About() {
  const t = useTranslations("about");
  const locale = useLocale();
  return (
    <section id="about" className="studio" aria-labelledby="about-title">
      <Container>
        <div className="split" id="why">
          <div>
            <p className="kicker">{t("eyebrow")}</p>
            <h2 id="about-title">{t("title")}</h2>
          </div>
          <div>
            <p>{t("body")}</p>
            <Link className="text-link mt-3" href={`/solutions/${solutions.custom.slug}`}>{t("brief")}</Link>
          </div>
        </div>
        <ol className="workflow" id="process">
          {(["plan", "prototype", "teach"] as const).map((key, i) =>
            <Reveal as="li" key={key} delay={i * 0.07}>
              <span aria-hidden="true" dir="ltr">0{i + 1}</span>
              <h3>{t(`${key}.title`)}</h3>
              <p>{t(`${key}.body`)}</p>
            </Reveal>
          )}
        </ol>
        <div className="mt-14 border-t border-border pt-10">
          <h3 className="kicker">{t("regional")}</h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {regionalGuides.map(({slug, copy}) => (
              <li key={slug}>
                <Link className="flex h-full items-center justify-between gap-3 rounded-2xl border border-border bg-surface p-5 font-semibold leading-relaxed hover:border-primary hover:text-primary"
                  href={`/solutions/${slug}`} prefetch={false}>
                  {copy[locale].title}
                  <ArrowUpRight className="shrink-0 text-primary rtl:-scale-x-100" size={19} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
