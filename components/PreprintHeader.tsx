"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Props = {
  /** Trailing string shown after the arXiv id, e.g. "[cs.AI]  19 May 2026" */
  meta: string;
};

const NAV = [
  { href: "/", label: "Abstract" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About / Contact Me" },
] as const;

export function PreprintHeader({ meta }: Props) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const t = (document.documentElement.getAttribute("data-theme") ?? "light") as
      | "light"
      | "dark";
    setTheme(t);
  }, []);

  function toggleTheme() {
    const html = document.documentElement;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reduce) html.classList.add("theme-transition");

    const next = theme === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ss-theme", next);
    } catch {
      /* storage may be unavailable; theme still applies for this session */
    }
    setTheme(next);

    if (!reduce) {
      setTimeout(() => html.classList.remove("theme-transition"), 450);
    }
  }

  return (
    <>
      {/* ── Preprint header bar ── */}
      <header className="preprint-bar" role="banner">
        <div className="preprint-bar-inner">
          {/* Desktop: arXiv identifier */}
          <div className="preprint-id">
            <span className="preprint-id-badge">arXiv</span>
            <span>arXiv:2026.0519v3&nbsp;&nbsp;{meta}</span>
          </div>

          {/* Mobile: brand name (≤768px) */}
          <span className="mobile-brand">S. Suthar · Portfolio</span>

          {/* Desktop: nav links + theme toggle */}
          <nav className="preprint-nav" aria-label="Primary">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? "active" : undefined}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
            <button
              className="theme-toggle"
              aria-label="Toggle theme"
              onClick={toggleTheme}
              type="button"
            >
              {theme === "dark" ? "☼ LIGHT" : "☾ DARK"}
            </button>
          </nav>

          {/* Mobile: theme toggle (≤768px) */}
          <button
            className="mobile-theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            type="button"
          >
            {theme === "dark" ? "☼" : "☾"}
          </button>
        </div>
      </header>

      {/* ── Mobile bottom tab bar — CSS shows only at ≤768px ── */}
      <nav className="mobile-tab-bar" aria-label="Mobile navigation">
        <div className="mobile-tab-bar-inner">
          {([
            { href: "/", label: "Home" },
            { href: "/projects", label: "Projects" },
            { href: "/about", label: "About" },
          ] as const).map(({ href, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname?.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={active ? "active" : undefined}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
