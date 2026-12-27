import { useTranslations } from "next-intl";
import type { Project } from "@/data/projects";
import type { Locale } from "@/i18n/routing";
import { ChapterPlayer } from "./ChapterPlayer";

export function LessonPlayer({lesson, locale, watch = false}: {
  lesson: NonNullable<Project["lesson"]>;
  locale: Locale;
  watch?: boolean;
}) {
  const t = useTranslations("project");
  return (
    <ChapterPlayer
      watch={watch}
      src={lesson.video}
      poster={lesson.poster}
      title={lesson.title[locale]}
      chapters={lesson.chapters.map(c => ({ start: c.start, title: c.title[locale] }))}
      subtitles={{ src: lesson.subtitles[locale], lang: locale, label: t("subtitlesLanguage") }}
      subtitlesOn={locale === "ar"}
      labels={{
        chapters: t("player.chapters"),
        chapter: t("player.chapter"),
        speed: t("player.speed"),
        repeat: t("player.repeat"),
        subtitles: t("player.subtitles"),
        previous: t("player.previous"),
        next: t("player.next"),
        note: lesson.note?.[locale] ?? t("player.note"),
      }}
    />
  );
}
