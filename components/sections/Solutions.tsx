import Image from "next/image";
import { ArrowUpRight, Plus, Glasses, Scan, Gamepad2 } from "lucide-react";
import { useTranslations } from "next-intl";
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
    </section>
  );
}
