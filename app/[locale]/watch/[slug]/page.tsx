import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LessonPlayer } from "@/components/project/LessonPlayer";
import { Container } from "@/components/ui/Container";
import { PageJsonLd } from "@/components/ui/JsonLd";
import { getProject, projects } from "@/data/projects";
import { routing, type Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap(locale => projects.filter(p => p.lesson).map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, slug } = await params;
  const lesson = getProject(slug)?.lesson;
  if (!lesson) notFound();
  return buildMetadata({
    locale, path: `/watch/${slug}`, title: lesson.title[locale] + " | XRStep", absoluteTitle: true,
    description: lesson.summary[locale], imagePath: lesson.poster, siteName: "XRStep", ogAlt: lesson.title[locale],
  });
}

// Source the readable transcript from the same WebVTT files as the video player.
async function captions(file: string) {
  // Keep the file trace limited to captions so server functions don't bundle the videos.
  const match = /^\/projects\/([\w-]+)\/([\w.-]+)\.vtt$/.exec(file);
  if (!match) throw new Error("Unexpected caption path");
  const vtt = await readFile(path.join(process.cwd(), "public/projects", match[1], match[2] + ".vtt"), "utf8");
  return vtt.trim().split(/\r?\n\r?\n+/).flatMap(block => {
    const lines = block.split(/\r?\n/);
    const i = lines.findIndex(line => line.includes(" --> "));
    if (i < 0) return [];
    const seconds = lines[i].split(" ")[0].split(":").reduce((acc, n) => 60 * acc + Number(n), 0);
    const text = lines.slice(i + 1).join(" ").replace(/[\u200e\u200f]/g, "").trim();
    return [{ seconds, text }];
  });
}

export default async function WatchPage({ params }: Params) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = getProject(slug);
  if (!project?.lesson) notFound();
  const lesson = project.lesson;
  const cues = await captions(lesson.subtitles[locale]);
  const ar = locale === "ar";
  return (
    <article className="pb-24 pt-[calc(var(--header)+2rem)]">
      <PageJsonLd locale={locale} path={`/watch/${slug}`} title={lesson.title[locale]}
        description={lesson.summary[locale]} image={lesson.poster} lesson={lesson} />
      <Container>
        <Link className="text-link" href={`/projects/${slug}`}>{project.title[locale]}</Link>
        <h1 className="mb-7 mt-2 max-w-5xl text-balance text-3xl font-bold tracking-tight md:text-5xl">{lesson.title[locale]}</h1>
        <LessonPlayer watch lesson={lesson} locale={locale} />
        <section className="mx-auto mt-16 max-w-4xl">
          <h2 className="text-3xl font-bold">{ar ? "نص الدرس حسب الفصول" : "Lesson transcript by chapter"}</h2>
          <p className="mb-8 mt-4 text-lg leading-relaxed text-text-secondary">{lesson.summary[locale]}</p>
          {lesson.chapters.map(({ start, title }, i) => {
            const end = lesson.chapters[i + 1]?.start ?? Infinity;
            const text = cues.filter(cue => cue.seconds >= start && cue.seconds < end).map(c => c.text).join(" ");
            const time = Math.floor(start / 60) + ":" + String(Math.floor(start % 60)).padStart(2, "0");
            return (
              <section className="border-t border-border py-6" key={start}>
                <h3>
                  <a href={`?t=${start}`} className="inline-flex items-baseline gap-4 text-lg font-bold hover:text-primary">
                    <bdi dir="ltr" className="text-sm tabular-nums text-primary">{time}</bdi> {title[locale]}
                  </a>
                </h3>
                {text && <p className="mt-3 text-base leading-loose text-text-secondary">{text}</p>}
              </section>
            );
          })}
          <Link href={{ pathname: "/contact", query: { service: "demo" } }} className="btn-main mt-6">
            {ar ? "احجز عرضًا تجريبيًا" : "Book a VR demo"}
          </Link>
        </section>
      </Container>
    </article>
  );
}
