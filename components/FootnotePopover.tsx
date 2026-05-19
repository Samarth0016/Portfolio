"use client";

import { useEffect } from "react";

/**
 * Mounts global hover listeners that show a popover with the footnote
 * text whenever a <span class="fn" data-fn="..."> is hovered.
 */
export function FootnotePopover() {
  useEffect(() => {
    let popover: HTMLDivElement | null = null;

    function hide() {
      popover?.classList.remove("visible");
    }
    function ensure() {
      if (!popover) {
        popover = document.createElement("div");
        popover.className = "footnote-popover";
        document.body.appendChild(popover);
      }
      return popover;
    }

    function onOver(e: MouseEvent) {
      const target = e.target as Element | null;
      const fn = target?.closest<HTMLElement>(".fn");
      if (!fn) return;
      const el = ensure();
      el.textContent = fn.dataset.fn ?? "";
      el.setAttribute("data-num", (fn.textContent ?? "").trim());
      const rect = fn.getBoundingClientRect();
      const px = Math.min(window.innerWidth - 300, rect.left + window.scrollX);
      el.style.left = px + "px";
      el.style.top = rect.bottom + window.scrollY + 8 + "px";
      el.classList.add("visible");
    }

    function onOut(e: MouseEvent) {
      const target = e.target as Element | null;
      const fn = target?.closest(".fn");
      if (fn) {
        setTimeout(() => {
          if (popover && !popover.matches(":hover")) hide();
        }, 120);
      }
    }

    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("scroll", hide, { passive: true });

    return () => {
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("scroll", hide);
      popover?.remove();
      popover = null;
    };
  }, []);

  return null;
}
