// Site-wide settings: name, address, links and menus.
// Change something here and it updates on every page.

export const SITE = {
  name: "Atiku 2027",
  // Used for canonical URLs, share links, the sitemap and social preview images.
  // Set NEXT_PUBLIC_SITE_URL for each deployment; this is the fallback.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://atiku2027.ng",
  description:
    "Atiku Abubakar is in the race to win on 16 January 2027. Join the WhatsApp community for rally dates and updates.",
};

export const LINKS = {
  whatsapp: "https://chat.whatsapp.com/REPLACE_WITH_INVITE",
  facebook: "https://www.facebook.com/atiku",
  instagram: "https://www.instagram.com/atiku",
  x: "https://x.com/atiku",
  tiktok: "https://www.tiktok.com/@atiku",
  privacy: "/privacy",
  contact: "/contact",
};

// prefetch: false stops Next.js loading a page ahead of a click; use it for pages that do not exist yet.
export type NavItem = { href: string; label: string; desktopOnly?: boolean; prefetch?: false };

// Header menu. desktopOnly items are hidden on phones to leave room for the WhatsApp button.
export const MAIN_NAV: NavItem[] = [
  { href: "/#words", label: "In his words", desktopOnly: true },
  { href: "/articles", label: "Articles" },
  { href: "/#join", label: "Join", desktopOnly: true },
];

export const FOOTER_NAV: NavItem[] = [
  { href: "/#words", label: "In his words" },
  { href: "/#join", label: "Join" },
  { href: "/articles", label: "Articles" },
  // No privacy or contact page yet. Remove prefetch: false once they exist.
  { href: LINKS.privacy, label: "Privacy", prefetch: false },
  { href: LINKS.contact, label: "Contact", prefetch: false },
];

export const LEGAL =
  'Footage: Atiku Abubakar official channels. Music: "Five Armies" by Kevin MacLeod (incompetech.com), CC BY 4.0. Article images: Nigerian News.';

export function absoluteUrl(path: string) {
  return new URL(path, SITE.url).toString();
}
