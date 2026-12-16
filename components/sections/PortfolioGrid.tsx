"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Box,
  Gamepad2,
  Glasses,
  LayoutGrid,
  Microscope,
  Play,
  Sparkles,
  Store,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { ProjectCategory, ProjectLinkKind } from "@/data/projects";

export type PortfolioItem = {
  slug: string;
  category: ProjectCategory;
  categoryLabel: string;
  image?: string;
  imageFit: "cover" | "contain";
  title: string;
  description: string;
  tags: string[];
  flagship: boolean;
  link?: { kind: ProjectLinkKind; href: string; label: string };
};

type Filter = { id: "all" | ProjectCategory; label: string };

/** Technology label colors follow the service identities in the brand guide. */
const categoryStyle: Record<ProjectCategory, { badge: string; bar: string; tag: string; cover: string }> = {
  vr: {
    badge: "bg-white/95 text-blue-ink",
    bar: "from-cyan to-primary",
    tag: "bg-primary/10 text-blue-ink",
    cover: "from-[#0b1023] via-[#0c3a5c] to-primary",
  },
  simulation: {
    badge: "bg-white/95 text-teal-ink",
    bar: "from-teal to-primary",
    tag: "bg-teal/10 text-teal-ink",
    cover: "from-[#0b1023] via-[#0f4c4a] to-teal",
  },
  ar: {
    badge: "bg-white/95 text-purple-ink",
    bar: "from-secondary to-teal",
    tag: "bg-secondary/10 text-purple-ink",
    cover: "from-[#0b1023] via-[#3b1f78] to-secondary",
  },
  game: {
    badge: "bg-white/95 text-pink-ink",
    bar: "from-orange to-pink",
    tag: "bg-pink/10 text-pink-ink",
    cover: "from-[#0b1023] via-[#6b1d4a] to-pink",
  },
  platform: {
    badge: "bg-white/95 text-orange-ink",
    bar: "from-primary to-orange",
    tag: "bg-orange/10 text-orange-ink",
    cover: "from-[#0b1023] via-[#1e1b4b] to-primary",
  },
};

/** Artwork for projects without an image. */
const coverIcon: Record<ProjectCategory, typeof Play> = {
  vr: Glasses,
  simulation: Microscope,
  ar: Box,
  game: Gamepad2,
  platform: LayoutGrid,
};

const linkIcon: Record<ProjectLinkKind, typeof Play> = {
  video: Play,
  live: ArrowUpRight,
  store: Store,
  flagship: Play,
};

function Cover({ item, sizes }: { item: PortfolioItem; sizes: string }) {
  const style = categoryStyle[item.category];
  const CoverIcon = coverIcon[item.category];
  if (!item.image) {
    // Branded gradient cover for projects without artwork
    return (
      <div className={`absolute inset-0 bg-gradient-to-br ${style.cover}`}>
        <div className="bg-grid absolute inset-0 opacity-70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <CoverIcon
            className="h-24 w-24 text-white/85 drop-shadow-[0_0_30px_rgb(255_255_255/0.35)] transition-transform duration-500 group-hover:scale-110"
            strokeWidth={1.3}
            aria-hidden="true"
          />
        </div>
      </div>
    );
  }
  if (item.imageFit === "contain") {
    // Letterboxed artwork: show it whole over a blurred copy of itself
    return (
      <>
        <Image src={item.image} alt="" aria-hidden="true" fill sizes={sizes} className="scale-125 object-cover opacity-60 blur-2xl" />
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes={sizes}
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </>
    );
  }
  return (
    <Image
      src={item.image}
      alt={item.title}
      fill
      sizes={sizes}
      className="object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

function ProjectLink({ item, className = "" }: { item: PortfolioItem; className?: string }) {
  if (!item.link) return null;
  const Icon = linkIcon[item.link.kind];
  const newTab = item.link.href.startsWith("http") || item.link.href.endsWith(".mp4");
  return (
    <a
      href={item.link.href}
      {...(newTab ? { target: "_blank", rel: "noreferrer" } : {})}
      className={`inline-flex w-fit items-center gap-1.5 text-sm font-bold text-blue-ink transition-colors hover:text-purple-ink ${className}`}
    >
      <Icon className={`h-4 w-4 ${item.link.kind === "live" ? "rtl:-scale-x-100" : ""}`} aria-hidden="true" />
      {item.link.label}
    </a>
  );
}

function FlagshipCard({ item, flagshipLabel }: { item: PortfolioItem; flagshipLabel: string }) {
  return (
    <article className="group relative h-full overflow-hidden rounded-[var(--radius-card)] p-[2px] shadow-glow-blue">
      {/* Gradient frame */}
      <div aria-hidden="true" className="bg-gradient-logo absolute inset-0" />
      <div className="relative grid h-full overflow-hidden rounded-[calc(var(--radius-card)-2px)] bg-bg lg:grid-cols-[1.4fr_1fr]">
        <div className="relative aspect-[16/9] overflow-hidden lg:aspect-auto lg:min-h-[22rem]">
          <Cover item={item} sizes="(min-width: 1024px) 60vw, 100vw" />
          <span className="absolute top-4 start-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-button px-3.5 py-1.5 text-xs font-bold text-white shadow-glow-purple">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {flagshipLabel}
          </span>
        </div>
        <div className="flex flex-col justify-center p-7 sm:p-9">
          <span className="text-sm font-semibold text-teal-soft">{item.categoryLabel}</span>
          <h3 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">{item.title}</h3>
          <p className="mt-3 text-text-secondary">{item.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <li key={tag} className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold text-white">
                {tag}
              </li>
            ))}
          </ul>
          {item.link ? (
            <a
              href={item.link.href}
              className="mt-7 inline-flex w-fit items-center gap-2 rounded-[var(--radius-button)] bg-gradient-button px-5 py-3 text-sm font-semibold text-white shadow-glow-blue transition-all duration-200 hover:-translate-y-0.5 hover:brightness-115"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              {item.link.label}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function PortfolioGrid({
  items,
  filters,
  filterLabel,
  flagshipLabel,
}: {
  items: PortfolioItem[];
  filters: Filter[];
  filterLabel: string;
  flagshipLabel: string;
}) {
  const [active, setActive] = useState<Filter["id"]>("all");
  const reduce = useReducedMotion();
  const visible = active === "all" ? items : items.filter((i) => i.category === active);

  return (
    <>
      <div role="group" aria-label={filterLabel} className="mt-12 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={active === f.id}
            onClick={() => setActive(f.id)}
            className={`h-11 rounded-[var(--radius-button)] px-5 text-sm font-semibold transition-all duration-200 ${
              active === f.id
                ? "bg-gradient-button text-white shadow-glow-blue"
                : "border border-line bg-white text-ink-secondary shadow-soft hover:-translate-y-0.5 hover:border-primary/50 hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.ul layout={!reduce} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => {
            const style = categoryStyle[p.category];
            return (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className={p.flagship ? "sm:col-span-2 lg:col-span-3" : undefined}
              >
                {p.flagship ? (
                  <FlagshipCard item={p} flagshipLabel={flagshipLabel} />
                ) : (
                  <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                    <div className="relative aspect-[3/2] overflow-hidden bg-bg">
                      <Cover item={p} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                      <span
                        className={`absolute top-4 start-4 rounded-full px-3 py-1 text-xs font-bold shadow-sm ${style.badge}`}
                      >
                        {p.categoryLabel}
                      </span>
                      <div aria-hidden="true" className={`absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r ${style.bar}`} />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold text-ink">{p.title}</h3>
                      <p className="mt-2 flex-1 text-sm text-ink-muted">{p.description}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <li key={tag} className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${style.tag}`}>
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <ProjectLink item={p} className="mt-5" />
                    </div>
                  </article>
                )}
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
