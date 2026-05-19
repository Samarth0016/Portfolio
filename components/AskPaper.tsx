"use client";

import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

type Turn = { q: string; a: string };

/**
 * Mocked "Ask this paper" — same UI as the original RAG demo, but answers
 * come from a small keyword-routed lookup table rather than a live LLM.
 * Each answer ends with a §section tag so the citation badges still render.
 */

const EXAMPLES = [
  "What's the headline result of Kidnex?",
  "Why does Kneen use pgvector instead of a dedicated vector DB?",
  "What kind of role is Samarth looking for?",
  "How does the pothole measurement pipeline work?",
] as const;

type Rule = {
  match: RegExp;
  answer: string;
};

const RULES: Rule[] = [
  {
    match: /(kidnex|renal|kidney|ct|classifier|resnet)/i,
    answer:
      "Kidnex is a 4-class renal-CT triage classifier (Normal, Cyst, Tumor, Stone) — a fine-tuned ResNet-50 reaching 96.4% top-1 accuracy, with the residual error sitting almost entirely on the cyst↔tumour boundary, which is exactly where confidence-gated output earns its keep. [§A.2]",
  },
  {
    match: /(pgvector|vector db|postgres|single store)/i,
    answer:
      "Kneen uses one Postgres instance as both relational and vector store via the pgvector extension — the embedding and the row holding the chunk text share a primary key, so they cannot drift. Avoiding a separate vector DB removed an entire failure surface. [§A.1]",
  },
  {
    match: /(role|hiring|hire|job|career|looking for|recruit|opportunity)/i,
    answer:
      "Applied AI / ML Engineering roles, with a preference for teams shipping production-grade RAG, retrieval, or computer-vision systems in regulated or high-stakes domains — health, automotive, embedded. Available full-time from June 2026; internships and contract work immediately. [§5][§B.5]",
  },
  {
    match: /(pothole|csir|crri|opencv|monocular|measurement)/i,
    answer:
      "A classical OpenCV pipeline — CLAHE → bilateral filter → adaptive threshold → contour extraction — uses a known reference object to set pixel-to-mm scale, then converts the pothole contour area to cm². 8.7% MAPE on 120 hand-measured samples; the brief asked for under 15%. [§A.3]",
  },
  {
    match: /(rrf|reciprocal|rank fusion|k\s*=\s*60)/i,
    answer:
      "Reciprocal-Rank Fusion is RRF(d) = Σᵢ 1/(k + rankᵢ(d)) with k=60, taken from Cormack et al. SIGIR 2009. Property over magic constant: poorly-ranked-but-frequent documents survive, well-ranked-but-orphaned ones don't get blindly promoted. [§3.1]",
  },
  {
    match: /(hyde|hypothetical|under-?specified)/i,
    answer:
      "HyDE asks the LLM to draft a hypothetical answer to the query, embeds that draft, and uses the embedding for retrieval — the hallucinated text is discarded, only its vector is kept. It lifts recall on under-specified queries; Kneen routes through it conditionally. [§A.1]",
  },
  {
    match: /(citation|cited|streaming|sse|hallucinat)/i,
    answer:
      "Kneen's streaming API emits (token, source-anchor) tuples, not bare tokens. The frontend renders each token as a clickable footnote that scrolls the PDF to the highlighted span. It makes hallucinations visible — a missing anchor is a tell. [§3.3]",
  },
  {
    match: /(einfochips|ai.?studio|test.?case|embedded|firmware|arrow)/i,
    answer:
      "At eInfochips' AI-Studio (Arrow Electronics) since Jan 2026, building a RAG system that ingests datasheets, errata, and historical bug reports to emit candidate firmware test cases. The earlier website test-case RAG lifted engineer-accept rate by +34 pp. [§2.1][§B.2]",
  },
  {
    match: /(coverage|map|unasked|questions you haven)/i,
    answer:
      "Every chunk retrieval increments a counter; the map renders that counter as opacity in a chunk-grid. \"Questions You Haven't Asked Yet\" inverts the signal — the LLM summarises the bottom-decile chunks and proposes questions whose answers live there. Users want this more than the chat. [§A.1]",
  },
  {
    match: /(skill|stack|tech|tools|matrix|rate)/i,
    answer:
      "Self-rated 5/5 in Retrieval & RAG; 4/5 in Generative AI, Computer Vision, Backend (FastAPI/Flask/Postgres) and Algorithms; 3/5 in Deep Learning and Infra (Docker/Redis). The scale is intentionally coarse — under-promise, over-deliver. [§B.3]",
  },
  {
    match: /(contact|email|phone|reach|linkedin|github)/i,
    answer:
      "Email sutharsamarth16@gmail.com is the fastest channel; +91 91062 64107 by phone. GitHub at @Samarth0016, LinkedIn at samarth-suthar, LeetCode at samarth_suthar. Gujarat, India · UTC+05:30. [§B.5]",
  },
  {
    match: /(education|degree|college|university|cgpa|vsitr|kadi)/i,
    answer:
      "B.E. Computer Engineering at Vidush Somany Institute of Technology and Research, Kadi (2022–2026), CGPA 7.50/10. NPTEL Python for Data Science: 84%, top 2% nationally. [§B.1][§B.2]",
  },
  {
    match: /(thesis|theme|recurring|pattern|approach)/i,
    answer:
      "The recurring thesis across every project: LLMs are most useful when they're wrong least often, and they're wrong least often when they retrieve rather than recall. Three recurring methods — RRF, confidence-gated classification, and citations as first-class outputs — appear in every system. [§ABS][§3]",
  },
];

const FALLBACK_ANSWERS = [
  "Not in the paper — Samarth's contact card is in §B.5 if you'd like to ask him directly. [§B.5]",
  "The retrieved chunks don't cover that. The closest section is the discussion in §5 — and §B.5 has direct contact info if you want a real answer. [§5][§B.5]",
] as const;

function lookup(question: string): string {
  for (const rule of RULES) {
    if (rule.match.test(question)) return rule.answer;
  }
  return FALLBACK_ANSWERS[Math.floor(Math.random() * FALLBACK_ANSWERS.length)];
}

function renderCitations(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const re = /\[§([^\]]+)\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <span className="src" key={`src-${key++}`}>
        §{m[1]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function AskPaper() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pending, setPending] = useState(false);
  const [value, setValue] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasAsked = turns.length > 0;

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [turns, pending]);

  const ask = useCallback(async (q: string) => {
    if (!q.trim()) return;
    setPending(true);
    setTurns((prev) => [...prev, { q, a: "" }]);
    // Simulate retrieval latency so the typing indicator actually shows.
    const latency = 380 + Math.random() * 520;
    await new Promise((r) => setTimeout(r, latency));
    const answer = lookup(q);
    setTurns((prev) => {
      const next = [...prev];
      next[next.length - 1] = { q, a: answer };
      return next;
    });
    setPending(false);
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = value.trim();
    if (!q) return;
    setValue("");
    void ask(q);
  }

  const fab = useMemo(
    () => (
      <button
        type="button"
        className="ask-fab"
        onClick={() => setOpen(true)}
        aria-label="Ask this paper"
      >
        <span className="dot" />
        Ask this paper
      </button>
    ),
    []
  );

  return (
    <>
      {!open && fab}
      <div
        className="ask-panel"
        hidden={!open}
        role="dialog"
        aria-modal="false"
        aria-label="Ask this paper"
      >
        <header>
          <strong>$ ./ask-paper.sh</strong>
          <span className="meta-dim">live RAG · k=8 · grounded · demo mode</span>
          <button
            className="close-btn"
            aria-label="Close"
            type="button"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </header>
        <div className="ask-log" ref={logRef}>
          <div className="ask-system">
            Ask this preprint a question. Answers are grounded in the actual
            sections of the document and cite them inline. (Demo: routed
            client-side from the embedded paper digest.)
          </div>
          {!hasAsked && (
            <div className="examples">
              {EXAMPLES.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void ask(q)}
                  disabled={pending}
                >
                  {q}
                </button>
              ))}
            </div>
          )}
          {turns.map((t, i) => (
            <div className="turn" key={i}>
              <div className="turn-q">{t.q}</div>
              <div className="turn-a">
                {t.a ? renderCitations(t.a) : <span className="typing" />}
              </div>
            </div>
          ))}
        </div>
        <form onSubmit={onSubmit}>
          <input
            ref={inputRef}
            type="text"
            placeholder="Type a question…"
            autoComplete="off"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={pending}
            aria-label="Your question"
          />
          <button type="submit" disabled={pending || !value.trim()}>
            ↵
          </button>
        </form>
      </div>
    </>
  );
}
