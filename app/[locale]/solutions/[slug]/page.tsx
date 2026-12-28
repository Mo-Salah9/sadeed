import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, Play } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { PageJsonLd } from "@/components/ui/JsonLd";
import { TrainingCalculator } from "@/components/TrainingCalculator";
import { solutionList, solutions } from "@/data/solutions";
import { resources } from "@/data/resources";
import { getProject } from "@/data/projects";
import { getSolution, guides } from "@/data/guides";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap(locale => guides.map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();
  const { title, summary } = solution.copy[locale];
  return buildMetadata({
    locale, path: `/solutions/${slug}`, title: `${title} | XRStep`, description: summary,
    siteName: "XRStep", ogAlt: title, imagePath: solution.image, absoluteTitle: true,
  });
}

export default async function SolutionPage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const solution = getSolution(slug);
  if (!solution) notFound();
  const item = solution.copy[locale];
  const project = getProject(solution.project);
  const related = solution.related && getSolution(solution.related);
  const service = solutionList.some(item => item.slug === slug);
  const resource = service && resources.find(item => {
    if (slug === solutions.custom.slug) return item.slug === "vr-training-cost";
    if (slug === solutions.ar.slug) return item.slug === "vr-vs-ar";
    return item.project === solution.project;
  });
  const ar = locale === "ar";
  const brief = solution.brief?.[locale];
  const action = ar ? "ناقش مشروعك معنا" : "Discuss your project";
  const contact = { pathname: "/contact", query: { service: solution.service } };

  return (
    <article className="training-guide">
      <PageJsonLd locale={locale} path={`/solutions/${slug}`} title={item.title} description={item.summary}
        image={solution.image} service={service ? item.label : undefined} />
      <Container>
        <nav className="guide-crumbs" aria-label={ar ? "مسار التصفح" : "Breadcrumb"}>
          <Link href="/">XRStep</Link><span aria-hidden="true">/</span>
          <Link href={{ pathname: "/", hash: "solutions" }}>{ar ? "حلولنا" : "Solutions"}</Link>
        </nav>
        <header className="guide-lead">
          <div>
            <p className="kicker">{item.label}</p>
            <h1>{item.title}</h1>
            <p className="guide-summary">{item.summary}</p>
            <Link className="btn-main" href={contact}>
              {action}<ArrowUpRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
          <div className="guide-image">
            <Image src={solution.image} alt="" fill priority sizes="(max-width: 850px) 94vw, 44vw" />
          </div>
        </header>
        {slug === "vr-training-cost" && <TrainingCalculator locale={locale} />}
        <section className="guide-case">
          <div>
            <p className="kicker">{ar ? "مثال تطبيقي" : "Worked example"}</p>
            <h2>{item.scene}</h2>
          </div>
          <div>
            <p>{item.example}</p>
            {solution.reference && (
              <div className="mt-4 text-sm leading-relaxed text-text-muted">
                {ar ? "مرجع مستقل" : "Independent reference"} · <a className="underline underline-offset-4 hover:text-white" href={solution.reference.url}>{solution.reference.name[locale]}</a>
                <span className="mt-1 block">{ar ? "خطة التدريب من إعداد XRStep بصورة مستقلة." : "XRStep developed this training plan independently."}</span>
              </div>
            )}
            {project && <Link href={{ pathname: `/projects/${project.slug}`, hash: "video" }} className="text-link">
              <Play size={16} aria-hidden="true" />{ar ? "شاهد" : "Watch"} {project.title[locale]}
            </Link>}
          </div>
        </section>
        <section className="guide-steps">
          <h2>{item.exercise}</h2>
          <ol className="workflow">
            {item.steps.map((step, index) => <li key={index}>
              <span aria-hidden="true" dir="ltr">0{index + 1}</span><p>{step}</p>
            </li>)}
          </ol>
        </section>
        <section className="guide-case">
          <h2>{item.question}</h2>
          <div>
            <p>{item.answer}</p>
            {resource && <div><Link className="text-link" href={`/solutions/${resource.slug}`}>
              {resource.copy[locale].title}<ArrowUpRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
            </Link></div>}
            {related && <div><Link className="text-link" href={`/solutions/${related.slug}`}>
              {related.copy[locale].title}<ArrowUpRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
            </Link></div>}
            <Link className="text-link" href={contact}>
              {action}<ArrowUpRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
            </Link>
          </div>
        </section>
        {brief && (
          <section className="guide-case">
            <h2>{brief.title}</h2>
            <div>
              <p>{brief.text}</p>
              <Link href="/solutions/custom-xr-development" className="text-link">
                {ar ? "تطوير محاكاة مخصّصة" : "Custom simulation development"}
                <ArrowUpRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}
      </Container>
    </article>
  );
}
