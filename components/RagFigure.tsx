"use client";

import { useState, useEffect } from "react";

type StageKey = "query" | "hyde" | "embed" | "retr" | "rrf" | "llm";

const STAGES: Record<StageKey, string> = {
  query:
    "Stage [1] — User query q. A natural-language question, a code snippet, a half-formed test spec, or a CT scan ID.",
  hyde:
    "Stage [2] — HyDE: ask the LLM to draft a hypothetical answer first, then embed THAT. Improves recall on under-specified queries.",
  embed:
    "Stage [2] — Dense embedding E(q). 768-d via a sentence-transformer; stored side-by-side with chunks in pgvector.",
  retr:
    "Stage [3] — Hybrid search. pgvector for semantic, BM25 for lexical / exact-match. Two ranked lists, both 20 deep.",
  rrf:
    "Stage [4] — Reciprocal-Rank Fusion (Eq. 1). Fuses both lists into one ordering; top-8 are passed to the LLM.",
  llm:
    "Stage [5] — Generation with citations. Streams tokens via SSE, each carrying a back-pointer to its source span.",
};

const DESKTOP_HINT = "hover any stage to inspect ↑";
const MOBILE_HINT = "tap any stage to inspect ↑";

export function RagFigure() {
  const [hint, setHint] = useState(DESKTOP_HINT);
  const [active, setActive] = useState<StageKey | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Detect touch capability once on mount
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  function opacity(k: StageKey) {
    if (active === null) return 1;
    return active === k ? 1 : 0.4;
  }

  function bind(k: StageKey) {
    return {
      onMouseEnter: () => {
        if (!isTouch) {
          setHint(STAGES[k]);
          setActive(k);
        }
      },
      onMouseLeave: () => {
        if (!isTouch) {
          setHint(DESKTOP_HINT);
          setActive(null);
        }
      },
      onTouchStart: (e: React.TouchEvent) => {
        e.preventDefault();
        setHint(STAGES[k]);
        setActive(k);
      },
      onTouchEnd: () => {
        // Keep the hint visible for 2s then reset
        setTimeout(() => {
          setHint(MOBILE_HINT);
          setActive(null);
        }, 2000);
      },
      style: { cursor: "pointer" } as React.CSSProperties,
    };
  }

  return (
    <svg
      viewBox="0 0 640 260"
      width="100%"
      style={{ maxWidth: 640 }}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hybrid retrieval-augmented generation pipeline"
    >
      <defs>
        <marker
          id="arr"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
        </marker>
        <pattern id="docpat" patternUnits="userSpaceOnUse" width="4" height="4">
          <line x1="0" y1="2" x2="4" y2="2" stroke="currentColor" strokeWidth="0.4" opacity="0.5" />
        </pattern>
      </defs>

      {/* Query */}
      <g className="rag-stage" {...bind("query")}>
        <rect x="10" y="105" width="80" height="50" fill="none" stroke="currentColor" strokeWidth="0.7" opacity={opacity("query")} />
        <text x="50" y="128" textAnchor="middle" fontFamily="Crimson Pro, serif" fontSize="13" fontStyle="italic" fill="currentColor">query q</text>
        <text x="50" y="143" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">input</text>
      </g>
      <line x1="90" y1="130" x2="125" y2="130" stroke="currentColor" strokeWidth="0.7" markerEnd="url(#arr)" />

      {/* HyDE */}
      <g className="rag-stage" {...bind("hyde")}>
        <rect x="130" y="80" width="100" height="40" fill="none" stroke="currentColor" strokeWidth="0.7" opacity={opacity("hyde")} />
        <text x="180" y="98" textAnchor="middle" fontFamily="Crimson Pro, serif" fontSize="12" fill="currentColor">HyDE</text>
        <text x="180" y="112" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">hypoth. doc</text>
      </g>
      {/* Embedding */}
      <g className="rag-stage" {...bind("embed")}>
        <rect x="130" y="140" width="100" height="40" fill="none" stroke="currentColor" strokeWidth="0.7" opacity={opacity("embed")} />
        <text x="180" y="158" textAnchor="middle" fontFamily="Crimson Pro, serif" fontSize="12" fontStyle="italic" fill="currentColor">E(q)</text>
        <text x="180" y="172" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">dense vec</text>
      </g>
      <line x1="230" y1="100" x2="270" y2="120" stroke="currentColor" strokeWidth="0.7" markerEnd="url(#arr)" />
      <line x1="230" y1="160" x2="270" y2="140" stroke="currentColor" strokeWidth="0.7" markerEnd="url(#arr)" />

      {/* Hybrid Search */}
      <g className="rag-stage" {...bind("retr")}>
        <rect x="275" y="80" width="120" height="100" fill="url(#docpat)" stroke="currentColor" strokeWidth="0.7" opacity={opacity("retr")} />
        <text x="335" y="105" textAnchor="middle" fontFamily="Crimson Pro, serif" fontSize="13" fontWeight="600" fill="currentColor">Hybrid Search</text>
        <line x1="290" y1="115" x2="380" y2="115" stroke="currentColor" strokeWidth="0.3" opacity="0.5" />
        <text x="335" y="132" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">pgvector</text>
        <text x="335" y="148" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">+ BM25</text>
        <text x="335" y="166" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor" opacity="0.6">top-k chunks</text>
      </g>
      <line x1="395" y1="130" x2="430" y2="130" stroke="currentColor" strokeWidth="0.7" markerEnd="url(#arr)" />

      {/* RRF */}
      <g className="rag-stage" {...bind("rrf")}>
        <rect x="435" y="105" width="80" height="50" fill="none" stroke="currentColor" strokeWidth="0.7" opacity={opacity("rrf")} />
        <text x="475" y="128" textAnchor="middle" fontFamily="Crimson Pro, serif" fontSize="13" fill="currentColor">RRF</text>
        <text x="475" y="143" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">fusion</text>
      </g>
      <line x1="515" y1="130" x2="550" y2="130" stroke="currentColor" strokeWidth="0.7" markerEnd="url(#arr)" />

      {/* LLM */}
      <g className="rag-stage" {...bind("llm")}>
        <rect x="555" y="105" width="80" height="50" fill="none" stroke="currentColor" strokeWidth="0.7" opacity={opacity("llm")} />
        <text x="595" y="123" textAnchor="middle" fontFamily="Crimson Pro, serif" fontSize="13" fontWeight="600" fill="currentColor">LLM</text>
        <text x="595" y="138" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">+ citations</text>
        <text x="595" y="150" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.6">SSE stream</text>
      </g>

      {/* Stage labels */}
      <text x="50" y="78" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.55">[1]</text>
      <text x="180" y="50" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.55">[2]</text>
      <text x="335" y="50" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.55">[3]</text>
      <text x="475" y="78" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.55">[4]</text>
      <text x="595" y="78" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.55">[5]</text>

      {/* Hint line */}
      <text x="320" y="240" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor" opacity="0.55">
        {isTouch ? MOBILE_HINT : hint}
      </text>
    </svg>
  );
}
