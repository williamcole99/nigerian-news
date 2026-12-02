// Site-wide settings: name, address, links and menus.
// Change something here and it updates on every page.

export const SITE = {
  name: "Nigerian News",
  // Used for canonical URLs, share links, the sitemap and social preview images.
  // Set NEXT_PUBLIC_SITE_URL for each deployment; this is the fallback.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.nigeriannews.org",
  description: "Stories of peace, love, unity and culture from across Nigeria.",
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

// Header menu.
export const MAIN_NAV: NavItem[] = [
  { href: "/", label: "Latest" },
  { href: "/atiku", label: "Atiku" },
];

export const FOOTER_NAV: NavItem[] = [
  { href: "/", label: "Latest" },
  { href: "/atiku", label: "Atiku" },
  // No privacy or contact page yet. Remove prefetch: false once they exist.
  { href: LINKS.privacy, label: "Privacy", prefetch: false },
  { href: LINKS.contact, label: "Contact", prefetch: false },
];

export const LEGAL =
  'Footage: Atiku Abubakar official channels. Music: "Five Armies" by Kevin MacLeod (incompetech.com), CC BY 4.0. Images: Nigerian News.';

export function absoluteUrl(path: string) {
  return new URL(path, SITE.url).toString();
}
