"use client";

import { useEffect } from "react";

/**
 * Highlights the current section in the desktop TOC
 * as the user scrolls through the page.
 */
export function TocTracker() {
  useEffect(() => {
    const toc = document.querySelector(".toc ol");
    if (!toc) return;

    const tocAnchors = Array.from(
      toc.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')
    );
    if (tocAnchors.length === 0) return;

    const sectionIds = tocAnchors.map(
      (a) => a.getAttribute("href")!.slice(1)
    );
    const headings = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const tocItems = tocAnchors.map((a) => a.closest("li")!);

    function update() {
      const scrollY = window.scrollY + 120;
      let activeIdx = -1;

      for (let i = 0; i < headings.length; i++) {
        if (headings[i].offsetTop <= scrollY) {
          activeIdx = i;
        }
      }

      tocItems.forEach((li, i) => {
        li.classList.toggle("toc-active", i === activeIdx);
      });
    }

    window.addEventListener("scroll", update, { passive: true });
    update();

    return () => window.removeEventListener("scroll", update);
  }, []);

  return null;
}
