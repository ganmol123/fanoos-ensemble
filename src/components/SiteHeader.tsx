"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS, PHONE_NAV_ORDER, SOCIAL_LINKS, type NavLink } from "@/data/site";
import s from "./SiteHeader.module.css";

// Pages whose phone header runs wider than the 810px default on live (see the CSS).
const PHONE_BREAKPOINT_BY_ROUTE: Record<string, string> = { "/news-press": "864", "/videos": "868" };

// Fixed top: 30px social-icon bar, then the 64px nav. On phones the links collapse
// into a hamburger menu that expands the nav downwards.
export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const bp = PHONE_BREAKPOINT_BY_ROUTE[pathname.replace(/\/$/, "")];

  const isActive = (l: NavLink) =>
    !l.href.includes("#") && (l.href === "/" ? pathname === "/" : pathname.startsWith(l.href));

  const renderLink = (l: NavLink) => {
    const cls = isActive(l) ? `${s.link} ${s.active}` : s.link;
    const close = () => setOpen(false);
    // Hash links are plain anchors so the browser handles the scroll offset.
    return l.href.includes("#") ? (
      <a key={l.label} href={l.href} className={cls} onClick={close}>
        {l.label}
      </a>
    ) : (
      <Link key={l.label} href={l.href} className={cls} onClick={close}>
        {l.label}
      </Link>
    );
  };

  const phoneLinks = PHONE_NAV_ORDER.map((label) => NAV_LINKS.find((l) => l.label === label)!);

  return (
    <>
      <div className={s.social} data-bp={bp}>
        <div className={s.socialIcons}>
          {SOCIAL_LINKS.map((sl) => (
            <a key={sl.name} href={sl.href} aria-label={sl.name} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={sl.icon} alt="" width={sl.w} height={sl.h} />
            </a>
          ))}
        </div>
      </div>
      <nav className={s.nav} data-bp={bp} data-open={open || undefined}>
        <div className={s.bar}>
          <Link href="/" className={s.logo} aria-label="Fanoos Ensemble home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo.jpeg" alt="" width={39} height={39} />
          </Link>
          <div className={s.links}>{NAV_LINKS.map(renderLink)}</div>
          <button
            type="button"
            className={s.burger}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span className={s.barTop} />
            <span className={s.barMid} />
            <span className={s.barBottom} />
          </button>
        </div>
        <div className={s.menu}>{phoneLinks.map(renderLink)}</div>
      </nav>
    </>
  );
}
