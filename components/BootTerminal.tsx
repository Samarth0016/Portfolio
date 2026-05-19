"use client";

import { useEffect, useRef, useState } from "react";

type Line = [text: string, cls: "cmd" | "dim" | "ok" | "warn" | "ref", delay: number];

const LINES: Line[] = [
  ["$ pdflatex portfolio.tex", "cmd", 8],
  ["This is pdfTeX, Version 3.14159265-2.6-1.40.21 (TeX Live 2026)", "dim", 80],
  ["entering extended mode", "dim", 60],
  ["(./portfolio.tex", "dim", 40],
  ["  LaTeX2e <2025-04-26> patch level 1", "dim", 40],
  ["  L3 programming layer <2025-05-01>", "dim", 40],
  ["(/usr/share/texmf-dist/tex/latex/base/article.cls", "dim", 60],
  ["  Document Class: article 2024/06/15 v1.4n Standard LaTeX", "dim", 60],
  ["(./arxiv-preprint.sty)", "dim", 50],
  ["(./crimson-pro.sty)            ↳ font: Crimson Pro", "ref", 60],
  ["(./jetbrains-mono.sty)         ↳ font: JetBrains Mono", "ref", 60],
  ["(./pgvector.bib)               ↳ 4 entries loaded", "ref", 80],
  ["", "dim", 30],
  ["  ⮕ typesetting §1 Introduction ......................... [ok]", "ok", 120],
  ["  ⮕ typesetting §2 Current Research Programme ........... [ok]", "ok", 120],
  ["  ⮕ rasterising Figure 1 (RAG pipeline) ................. [ok]", "ok", 140],
  ["  ⮕ typesetting §3 Methods & Recurring Patterns ......... [ok]", "ok", 120],
  ["  ⮕ rendering Equation (1) RRF, Equation (2) confidence . [ok]", "ok", 140],
  ["  ⮕ typesetting §4 Results ............................. [ok]", "ok", 120],
  ["  ⮕ building Table 1 ................................... [ok]", "ok", 100],
  ["  ⮕ typesetting §5 Discussion .......................... [ok]", "ok", 120],
  ["  ⮕ resolving references .... [1] [2] [3] [4] ........... [ok]", "ok", 140],
  ["", "dim", 20],
  ["Underfull \\hbox (badness 3204) in paragraph at lines 142--144", "warn", 60],
  ["  → ignored. (the author overclaimed once; recruiter discretion advised.)", "warn", 60],
  ["", "dim", 30],
  ["Output written on portfolio.pdf (3 pages, 6 figures, 1 table).", "ok", 120],
  ["Transcript written on portfolio.log.", "dim", 40],
  ["$ open portfolio.pdf", "cmd", 200],
];

const BOOT_KEY = "ss-booted-v2";

export function BootTerminal() {
  const [visible, setVisible] = useState(true);
  const [gone, setGone] = useState(false);
  const [rendered, setRendered] = useState<Line[]>([]);
  const outRef = useRef<HTMLPreElement>(null);
  // Imperative finish trigger so click handler and effect can both call it
  // without racing each other through React state.
  const finishRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Per-effect cancellation flag. Each mount of the effect gets a fresh
    // closure, so Strict Mode's mount→cleanup→mount cycle won't short-circuit.
    let cancelled = false;
    let finished = false;

    let skipped = false;
    try {
      skipped = sessionStorage.getItem(BOOT_KEY) === "yes";
    } catch {
      /* sessionStorage may be unavailable; treat as not-yet-booted */
    }
    if (skipped) {
      setVisible(false);
      return;
    }

    // Reset state in case Strict Mode left anything behind.
    setRendered([]);
    setGone(false);

    let i = 0;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    function finish() {
      if (cancelled || finished) return;
      finished = true;
      try {
        sessionStorage.setItem(BOOT_KEY, "yes");
      } catch {
        /* ignore */
      }
      setGone(true);
      const t = setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, 700);
      timeouts.push(t);
    }
    finishRef.current = finish;

    function step() {
      if (cancelled || finished) return;
      if (i >= LINES.length) {
        const t = setTimeout(finish, 350);
        timeouts.push(t);
        return;
      }
      const line = LINES[i++];
      setRendered((prev) => [...prev, line]);
      requestAnimationFrame(() => {
        const parent = outRef.current?.parentElement;
        if (parent) parent.scrollTop = parent.scrollHeight;
      });
      const t = setTimeout(step, line[2]);
      timeouts.push(t);
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        finish();
      }
    }
    document.addEventListener("keydown", onKey);

    const initial = setTimeout(step, 80);
    timeouts.push(initial);

    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
      document.removeEventListener("keydown", onKey);
      finishRef.current = null;
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      id="boot-terminal"
      className={gone ? "gone" : undefined}
      onClick={() => finishRef.current?.()}
      role="dialog"
      aria-label="Document compilation"
    >
      <div className="boot-inner">
        <div className="boot-chrome">
          <span>~/portfolio · pdflatex portfolio.tex</span>
          <span className="dim">build · 2026.05.19 · 03:14:15 UTC</span>
        </div>
        <pre ref={outRef} id="boot-output">
          {rendered.map(([text, cls], idx) => (
            <span key={idx} className={cls}>
              {cls === "cmd" ? (
                <>
                  <span className="dim">samarth@arxiv $</span>{" "}
                  {text.replace(/^\$ /, "")}
                </>
              ) : (
                text
              )}
              {"\n"}
            </span>
          ))}
        </pre>
        <div className="skip">
          press <kbd>esc</kbd> or click to skip
        </div>
      </div>
    </div>
  );
}
