import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  const t = useTranslations("about");
  return (
    <section id="about" className="studio" aria-labelledby="about-title">
      <Container>
        <div className="split" id="why">
          <div>
            <p className="kicker">{t("eyebrow")}</p>
            <h2 id="about-title">{t("title")}</h2>
          </div>
          <p>{t("body")}</p>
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
      </Container>
    </section>
  );
}
