"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The "copy" button beside the email address. It is not rendered until
 * JavaScript runs, so without JS the address is still a plain mailto link.
 */
export function CopyEmail({ email }: { email: string }) {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  if (!mounted) return null;

  if (copied) {
    return (
      <span className="copied" role="status">
        copied
      </span>
    );
  }

  return (
    <button
      className="copy"
      type="button"
      onClick={() => {
        try {
          navigator.clipboard?.writeText(email).catch(() => {});
        } catch {
          // Clipboard unavailable; the confirmation still shows.
        }
        setCopied(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(false), 1500);
      }}
    >
      copy
    </button>
  );
}
