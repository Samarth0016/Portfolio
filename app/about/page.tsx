import type { Metadata } from "next";
import { PreprintHeader } from "@/components/PreprintHeader";
import { MarginNotes } from "@/components/MarginNotes";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About · Appendix B",
  description:
    "About Samarth Suthar — AI/ML engineer at eInfochips AI-Studio, formerly CSIR-CRRI research intern. RAG systems, computer vision, embedded intelligence.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About — Samarth Suthar",
    description:
      "AI/ML engineer building RAG pipelines, hybrid retrieval, and computer vision systems.",
    url: `${SITE.url}/about`,
    type: "profile",
    firstName: "Samarth",
    lastName: "Suthar",
  },
};

export default function AboutPage() {
  return (
    <>
      <PreprintHeader meta="[cs.AI]  App. B · About" />
      <main className="page" id="main">
        <div className="layout">
          <article className="col-main">

            {/* ── Label ── */}
            <div className="about-arxiv-label">Appendix B · About</div>

            {/* ── Bio ── */}
            <p className="about-bio">
              I build systems where LLMs are forced to{" "}
              <em>retrieve</em> rather than <em>recall</em> — RAG pipelines,
              hybrid retrieval, medical CV. Currently at{" "}
              <strong>eInfochips AI-Studio</strong>, shipping a RAG system for
              embedded firmware test generation.
            </p>

            {/* ── Work ── */}
            <div className="about-block">
              <div className="about-block-title">Work</div>

              <div className="about-job">
                <div className="about-job-role">eInfochips · AI-Studio</div>
                <div className="about-job-meta">
                  RAG for embedded device test synthesis · Jan 2026 — present
                </div>
              </div>

              <div className="about-job">
                <div className="about-job-role">
                  CSIR — Central Road Research Institute
                </div>
                <div className="about-job-meta">
                  Computer vision for road infrastructure · Feb 2025 — May 2025
                </div>
              </div>
            </div>

            <hr className="about-divider" />

            {/* ── Education ── */}
            <div className="about-block">
              <div className="about-block-title">Education</div>

              <div className="about-job">
                <div className="about-job-role">B.E., Computer Engineering</div>
                <div className="about-job-meta">
                  Vidush Somany Institute of Technology and Research, Kadi ·
                  2022 — 2026 · CGPA 7.50 / 10
                </div>
              </div>
            </div>

            <hr className="about-divider" />

            {/* ── Topics ── */}
            <div className="about-block">
              <div className="about-block-title">Topics I work on</div>
              <div className="about-tags">
                {[
                  "RAG",
                  "retrieval",
                  "pgvector",
                  "LLMs",
                  "computer vision",
                  "FastAPI",
                  "evaluation",
                  "production AI",
                ].map((t) => (
                  <span key={t} className="about-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <hr className="about-divider" />

            {/* ── Links ── */}
            <div className="about-block">
              <div className="about-block-title">Find me</div>
              <div className="about-links">
                <a
                  href="https://github.com/Samarth0016"
                  target="_blank"
                  rel="noopener"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/samarth-suthar/"
                  target="_blank"
                  rel="noopener"
                >
                  LinkedIn
                </a>
                <a href="mailto:sutharsamarth16@gmail.com">Email</a>
                <a
                  href="https://leetcode.com/u/samarth_suthar/"
                  target="_blank"
                  rel="noopener"
                >
                  LeetCode
                </a>
              </div>
            </div>

            <hr className="about-divider" />

            {/* ── Availability ── */}
            <div className="about-avail">
              Available for full-time roles ·{" "}
              <span className="about-avail-date">June 2026</span>
            </div>

            <footer className="page-footer" style={{ marginTop: 64 }}>
              <span>Suthar · Appendix B · 2026</span>
              <span>Page 3 / 3 · End of document</span>
            </footer>
          </article>

          <MarginNotes
            notes={[
              {
                label: "Quick links",
                body: (
                  <>
                    <a href="#bio">Bio ↓</a>
                    <br />
                    <a href="#work">Work ↓</a>
                    <br />
                    <a href="#links">Find me ↓</a>
                  </>
                ),
              },
              {
                label: "Status",
                body: (
                  <>
                    Open to full-time roles from June 2026. Remote or
                    India-based.
                  </>
                ),
              },
            ]}
          />
        </div>
      </main>

      <style>{`
        .about-arxiv-label {
          font-family: var(--mono);
          font-size: 11px;
          color: var(--ink-faint);
          letter-spacing: 0.04em;
          margin-bottom: 2.5rem;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .about-arxiv-label::after {
          content: '';
          flex: 1;
          height: 0.5px;
          background: var(--rule);
          opacity: 0.25;
        }

        .about-bio {
          font-family: var(--serif);
          font-size: clamp(16px, 3vw, 18px);
          line-height: 1.75;
          color: var(--ink);
          margin: 0 0 2.5rem;
        }
        .about-bio em { font-style: italic; }

        .about-block { margin-bottom: 1.75rem; }

        .about-block-title {
          font-family: var(--mono);
          font-size: 10px;
          color: var(--ink-faint);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 0.75rem;
        }

        .about-job { margin-bottom: 0.85rem; }

        .about-job-role {
          font-family: var(--serif);
          font-size: 15px;
          font-weight: 500;
          color: var(--ink);
        }

        .about-job-meta {
          font-family: var(--mono);
          font-size: 12px;
          color: var(--ink-soft);
          margin-top: 2px;
          letter-spacing: 0.01em;
        }

        .about-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .about-tag {
          font-family: var(--mono);
          font-size: 11px;
          color: var(--ink-soft);
          border: 0.5px solid var(--rule);
          border-radius: 3px;
          padding: 3px 9px;
          opacity: 0.75;
          transition: opacity 0.15s, color 0.15s, border-color 0.15s;
        }
        .about-tag:hover {
          opacity: 1;
          color: var(--accent);
          border-color: var(--accent);
        }

        .about-links {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .about-links a {
          font-family: var(--serif);
          font-size: 14px;
          color: var(--ink-soft);
          text-decoration: none;
          border-bottom: 0.5px solid var(--rule);
          padding-bottom: 1px;
          transition: color 0.15s, border-color 0.15s;
        }
        .about-links a:hover {
          color: var(--ink);
          border-color: var(--ink);
          text-decoration: none;
        }

        .about-divider {
          border: none;
          border-top: 0.5px solid var(--rule);
          opacity: 0.25;
          margin: 1.75rem 0;
        }

        .about-avail {
          font-family: var(--mono);
          font-size: 11px;
          color: var(--ink-faint);
          letter-spacing: 0.02em;
        }

        .about-avail-date {
          color: #1D9E75;
        }
      `}</style>
    </>
  );
}
