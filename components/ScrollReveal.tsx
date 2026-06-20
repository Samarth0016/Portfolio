"use client";

import { useEffect } from "react";

/**
 * Progressive-enhancement scroll reveal.
 * Tags curated block elements with `.reveal`, then flips them to
 * `.reveal-in` as they enter the viewport (with a small per-batch stagger).
 * If JS is disabled the content renders normally; if the user prefers
 * reduced motion we skip the effect entirely.
 */
const SELECTOR = [
  ".col-main > h2.sec",
  ".col-main > h3.subsec",
  ".col-main > h4.subsubsec",
  ".col-main > p",
  ".col-main > ul.paper-list",
  ".col-main > .figure",
  ".col-main > .equation",
  ".col-main > .codebox",
  ".col-main > table.paper-table",
  ".col-main > .abstract",
  ".col-main > .toc",
  ".col-main > .refs",
  /* projects page */
  ".col-main > .stack-badges",
  /* about page */
  ".col-main > .about-arxiv-label",
  ".col-main > .about-block",
  ".col-main > .about-avail",
].join(", ");

export function ScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduce) return;

    const els = Array.from(
      document.querySelectorAll<HTMLElement>(SELECTOR)
    );
    if (els.length === 0) return;

    els.forEach((el) => el.classList.add("reveal"));

    let batchTimer: number | null = null;
    let batch: HTMLElement[] = [];

    const flushBatch = () => {
      batch
        .sort(
          (a, b) =>
            a.getBoundingClientRect().top - b.getBoundingClientRect().top
        )
        .forEach((el, i) => {
          el.style.transitionDelay = `${Math.min(i * 70, 350)}ms`;
          el.classList.add("reveal-in");
        });
      batch = [];
      batchTimer = null;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          batch.push(el);
          if (batchTimer === null) {
            batchTimer = window.setTimeout(flushBatch, 30);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    els.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      if (batchTimer !== null) window.clearTimeout(batchTimer);
      els.forEach((el) => {
        el.classList.remove("reveal", "reveal-in");
        el.style.transitionDelay = "";
      });
    };
  }, []);

  return null;
}
