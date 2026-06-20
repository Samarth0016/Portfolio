"use client";

import { useEffect } from "react";

/**
 * Press J/K to jump between sections (Vim-style).
 * Shows a subtle toast with the section label.
 */
export function KeyboardNav() {
  useEffect(() => {
    const headings = Array.from(
      document.querySelectorAll<HTMLElement>("h2.sec[id]")
    );
    if (headings.length === 0) return;

    let toast: HTMLDivElement | null = null;
    let toastTimer: number | null = null;

    function showToast(text: string) {
      if (!toast) {
        toast = document.createElement("div");
        toast.className = "kbd-nav-toast";
        toast.setAttribute("aria-live", "polite");
        document.body.appendChild(toast);
      }
      toast.textContent = text;
      toast.classList.add("visible");
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => {
        toast?.classList.remove("visible");
      }, 1200);
    }

    function getCurrentIndex() {
      const scrollY = window.scrollY + 150;
      let idx = -1;
      for (let i = 0; i < headings.length; i++) {
        if (headings[i].offsetTop <= scrollY) idx = i;
      }
      return idx;
    }

    function onKey(e: KeyboardEvent) {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      )
        return;

      if (e.key !== "j" && e.key !== "k") return;
      e.preventDefault();

      const cur = getCurrentIndex();
      let next: number;

      if (e.key === "j") {
        next = Math.min(cur + 1, headings.length - 1);
        if (next === cur && cur === headings.length - 1) return;
      } else {
        if (cur <= 0) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          showToast("↑ Top");
          return;
        }
        next = cur - 1;
      }

      headings[next].scrollIntoView({ behavior: "smooth", block: "start" });

      const numSpan = headings[next].querySelector(".section-num");
      const num = numSpan?.textContent?.trim() || "";
      const rest = headings[next].textContent?.replace(num, "").trim() || "";
      showToast(`§${num} ${rest}`);
    }

    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
      if (toast) toast.remove();
      if (toastTimer) clearTimeout(toastTimer);
    };
  }, []);

  return null;
}
