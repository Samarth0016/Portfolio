"use client";

import { useRef, useState } from "react";

type Props = {
  /** Plain text version of the BibTeX entry that gets copied. */
  plain: string;
  /** Styled JSX version rendered inside the card. */
  children: React.ReactNode;
};

export function BibtexCopy({ plain, children }: Props) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard may be unavailable; ignore */
    }
  }

  return (
    <div className="bibtex-card">
      <button
        className={`copy-btn${copied ? " copied" : ""}`}
        onClick={copy}
        type="button"
        aria-live="polite"
      >
        {copied ? "✓ COPIED" : "COPY"}
      </button>
      <pre className="bib-text">{children}</pre>
    </div>
  );
}
