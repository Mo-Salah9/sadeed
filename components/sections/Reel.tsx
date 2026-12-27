"use client";

import { ArrowUpRight, Play, X } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

type ReelProps = {
  locale: Locale;
  labels: { play: string; close: string; title: string; more: string };
  chapters: { start: number; slug: string; title: string }[];
};

export function Reel({ locale, labels, chapters }: ReelProps) {
  const modal = useRef<HTMLDialogElement>(null);
  const media = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);

  function play(index: number) {
    const video = media.current;
    if (!video) return;
    if (!modal.current?.open) modal.current?.showModal();
    video.currentTime = chapters[index].start;
    setActive(index);
    // Leave native controls available if playback is restricted by the browser.
    void video.play().catch(() => {});
  }

  return (
    <>
      <button type="button" className="btn-film" onClick={() => play(0)} aria-haspopup="dialog">
        <Play size={16} fill="currentColor" aria-hidden="true" />
        {labels.play}
      </button>
      <dialog ref={modal} className="film"
        aria-labelledby="film-title"
        onClose={() => media.current?.pause()}
        onClick={(event) => { if (event.target === modal.current) modal.current.close(); }}
      >
        <div>
          <header>
            <h2 id="film-title">{labels.title}</h2>
            <button type="button" aria-label={labels.close} onClick={() => modal.current?.close()}><X size={22} /></button>
          </header>
          <video
            ref={media} controls playsInline preload="none" src="/brand/reel.mp4"
            aria-label={labels.title}
            onTimeUpdate={({currentTarget}) => {
              let i = 0;
              while (i + 1 < chapters.length && chapters[i + 1].start <= currentTarget.currentTime) i++;
              setActive(i);
            }}
          >
            <track src="/brand/reel.en.vtt" kind="captions" srcLang="en" label="English" default={locale === "en"} />
            <track src="/brand/reel.ar.vtt" kind="subtitles" srcLang="ar" label="العربية" default={locale === "ar"} />
          </video>
          <div className="film-cuts">
            {chapters.map(({slug, title, start}, i) =>
              <button key={slug} type="button" aria-pressed={active === i} onClick={() => play(i)}>
                <span dir="ltr">0:{String(start).padStart(2,"0")}</span>
                {title}
              </button>
            )}
          </div>
          <Link href={`/projects/${chapters[active].slug}`} className="text-link" onClick={() => modal.current?.close()}>
            {labels.more} <ArrowUpRight size={17} className="rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </div>
      </dialog>
    </>
  );
}
