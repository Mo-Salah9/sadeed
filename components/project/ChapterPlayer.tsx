"use client";

import { Captions, ChevronLeft, ChevronRight, ListVideo, Repeat } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

export type Chapter = { start: number; title: string };

type Labels = {
  chapters: string;
  chapter: string;
  speed: string;
  repeat: string;
  subtitles: string;
  previous: string;
  next: string;
  note: string;
};

const speeds = [0.75, 1, 1.25, 1.5];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * Video player with a chapter list: jump to a chapter, repeat the current chapter, change speed and
 * show subtitles. Subtitles render in a strip under the video so they don't cover the video's own captions.
 */
export function ChapterPlayer({
  src,
  poster,
  chapters,
  subtitles,
  subtitlesOn = false,
  watch = false,
  labels,
  title,
}: {
  src: string;
  poster: string;
  chapters: Chapter[];
  subtitles?: { src: string; lang: string; label: string };
  subtitlesOn?: boolean;
  watch?: boolean;
  labels: Labels;
  title: string;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [active, setActive] = useState(0);
  const [repeat, setRepeat] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [showSubs, setShowSubs] = useState(subtitlesOn);
  const [cue, setCue] = useState("");

  const chapterAt = useCallback(
    (t: number) => {
      let i = 0;
      while (i + 1 < chapters.length && t >= chapters[i + 1].start) i++;
      return i;
    },
    [chapters],
  );

  // Keep timestamp links on a single, statically rendered watch page.
  useEffect(() => {
    const v = video.current;
    if (!watch || !v) return;
    const seek = () => {
      const seconds = Number(new URLSearchParams(window.location.search).get("t"));
      if (Number.isFinite(seconds) && seconds > 0 && seconds < v.duration) v.currentTime = seconds;
    };
    if (v.readyState >= 1) seek();
    else v.addEventListener("loadedmetadata", seek, { once: true });
    return () => v.removeEventListener("loadedmetadata", seek);
  }, [watch, src]);

  const endOf = (i: number) => (i + 1 < chapters.length ? chapters[i + 1].start : duration || chapters[i].start + 1);

  const play = (i: number) => {
    const v = video.current;
    if (!v) return;
    setActive(i);
    v.currentTime = chapters[i].start;
    void v.play();
  };

  // Keep the active chapter visible in the list (scrolls the list only, never the page)
  useEffect(() => {
    const ol = list.current;
    const item = ol?.children[active] as HTMLElement | undefined;
    if (!ol || !item) return;
    const top = item.offsetTop - ol.offsetTop;
    if (top < ol.scrollTop || top + item.offsetHeight > ol.scrollTop + ol.clientHeight) {
      ol.scrollTo({ top: top - ol.clientHeight / 2 + item.offsetHeight / 2, behavior: "smooth" });
    }
  }, [active]);

  // Subtitles: read the active cue from a hidden text track
  useEffect(() => {
    const v = video.current;
    const track = v?.textTracks[0];
    if (!track) return;
    track.mode = showSubs ? "hidden" : "disabled";
    const onCue = () => {
      const cues = track.activeCues;
      setCue(cues && cues.length ? Array.from(cues, (c) => (c as VTTCue).text).join("\n") : "");
    };
    track.addEventListener("cuechange", onCue);
    onCue();
    return () => track.removeEventListener("cuechange", onCue);
  }, [showSubs]);

  useEffect(() => {
    if (video.current) video.current.playbackRate = speed;
  }, [speed]);

  const onTime = () => {
    const v = video.current;
    if (!v || v.seeking) return;
    if (repeat && !v.paused && active + 1 < chapters.length && v.currentTime >= chapters[active + 1].start) {
      play(active);
      return;
    }
    setTime(v.currentTime);
    const i = chapterAt(v.currentTime);
    if (i !== active) setActive(i);
  };

  const current = chapters[active];
  const chapterProgress = Math.min(1, Math.max(0, (time - current.start) / (endOf(active) - current.start)));

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_22rem]">
      {/* Player */}
      <div className="min-w-0">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-black shadow-[0_40px_120px_-30px_rgb(20_184_166/0.55)]">
          <video
            ref={video}
            src={src}
            poster={poster}
            controls
            playsInline
            preload={watch ? "metadata" : "none"}
            aria-label={title}
            className="aspect-video w-full bg-black object-contain"
            onTimeUpdate={onTime}
            onSeeked={() => {
              const t = video.current?.currentTime ?? 0;
              setTime(t);
              setActive(chapterAt(t));
            }}
            onLoadedMetadata={() => setDuration(video.current?.duration ?? 0)}
            onEnded={() => repeat && play(active)}
            onRateChange={() => setSpeed(video.current?.playbackRate ?? 1)}
          >
            {subtitles ? <track kind="subtitles" src={subtitles.src} srcLang={subtitles.lang} label={subtitles.label} /> : null}
          </video>

          {/* Subtitle strip */}
          {subtitles && showSubs ? (
            <div
              lang={subtitles.lang}
              dir="auto"
              aria-live="off"
              className="flex min-h-[4.5rem] items-center justify-center border-t border-white/10 bg-bg-raised px-5 py-3 text-center text-base leading-relaxed font-medium whitespace-pre-line text-white sm:text-lg"
            >
              {cue.replace(/‏/g, "")}
            </div>
          ) : null}
        </div>

        {/* Toolbar */}
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-[var(--radius-card)] border border-white/10 bg-white/[0.04] p-3 sm:p-4">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => play(Math.max(0, active - 1))}
              disabled={active === 0}
              aria-label={labels.previous}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-teal-soft">
                {labels.chapter}{" "}
                <span dir="ltr">
                  {String(active + 1).padStart(2, "0")} / {chapters.length}
                </span>
              </p>
              <p className="truncate font-bold text-white">{current.title}</p>
            </div>
            <button
              type="button"
              onClick={() => play(Math.min(chapters.length - 1, active + 1))}
              disabled={active === chapters.length - 1}
              aria-label={labels.next}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div role="group" aria-label={labels.speed} className="flex items-center rounded-xl bg-white/5 p-1" dir="ltr">
              {speeds.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={speed === s}
                  onClick={() => setSpeed(s)}
                  className={`h-8 rounded-lg px-2.5 text-xs font-bold transition ${
                    speed === s ? "bg-primary text-bg" : "text-text-secondary hover:text-white"
                  }`}
                >
                  {s}×
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-pressed={repeat}
              onClick={() => setRepeat((r) => !r)}
              className={`inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold transition ${
                repeat ? "bg-teal/20 text-teal-soft ring-1 ring-teal/50" : "bg-white/5 text-text-secondary hover:text-white"
              }`}
            >
              <Repeat className="h-4 w-4" aria-hidden="true" />
              {labels.repeat}
            </button>
            {subtitles ? (
              <button
                type="button"
                aria-pressed={showSubs}
                onClick={() => setShowSubs((s) => !s)}
                className={`inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-sm font-semibold transition ${
                  showSubs ? "bg-teal/20 text-teal-soft ring-1 ring-teal/50" : "bg-white/5 text-text-secondary hover:text-white"
                }`}
              >
                <Captions className="h-4 w-4" aria-hidden="true" />
                {labels.subtitles}
              </button>
            ) : null}
          </div>
        </div>
        <p className="mt-3 text-sm text-text-muted">{labels.note}</p>
      </div>

      {/* Chapters */}
      <nav
        aria-label={labels.chapters}
        className="flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/[0.03] lg:max-h-[44rem]"
      >
        <p className="flex items-center gap-2 border-b border-white/10 px-5 py-4 font-bold text-white">
          <ListVideo className="h-5 w-5 text-teal-soft" aria-hidden="true" />
          {labels.chapters}
          <span className="ms-auto text-sm font-medium text-text-muted">{chapters.length}</span>
        </p>
        <ol ref={list} className="max-h-[26rem] flex-1 space-y-1 overflow-y-auto p-2 lg:max-h-none">
          {chapters.map((c, i) => {
            const isActive = i === active;
            return (
              <li key={c.start}>
                <button
                  type="button"
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => play(i)}
                  className={`relative flex w-full items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-start transition ${
                    isActive ? "bg-teal/15 text-white" : "text-text-secondary hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-bold ${
                      isActive ? "bg-primary text-bg" : "bg-white/10 text-text-secondary"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-sm font-semibold">{c.title}</span>
                  <time className="font-mono text-xs text-text-muted" dir="ltr">
                    {clock(c.start)}
                  </time>
                  {isActive ? (
                    <span aria-hidden="true" className="absolute inset-x-3 bottom-0 h-0.5 overflow-hidden rounded-full bg-white/10">
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-teal to-primary transition-[width] duration-300 rtl:bg-gradient-to-l"
                        style={{ width: `${chapterProgress * 100}%` }}
                      />
                    </span>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
