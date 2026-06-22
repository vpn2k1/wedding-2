import Link from "next/link";

import { type Locale, copy, localizedPath } from "@/app/lib/content";

type SiteFooterProps = {
  locale: Locale;
};

export function SiteFooter({ locale }: SiteFooterProps) {
  const content = copy[locale];

  return (
    <footer className="site-footer">
      <div>
        <p className="section-kicker">{content.studio}</p>
        <h2>{content.pages.home.finalCta}</h2>
      </div>
      <div className="footer-links">
        <Link href={localizedPath(locale, "/contact")}>{content.cta}</Link>
        <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
        <a href={`tel:${content.contact.phone.replaceAll(" ", "")}`}>{content.contact.phone}</a>
      </div>
    </footer>
  );
}
