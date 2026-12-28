import Image from "next/image";
import { ArrowUpRight, Plus, Glasses, Scan, Gamepad2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { resources } from "@/data/resources";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { solutions } from "@/data/solutions";

const formats = [
  { key: "vr", Icon: Glasses },
  { key: "ar", Icon: Scan },
  { key: "games", Icon: Gamepad2 }
] as const;

export function Solutions() {
  const t = useTranslations("solutions");
  const locale = useLocale();
  return (
    <section id="solutions" aria-labelledby="solution-title" className="formats">
      <Container className="split">
        <Reveal className="hardware">
          <Image src="/brand/hardware.webp" alt="" width={1402} height={1122} sizes="(min-width: 850px) 46vw, 95vw" />
        </Reveal>
        <div>
          <p className="kicker">{t("eyebrow")}</p>
          <h2 id="solution-title">{t("title")}</h2>
          {formats.map(({ key, Icon }, i) => (
            <details key={key} name="services" open={!i}>
              <summary>
                <Icon size={23} strokeWidth={1.6} aria-hidden="true" />
                {t(`items.${key}.title`)}
                <Plus className="expand" size={20} aria-hidden="true" />
              </summary>
              <div>
                <p>{t(`items.${key}.description`)}</p>
                <Link className="text-link" href={`/solutions/${solutions[key].slug}`}>
                  {t("learnMore")} <ArrowUpRight className="rtl:-scale-x-100" size={16} aria-hidden="true" />
                </Link>
              </div>
            </details>
          ))}
        </div>
      </Container>
      <Container className="mt-14">
        <h3 className="kicker">{locale === "ar" ? "أدوات وأدلّة للتدريب" : "Training tools and guides"}</h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {resources.map(({ slug, copy }) => <li key={slug}>
            <Link className="flex h-full items-center justify-between gap-3 rounded-2xl border border-border p-5 font-semibold hover:border-primary hover:text-primary"
              href={`/solutions/${slug}`} prefetch={false}>
              {copy[locale].label}
              <ArrowUpRight className="shrink-0 text-primary rtl:-scale-x-100" size={19} aria-hidden="true" />
            </Link>
          </li>)}
        </ul>
      </Container>
    </section>
  );
}
