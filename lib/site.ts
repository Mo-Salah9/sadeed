/**
 * Site-wide configuration. Update contact details and social links here.
 * Text that is shown to users lives in /messages/*.json instead.
 */
/** Social networks the site has an icon for (see components/ui/SocialIcon.tsx). */
export type SocialId = "linkedin" | "instagram" | "youtube" | "x";

export const siteConfig = {
  // Set NEXT_PUBLIC_SITE_URL in production (used for canonical URLs, OG tags, sitemap).
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sadeedstudio.com").replace(/\/$/, ""),
  email: "info@sadeedstudio.com",
  phoneDisplay: "+962 78 134 8260",
  phoneHref: "+962781348260",
  // Add only accounts that exist, e.g. { id: "instagram", label: "Instagram", href: "https://www.instagram.com/..." }.
  // While the list is empty, the "Follow us" icons are hidden.
  socials: [] as { id: SocialId; label: string; href: string }[],
};

/** In-page section anchors. */
export const sectionIds = ["hplc", "solutions", "why", "portfolio", "process", "about", "sectors", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

/** Primary navigation (keys map to `nav.*` messages; `home` scrolls to the top). */
export const navItems = ["home", "hplc", "solutions", "portfolio", "about"] as const;
export type NavItem = (typeof navItems)[number];
