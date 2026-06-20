"use client";

import { useEffect, useRef } from "react";

/**
 * Shows a floating card with the full reference text
 * when hovering over an inline citation like [1].
 */
export function CiteHoverCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const cites = document.querySelectorAll<HTMLElement>(".cite");
    if (cites.length === 0) return;

    function show(e: Event) {
      const cite = e.currentTarget as HTMLElement;
      const anchor = cite.querySelector<HTMLAnchorElement>('a[href^="#ref-"]');
      if (!anchor || !card) return;

      const href = anchor.getAttribute("href")!;
      const refEl = document.querySelector<HTMLElement>(href);
      if (!refEl) return;

      card.innerHTML = refEl.innerHTML;
      card.style.display = "block";

      const rect = cite.getBoundingClientRect();
      const cardWidth = Math.min(340, window.innerWidth - 24);
      let left = rect.left + rect.width / 2 - cardWidth / 2;
      left = Math.max(12, Math.min(left, window.innerWidth - cardWidth - 12));

      const spaceBelow = window.innerHeight - rect.bottom;
      if (spaceBelow < 200) {
        card.style.top = "auto";
        card.style.bottom = `${window.innerHeight - rect.top + 8}px`;
      } else {
        card.style.bottom = "auto";
        card.style.top = `${rect.bottom + 8}px`;
      }
      card.style.left = `${left}px`;
      card.style.maxWidth = `${cardWidth}px`;
    }

    function hide(e: Event) {
      const related = (e as MouseEvent).relatedTarget as HTMLElement | null;
      if (related?.closest(".cite-hover-card")) return;
      if (card) card.style.display = "none";
    }

    function hideFromCard(e: Event) {
      const related = (e as MouseEvent).relatedTarget as HTMLElement | null;
      if (related?.closest(".cite")) return;
      if (card) card.style.display = "none";
    }

    cites.forEach((cite) => {
      cite.addEventListener("mouseenter", show);
      cite.addEventListener("mouseleave", hide);
    });
    card.addEventListener("mouseleave", hideFromCard);

    return () => {
      cites.forEach((cite) => {
        cite.removeEventListener("mouseenter", show);
        cite.removeEventListener("mouseleave", hide);
      });
      card.removeEventListener("mouseleave", hideFromCard);
    };
  }, []);

  return <div ref={cardRef} className="cite-hover-card" aria-hidden="true" />;
}
