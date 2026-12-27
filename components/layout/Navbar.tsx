"use client";

import { Menu, X, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { navItems, type NavItem } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";

const hrefFor = (item: NavItem) => ({ pathname: "/" as const, hash: item === "home" ? "top" : item });

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item for the section currently in view
  useEffect(() => {
    if (!isHome) return;
    const ids = ["hero", ...navItems.filter((i) => i !== "home"), "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === "hero" ? "home" : entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open || !isHome;

  return (
    <header className={`main-header ${solid ? "is-solid" : ""}`}>
      <Container className="header-inner">
        <Link href="/#top" aria-label={t("logoLabel")} className="shrink-0 rounded-lg" onClick={() => setOpen(false)}>
          <Logo size={36} priority />
        </Link>

        <nav aria-label={t("primary")} className="hidden lg:block">
          <ul className="main-links">
            {navItems.map((item) => {
              const isActive = isHome && active === item;
              return (
                <li key={item}>
                  <Link
                    href={hrefFor(item)}
                    aria-current={isActive ? "true" : undefined}
                    className="main-link"
                  >
                    {t(item)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="header-actions">
          <LanguageSwitcher onSwitch={() => setOpen(false)} />
          <span className="desktop-book">
            <Link href={{ pathname: "/", query: { service: "demo" }, hash: "contact" }} className="book">
              {t("demo")} <ArrowUpRight size={17} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          </span>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-button)] text-white hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {/* Always rendered so it can open and close with CSS alone; `inert` keeps it out of reach while closed */}
      <nav
        id="mobile-menu"
        aria-label={t("primary")}
        inert={!open}
        className={`grid bg-bg transition-opacity duration-150 lg:hidden ${
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-border/60">
            <Container className="py-4">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item}>
                    <Link
                      href={hrefFor(item)}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-medium text-text-secondary hover:bg-white/5 hover:text-white"
                    >
                      {t(item)}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={{ pathname: "/", query: { service: "demo" }, hash: "contact" }}
                onClick={() => setOpen(false)}
                className={buttonClasses({ size: "lg", className: "mt-4 w-full" })}
              >
                {t("demo")} <ArrowUpRight size={17} aria-hidden="true" className="rtl:-scale-x-100" />
              </Link>
            </Container>
          </div>
        </div>
      </nav>
    </header>
  );
}
