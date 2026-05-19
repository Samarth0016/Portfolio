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
  { href: "/about", label: "About / Appendix" },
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
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ss-theme", next);
    } catch {
      /* storage may be unavailable; theme still applies for this session */
    }
    setTheme(next);
  }

  return (
    <header className="preprint-bar" role="banner">
      <div className="preprint-bar-inner">
        <div className="preprint-id">
          <span className="preprint-id-badge">arXiv</span>
          <span>arXiv:2026.0519v3&nbsp;&nbsp;{meta}</span>
        </div>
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
      </div>
    </header>
  );
}
