"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { ThemeToggle } from "@/app/components/theme-toggle";
import { type Locale, copy, localizedPath } from "@/app/lib/content";

type SiteHeaderProps = {
  locale: Locale;
};

export function SiteHeader({ locale }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const content = copy[locale];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const localeHrefs = useMemo(() => {
    const withoutLocale = pathname.replace(/^\/(en|vi)/, "") || "/";
    return {
      en: localizedPath("en", withoutLocale),
      vi: localizedPath("vi", withoutLocale),
    } satisfies Record<Locale, string>;
  }, [pathname]);
  const primaryNav = content.nav;

  return (
    <header className={`site-header ${scrolled || open ? "is-solid" : ""}`}>
      <Link className="brand-lockup" href={localizedPath(locale)} aria-label={`${content.brand} home`}>
        <span className="brand-the">THE</span>
        <strong>{content.brand}</strong>
        <small>{content.studio}</small>
      </Link>

      <nav className="desktop-nav" aria-label="Primary navigation">
        {primaryNav.map(([label, href]) => (
          <Link key={href} href={localizedPath(locale, href)}>
            {label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <div className="utility-actions" aria-label="Display preferences">
          <div className="language-switch" aria-label="Language">
            {(["en", "vi"] as const).map((item) => (
              <Link
                key={item}
                className={`language-option ${item === locale ? "is-active" : ""}`}
                href={localeHrefs[item]}
                aria-current={item === locale ? "true" : undefined}
              >
                {item.toUpperCase()}
              </Link>
            ))}
          </div>
          <ThemeToggle />
        </div>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-menu ${open ? "is-open" : ""}`} id="mobile-menu">
        <nav aria-label="Mobile navigation">
          {content.nav.map(([label, href]) => (
            <Link key={href} href={localizedPath(locale, href)} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link href={localizedPath(locale, "/contact")} onClick={() => setOpen(false)}>
            {content.cta}
          </Link>
          <div className="mobile-preferences" aria-label="Display preferences">
            <div className="language-switch" aria-label="Language">
              {(["en", "vi"] as const).map((item) => (
                <Link
                  key={item}
                  className={`language-option ${item === locale ? "is-active" : ""}`}
                  href={localeHrefs[item]}
                  aria-current={item === locale ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.toUpperCase()}
                </Link>
              ))}
            </div>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
