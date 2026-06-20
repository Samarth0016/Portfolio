"use client";

import { useState } from "react";

export function MobileToc() {
  const [open, setOpen] = useState(false);

  const items = [
    { num: "1", label: "Who I Am & What I Build", href: "#sec-1" },
    { num: "2", label: "Current Work at AI-Studio", href: "#sec-2" },
    { num: "3", label: "Methods I Reach For", href: "#sec-3" },
    { num: "4", label: "Results at a Glance", href: "#sec-4" },
    { num: "5", label: "What I'm Looking For", href: "#sec-5" },
    { num: "A", label: "Project Catalogue", href: "/projects" },
    { num: "B", label: "About · Contact", href: "/about" },
  ];

  function close() {
    setOpen(false);
  }

  return (
    <>
      <button
        className="toc-pill"
        aria-label="Open table of contents"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        type="button"
      >
        ≡ Contents
      </button>

      <div
        className={open ? "toc-overlay open" : "toc-overlay"}
        role="dialog"
        aria-modal="true"
        aria-label="Table of contents"
        aria-hidden={!open}
      >
        <div className="toc-overlay-backdrop" onClick={close} />
        <div className="toc-overlay-panel">
          <div className="toc-overlay-label">Contents</div>
          <ol>
            {items.map(({ num, label, href }) => (
              <li key={num}>
                <a href={href} onClick={close}>
                  <span className="toc-num">{num}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
}
