/** Set the public URL and mailbox independently when their DNS records are ready. */
export type SocialId = "linkedin" | "instagram" | "youtube" | "x";

export const siteConfig = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://xrstep.com").replace(/\/$/, ""),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@xrstep.com",
  phoneDisplay: "+962 78 134 8260",
  phoneHref: "+962781348260",
  socials: [
    { id: "linkedin", label: "XRStep on LinkedIn", href: "https://www.linkedin.com/company/xrstep/" },
  ] satisfies { id: SocialId; label: string; href: string }[],
};

export const navItems = ["home", "portfolio", "solutions", "about"] as const;
export type NavItem = (typeof navItems)[number];
