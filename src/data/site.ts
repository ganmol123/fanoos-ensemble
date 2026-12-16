// Site-wide content: navigation, social links, contact details, form endpoint.

export const SITE_TITLE = "Fanoos Ensemble";
export const SITE_DESCRIPTION =
  "Fanoos Ensemble - A family of passionate musicians who are redefining Afghan music by blending traditions with western flair to showcase a unique perspective on Afghanistan and the country’s rich cultural heritage.";

export type NavLink = { label: string; href: string };

// Desktop/tablet order. Hash links point at anchors on the Home page.
export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "The Ensemble", href: "/the-ensemble" },
  { label: "Workshops", href: "/workshops" },
  { label: "Concerts", href: "/#tours-concerts" },
  { label: "Recordings", href: "/#albums" },
  { label: "News & Press", href: "/news-press" },
  { label: "Videos", href: "/videos" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/#contactt" },
];

// The phone menu on the live site lists Concerts second.
export const PHONE_NAV_ORDER = [
  "Home",
  "Concerts",
  "The Ensemble",
  "Workshops",
  "Recordings",
  "News & Press",
  "Videos",
  "Gallery",
  "Contact",
];

export type SocialLink = { name: string; href: string; icon: string; w: number; h: number };

// Left-to-right order in the top bar.
export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Spotify", href: "https://open.spotify.com/artist/7aZXDvMUZRptYu7t6AZsqF?si=SgMSHzxcRTSbIOYAAsEE0A", icon: "/images/icons/spotify.png", w: 15, h: 15 },
  { name: "Facebook", href: "https://m.facebook.com/fanoosensemble/", icon: "/images/icons/facebook.png", w: 15, h: 15 },
  { name: "YouTube", href: "https://m.youtube.com/@fanoosensemble", icon: "/images/icons/youtube.png", w: 19, h: 13 },
  { name: "X", href: "https://x.com/fanoosensemble", icon: "/images/icons/x.png", w: 14, h: 14 },
  { name: "TikTok", href: "https://www.tiktok.com/@fanoosensemble", icon: "/images/icons/tiktok.jpg", w: 14, h: 14 },
  { name: "Instagram", href: "https://www.instagram.com/fanoosensemble/", icon: "/images/icons/instagram.jpg", w: 15, h: 15 },
];

export const ALBUM_URL = "https://distrokid.com/hyperfollow/fanoosensemble/echoes-of-afghanistan";

/**
 * Where the contact form POSTs (JSON). The live Framer site posts to Framer's own
 * forms API, which stops working once Framer is cancelled. Set this to the
 * Formspree endpoint, e.g. "https://formspree.io/f/<FORM_ID>", before cutover.
 * Override at build time with NEXT_PUBLIC_CONTACT_ENDPOINT.
 */
export const CONTACT_FORM_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";
