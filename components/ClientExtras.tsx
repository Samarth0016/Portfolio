"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { CustomCursor } from "./CustomCursor";
import { TocTracker } from "./TocTracker";
import { CiteHoverCard } from "./CiteHoverCard";
import { KeyboardNav } from "./KeyboardNav";

const BootTerminal = dynamic(
  () => import("./BootTerminal").then((m) => m.BootTerminal),
  { ssr: false }
);
const AskPaper = dynamic(
  () => import("./AskPaper").then((m) => m.AskPaper),
  { ssr: false }
);
const ReviewerToggle = dynamic(
  () => import("./ReviewerToggle").then((m) => m.ReviewerToggle),
  { ssr: false }
);
const FootnotePopover = dynamic(
  () => import("./FootnotePopover").then((m) => m.FootnotePopover),
  { ssr: false }
);

/** Mounts a 2px reading-progress bar at the top of the page. */
function ReadingProgress() {
  useEffect(() => {
    const bar = document.createElement("div");
    bar.id = "reading-bar";
    bar.setAttribute("aria-hidden", "true");
    document.body.prepend(bar);

    function onScroll() {
      const scrolled = window.scrollY;
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = total > 0 ? `${(scrolled / total) * 100}%` : "0%";
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      bar.remove();
    };
  }, []);

  return null;
}

export function ClientExtras() {
  return (
    <>
      <ReadingProgress />
      <ScrollReveal />
      <CustomCursor />
      <TocTracker />
      <CiteHoverCard />
      <KeyboardNav />
      <FootnotePopover />
      <BootTerminal />
      <AskPaper />
      <ReviewerToggle />
    </>
  );
}
