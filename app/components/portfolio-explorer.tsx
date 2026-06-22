"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import { type Locale, type PortfolioWork, copy, localizedPath } from "@/app/lib/content";

type PortfolioExplorerProps = {
  locale: Locale;
  works: PortfolioWork[];
};

export function PortfolioExplorer({ locale, works }: PortfolioExplorerProps) {
  const labels = copy[locale].pages.portfolio.filters;
  const [filter, setFilter] = useState<string>(labels[0]);
  const [active, setActive] = useState<PortfolioWork | null>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const filteredWorks = useMemo(() => {
    if (filter === labels[0]) return works;
    return works.filter((work) => work.type === filter);
  }, [filter, labels, works]);

  const activeIndex = active ? works.findIndex((work) => work.slug === active.slug) : -1;

  const move = useCallback((direction: 1 | -1) => {
    if (activeIndex < 0) return;
    const next = (activeIndex + direction + works.length) % works.length;
    setActive(works[next]);
  }, [activeIndex, works]);

  useEffect(() => {
    if (!active) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active, move]);

  return (
    <>
      <div className="filter-row" role="list" aria-label="Portfolio filters">
        {labels.map((label) => (
          <button
            aria-pressed={filter === label}
            className={filter === label ? "is-active" : ""}
            key={label}
            type="button"
            onClick={() => setFilter(label)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="masonry-grid">
        {filteredWorks.map((work, index) => (
          <article className="work-card" key={work.slug}>
            <button
              className="image-button"
              type="button"
              aria-label={`${work.title[locale]} lightbox`}
              onClick={() => setActive(work)}
            >
              <Image
                alt={work.hero.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 768px) 100vw, 33vw"
                src={work.hero.src}
              />
            </button>
            <div>
              <p>{work.type}</p>
              <h2>{work.title[locale]}</h2>
              <span>{work.location}</span>
              <Link href={localizedPath(locale, `/portfolio/${work.slug}`)}>
                {locale === "en" ? "Open case study" : "Xem case study"}
              </Link>
            </div>
          </article>
        ))}
      </div>

      {active ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={active.title[locale]}
          onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
          onTouchEnd={(event) => {
            if (touchStart === null) return;
            const delta = (event.changedTouches[0]?.clientX ?? touchStart) - touchStart;
            if (delta > 50) move(-1);
            if (delta < -50) move(1);
            setTouchStart(null);
          }}
        >
          <button className="lightbox-close" type="button" aria-label="Close lightbox" onClick={() => setActive(null)}>
            Close
          </button>
          <button className="lightbox-nav prev" type="button" aria-label="Previous image" onClick={() => move(-1)}>
            Prev
          </button>
          <Image alt={active.hero.alt} fill sizes="100vw" src={active.hero.src} />
          <button className="lightbox-nav next" type="button" aria-label="Next image" onClick={() => move(1)}>
            Next
          </button>
          <div className="lightbox-caption">
            <p>{active.type}</p>
            <h2>{active.title[locale]}</h2>
          </div>
        </div>
      ) : null}
    </>
  );
}
