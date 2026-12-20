import { Factory, GraduationCap, Landmark, Presentation, School, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Training-focused order: companies and training centres first, schools last.
// On large screens the five cards sit 3 + 2, with the second row centred.
const sectors: {
  key: "corporate" | "training" | "universities" | "government" | "schools";
  Icon: LucideIcon;
  tile: string;
  hover: string;
}[] = [
  { key: "corporate", Icon: Factory, tile: "from-orange to-pink", hover: "hover:border-orange/50" },
  { key: "training", Icon: Presentation, tile: "from-secondary to-pink", hover: "hover:border-secondary/50" },
  { key: "universities", Icon: GraduationCap, tile: "from-primary to-secondary", hover: "hover:border-primary/50" },
  { key: "government", Icon: Landmark, tile: "from-teal to-cyan", hover: "hover:border-teal/50" },
  { key: "schools", Icon: School, tile: "from-cyan to-primary", hover: "hover:border-primary/50" },
];

export function Sectors() {
  const t = useTranslations("sectors");

  return (
    <section id="sectors" aria-labelledby="sectors-title" className="bg-surface-light py-20 sm:py-24">
      <Container>
        <SectionHeading id="sectors-title" tone="light" eyebrow={t("eyebrow")} title={t("title")} />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {sectors.map(({ key, Icon, tile, hover }, i) => (
            <Reveal
              as="li"
              key={key}
              delay={i * 0.08}
              className={`h-full lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""} ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`}
            >
              <div
                className={`flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift ${hover}`}
              >
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md ${tile}`}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-ink">{t(`items.${key}.title`)}</h3>
                <p className="mt-1.5 text-sm text-ink-muted">{t(`items.${key}.description`)}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
