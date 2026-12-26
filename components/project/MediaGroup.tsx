"use client";

import type { ReactNode } from "react";

/** Keep patient audio and the two films from speaking over one another. */
export function MediaGroup({ children }: { children: ReactNode }) {
  return (
    <div
      className="contents"
      onPlayCapture={(event) => {
        for (const media of event.currentTarget.querySelectorAll<HTMLMediaElement>("audio, video")) {
          if (media !== event.target && !media.paused) media.pause();
        }
      }}
    >
      {children}
    </div>
  );
}
