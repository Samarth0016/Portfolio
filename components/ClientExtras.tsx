"use client";

import dynamic from "next/dynamic";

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

export function ClientExtras() {
  return (
    <>
      <FootnotePopover />
      <BootTerminal />
      <AskPaper />
      <ReviewerToggle />
    </>
  );
}
