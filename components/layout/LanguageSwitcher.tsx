"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher({ onSwitch }: { onSwitch?: () => void }) {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const other = locale === "ar" ? "en" : "ar";
  return (
    <Link
      href={pathname}
      locale={other}
      hrefLang={other}
      lang={other}
      title={t("switchLanguage")}
      onClick={(event) => {
        onSwitch?.();
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const { search, hash } = window.location;
        if (hash || search) {
          event.preventDefault();
          router.replace(pathname + search + hash, { locale: other });
        }
      }}
      className="language-link"
    >
      <Globe size={17} strokeWidth={1.7} aria-hidden="true" />
      <span>{t("otherLanguage")}</span>
    </Link>
  );
}
