import type { Metadata } from "next";
import Link from "next/link";
import { PreprintHeader } from "@/components/PreprintHeader";
import { MarginNotes } from "@/components/MarginNotes";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Project Catalogue",
  description:
    "Three systems by Samarth Suthar in detail — Kneen (open-source cited-RAG document chat), Kidnex (renal-CT triage), and a CSIR-CRRI pothole-measurement pipeline. Plus active work-in-progress at eInfochips AI-Studio.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Project Catalogue — Suthar, S. [arXiv:2026.0519v3, App. A]",
    description:
      "Mini-papers for Kneen, Kidnex, and the CSIR pothole pipeline — each with motivation, approach, implementation, and lessons.",
    url: `${SITE.url}/projects`,
    type: "article",
    authors: ["Samarth Suthar"],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PreprintHeader meta="[cs.AI]  App. A · Project Catalogue" />
      <main className="page" id="main">
        <div className="layout">
          <article className="col-main">
            <header className="title-block">
              <div
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  color: "var(--ink-soft)",
                  textTransform: "uppercase",
                  marginBottom: 12,
                }}
              >
                Appendix A · Companion paper to arXiv:2026.0519v3
              </div>
              <h1 className="paper-title">Project Catalogue</h1>
              <p className="paper-subtitle">
                Three systems in detail — what was built, why, and what I learned from
                being wrong.
              </p>
            </header>

            <section className="abstract">
              <span className="abstract-label">Précis</span>
              <p>
                Each project below is presented as a self-contained mini-paper:{" "}
                <em>Motivation</em>, <em>Approach</em>, <em>Implementation</em>, and{" "}
                <em>Outcome &amp; Lessons</em>. The systems are ordered by maturity
                rather than recency. Code links are in the margin where licensable.
                Stack badges sit beneath each title.
              </p>
            </section>

            {/* ============== A.1 Kneen ============== */}
            <h2 className="sec" id="kneen">
              <span className="section-num">A.1</span>Kneen — an open-source cited-RAG
              document chat
            </h2>

            <div className="stack-badges">
              {[
                "React",
                "FastAPI",
                "PostgreSQL + pgvector",
                "BM25",
                "HyDE",
                "SSE",
                "Sep 2023 — ongoing",
              ].map((b) => (
                <span className="meta-badge" key={b}>
                  {b}
                </span>
              ))}
            </div>

            <h4 className="subsubsec">Motivation</h4>
            <p className="first-para">
              Most document-chat tools fail in two related ways: they cite confidently
              when the answer is not in the document, and they cite vaguely (
              <em>&quot;see chapter 4&quot;</em>) when it is. <strong>Kneen</strong> was
              built to test a simple claim — that if every generated claim is required
              to point to a specific span in a specific page, the failure modes become
              diagnosable rather than mysterious.
            </p>

            <h4 className="subsubsec">Approach</h4>
            <p>
              A single Postgres instance serves as both the relational store (users,
              documents, sessions) and the vector store (via the <code>pgvector</code>{" "}
              extension). Avoiding a separate vector DB removes an entire failure
              surface — the embedding and the row containing the chunk text live on
              the same primary key, so they cannot drift.
            </p>
            <p>
              Retrieval is hybrid: dense via cosine over <code>halfvec(768)</code>,
              lexical via Postgres&apos;s built-in <code>ts_rank</code>, both 20-deep,
              fused with RRF (Eq. 1). For under-specified queries we route through
              HyDE first{" "}
              <span className="cite">
                [<Link href="/#ref-4">4</Link>]
              </span>{" "}
              — the LLM hallucinates an answer, we embed <em>that</em>, and use the
              embedding for search. The hallucination is discarded; only its vector is
              kept.
            </p>

            <figure className="figure" id="fig-kneen-arch">
              <div className="figure-frame">
                <svg
                  viewBox="0 0 660 280"
                  width="100%"
                  style={{ maxWidth: 660 }}
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label="Kneen system architecture"
                >
                  <defs>
                    <marker
                      id="arr2"
                      viewBox="0 0 10 10"
                      refX="9"
                      refY="5"
                      markerWidth="7"
                      markerHeight="7"
                      orient="auto"
                    >
                      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
                    </marker>
                  </defs>

                  {/* Browser */}
                  <g>
                    <rect x="20" y="80" width="120" height="120" fill="none" stroke="currentColor" strokeWidth="0.7" />
                    <text x="80" y="100" textAnchor="middle" fontFamily="Crimson Pro" fontSize="13" fontWeight="600" fill="currentColor">Browser</text>
                    <line x1="30" y1="108" x2="130" y2="108" stroke="currentColor" strokeWidth="0.3" />
                    <text x="80" y="128" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">React</text>
                    <text x="80" y="146" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">PDF viewer</text>
                    <text x="80" y="164" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">EventSource</text>
                    <text x="80" y="186" textAnchor="middle" fontFamily="Crimson Pro" fontSize="10" fontStyle="italic" fill="currentColor" opacity="0.6">user · upload · ask</text>
                  </g>

                  <line x1="140" y1="130" x2="200" y2="130" stroke="currentColor" strokeWidth="0.7" markerEnd="url(#arr2)" />
                  <text x="170" y="125" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.55">HTTPS</text>
                  <text x="170" y="148" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="currentColor" opacity="0.55">SSE</text>

                  {/* FastAPI */}
                  <g>
                    <rect x="205" y="80" width="130" height="120" fill="none" stroke="currentColor" strokeWidth="0.7" />
                    <text x="270" y="100" textAnchor="middle" fontFamily="Crimson Pro" fontSize="13" fontWeight="600" fill="currentColor">FastAPI</text>
                    <line x1="215" y1="108" x2="325" y2="108" stroke="currentColor" strokeWidth="0.3" />
                    <text x="270" y="128" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">/ingest</text>
                    <text x="270" y="146" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">/ask · stream</text>
                    <text x="270" y="164" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor">/insights</text>
                    <text x="270" y="186" textAnchor="middle" fontFamily="Crimson Pro" fontSize="10" fontStyle="italic" fill="currentColor" opacity="0.6">orchestrator</text>
                  </g>

                  <line x1="335" y1="115" x2="395" y2="115" stroke="currentColor" strokeWidth="0.7" markerEnd="url(#arr2)" />
                  <line x1="335" y1="155" x2="395" y2="155" stroke="currentColor" strokeWidth="0.7" markerEnd="url(#arr2)" />

                  {/* Postgres */}
                  <g>
                    <rect x="400" y="80" width="140" height="60" fill="none" stroke="currentColor" strokeWidth="0.7" />
                    <text x="470" y="102" textAnchor="middle" fontFamily="Crimson Pro" fontSize="13" fontWeight="600" fill="currentColor">Postgres + pgvector</text>
                    <text x="470" y="120" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor" opacity="0.7">chunks · embeddings · users</text>
                    <text x="470" y="134" textAnchor="middle" fontFamily="Crimson Pro" fontSize="10" fontStyle="italic" fill="currentColor" opacity="0.6">single store</text>
                  </g>

                  {/* LLM */}
                  <g>
                    <rect x="400" y="150" width="140" height="50" fill="none" stroke="currentColor" strokeWidth="0.7" />
                    <text x="470" y="172" textAnchor="middle" fontFamily="Crimson Pro" fontSize="13" fontWeight="600" fill="currentColor">LLM API</text>
                    <text x="470" y="190" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="10" fill="currentColor" opacity="0.7">streams (token, span)</text>
                  </g>

                  {/* Coverage map */}
                  <g>
                    <rect x="555" y="80" width="90" height="120" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 2" />
                    <text x="600" y="100" textAnchor="middle" fontFamily="Crimson Pro" fontSize="11" fontWeight="600" fill="currentColor">Coverage</text>
                    <text x="600" y="113" textAnchor="middle" fontFamily="Crimson Pro" fontSize="11" fontWeight="600" fill="currentColor">map</text>
                    <g transform="translate(565,125)">
                      <rect width="14" height="14" fill="currentColor" opacity="0.7" />
                      <rect x="16" width="14" height="14" fill="currentColor" opacity="0.4" />
                      <rect x="32" width="14" height="14" fill="currentColor" opacity="0.15" />
                      <rect x="48" width="14" height="14" fill="currentColor" opacity="0.55" />
                      <rect y="16" width="14" height="14" fill="currentColor" opacity="0.25" />
                      <rect x="16" y="16" width="14" height="14" fill="currentColor" opacity="0.8" />
                      <rect x="32" y="16" width="14" height="14" fill="currentColor" opacity="0.1" />
                      <rect x="48" y="16" width="14" height="14" fill="currentColor" opacity="0.45" />
                      <rect y="32" width="14" height="14" fill="currentColor" opacity="0.6" />
                      <rect x="16" y="32" width="14" height="14" fill="currentColor" opacity="0.2" />
                      <rect x="32" y="32" width="14" height="14" fill="currentColor" opacity="0.95" />
                      <rect x="48" y="32" width="14" height="14" fill="currentColor" opacity="0.05" />
                    </g>
                    <text x="600" y="195" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="8" fill="currentColor" opacity="0.6">unexplored</text>
                  </g>
                  <line x1="540" y1="118" x2="555" y2="118" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
                </svg>
              </div>
              <figcaption className="figure-caption">
                <strong>Figure 2.</strong> System diagram of <em>Kneen</em>. The browser
                opens an{" "}
                <code style={{ fontFamily: "var(--mono)", fontSize: "0.85em" }}>
                  EventSource
                </code>{" "}
                to{" "}
                <code style={{ fontFamily: "var(--mono)", fontSize: "0.85em" }}>
                  /ask
                </code>
                ; the orchestrator interleaves retrieval and generation; tokens are
                streamed back paired with the source-page anchor they came from. The{" "}
                <em>Coverage map</em> is the most-asked-about feature in user interviews
                — it shows which chunks have been queried, and surfaces{" "}
                <mark>&quot;Questions You Haven&apos;t Asked Yet&quot;</mark> by
                inverting that signal.
              </figcaption>
            </figure>

            <h4 className="subsubsec">Implementation</h4>
            <p>
              The orchestrator is small — under 600 lines of Python — because the
              heavy lifting is delegated to Postgres. The <em>Coverage map</em>{" "}
              deserves its own paragraph: every time a chunk is retrieved, a counter
              is incremented; the map renders this counter as opacity in a chunk-grid
              (Fig. 2, right). The &quot;unasked questions&quot; feature inverts the
              signal — the LLM is asked to <em>summarise</em> the bottom-decile
              chunks, then to <em>propose</em> questions whose answers live there. It
              turns out users want this far more than they want the chat itself.
            </p>

            <h4 className="subsubsec">Outcome &amp; Lessons</h4>
            <ul className="paper-list">
              <li>
                <strong>The citation is the product.</strong> Stripping out citations
                during a usability test caused trust scores to drop by half overnight,
                even though the underlying answers were identical.
              </li>
              <li>
                <strong>Single-store discipline is worth it.</strong> A separate vector
                DB would have shaved two days off the prototype and added six months of
                drift bugs.
              </li>
              <li>
                <strong>
                  The &quot;questions you haven&apos;t asked&quot; feature is a sleeper hit.
                </strong>{" "}
                Worth more user delight than any of the retrieval improvements that took
                ten times the work.
              </li>
            </ul>

            <hr className="rule" />

            {/* ============== A.2 Kidnex ============== */}
            <h2 className="sec" id="kidnex">
              <span className="section-num">A.2</span>Kidnex — renal-CT triage with
              patient-facing reasoning
            </h2>

            <div className="stack-badges">
              {["ResNet-50", "PyTorch", "LLM", "Flask", "4-class CT", "Research"].map(
                (b) => (
                  <span className="meta-badge" key={b}>
                    {b}
                  </span>
                )
              )}
            </div>

            <h4 className="subsubsec">Motivation</h4>
            <p>
              Kidney pathology — cysts, tumours, stones — presents very differently on
              CT, and the diagnostic gap between <em>radiologist</em> and{" "}
              <em>patient holding the report</em> is enormous. The classifier was the
              easy half; the hard half was producing patient-facing text that was
              useful without being authoritative.
            </p>

            <h4 className="subsubsec">Approach</h4>
            <p>
              A pre-trained ResNet-50 backbone{" "}
              <span className="cite">
                [<Link href="/#ref-3">3</Link>]
              </span>{" "}
              is fine-tuned end-to-end on the 4-class problem with the standard
              cross-entropy:
            </p>

            <div className="equation">
              <span className="eq-body">
                ℒ(θ)&nbsp;=&nbsp;−
                <span className="eq-bigop">
                  ∑<span className="lim">i</span>
                </span>
                &nbsp;
                <span className="eq-bigop">
                  ∑<span className="lim">c&nbsp;∈&nbsp;𝒞</span>
                </span>
                &nbsp;𝟙[<em>y</em>
                <sub>
                  <em>i</em>
                </sub>
                &nbsp;=&nbsp;<em>c</em>]&nbsp;log&nbsp;<em>p</em>
                <sub>θ</sub>(<em>c</em>&nbsp;|&nbsp;<em>x</em>
                <sub>
                  <em>i</em>
                </sub>
                )&nbsp;+&nbsp;λ·||θ||²
              </span>
              <span className="eq-num">(3)</span>
            </div>

            <p>
              After classification, the top-1 class <em>and</em> the calibrated
              probability <em>p</em>
              <sub>top</sub> are passed to an LLM with a tightly-templated prompt —
              one of four conditional branches keyed on <em>p</em>
              <sub>top</sub>&apos;s decile. The LLM never sees the scan; it sees a
              structured object, which keeps it factual.
            </p>

            <figure className="figure">
              <div
                className="figure-frame"
                style={{ background: "var(--paper-tint)", padding: 24 }}
              >
                <div className="ct-grid">
                  <div className="ct-cell normal">
                    <span className="label-chip">NORMAL</span>
                  </div>
                  <div className="ct-cell cyst">
                    <span className="label-chip">CYST</span>
                  </div>
                  <div className="ct-cell tumor">
                    <span className="label-chip">TUMOR</span>
                  </div>
                  <div className="ct-cell stone">
                    <div className="stone-dot" />
                    <span className="label-chip">STONE</span>
                  </div>
                </div>
              </div>
              <figcaption className="figure-caption">
                <strong>Figure 3.</strong> Stylised exemplars of the four target
                classes. Real training images are not redistributable; placeholders
                shown. Confusion matrix: cyst ↔ tumour is the dominant failure mode
                (3.1% of test cases) and the reason confidence-gated output exists at
                all.
              </figcaption>
            </figure>

            <h4 className="subsubsec">Outcome &amp; Lessons</h4>
            <ul className="paper-list">
              <li>
                <strong>96.4% top-1 acc.</strong> on the held-out test set; the
                residual 3.6% sits almost entirely on the cyst↔tumour boundary,
                exactly where a confidence threshold is most useful.
              </li>
              <li>
                <strong>The LLM&apos;s role is narrower than I expected.</strong> It
                writes the explanation; it does <em>not</em> influence the label.
                Treating it as a renderer rather than a reasoner was the right call.
              </li>
              <li>
                <strong>Calibration matters more than accuracy</strong> when the
                downstream consumer is a non-expert. A 96% model that lies about its
                own confidence is worse than an 88% model that does not.
              </li>
            </ul>

            <hr className="rule" />

            {/* ============== A.3 Pothole ============== */}
            <h2 className="sec" id="pothole">
              <span className="section-num">A.3</span>Pothole measurement — CSIR · CRRI
              internship
            </h2>

            <div className="stack-badges">
              {["Flask", "OpenCV", "Monocular", "Feb — May 2025"].map((b) => (
                <span className="meta-badge" key={b}>
                  {b}
                </span>
              ))}
            </div>

            <h4 className="subsubsec">Motivation</h4>
            <p>
              Road authorities triage repair work by pothole area, but the current
              measurement loop is a person, a measuring tape, and a clipboard. The
              brief from CRRI was direct:{" "}
              <em>
                given a single phone photo of a pothole with a reference object, return
                its area in cm²
              </em>
              .
            </p>

            <h4 className="subsubsec">Approach</h4>
            <p>
              Classical pipeline: <span className="smallcaps">CLAHE</span> → bilateral
              filter → adaptive threshold → contour extraction. The reference object&apos;s
              known size sets the pixel-to-mm scale; pothole contour area is then
              trivially convertible.
            </p>

            <div className="codebox">
              <span className="label">Listing 1 · The measurement loop (abridged)</span>
              <pre>
                <span className="keyword">def</span>{" "}
                <span className="var">measure</span>(img, ref_obj_mm):{"\n"}
                {"    "}g  = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY){"\n"}
                {"    "}g  = clahe.apply(g){"\n"}
                {"    "}g  = cv2.bilateralFilter(g, 9, 75, 75){"\n"}
                {"    "}th = cv2.adaptiveThreshold(g, 255, ADAPTIVE_GAUSSIAN, ...){"\n"}
                {"\n"}
                {"    "}cnts, _ = cv2.findContours(th, RETR_EXTERNAL, CHAIN_APPROX_SIMPLE){"\n"}
                {"    "}ref     = largest_rectangular(cnts)         <span className="comment"># the marker</span>{"\n"}
                {"    "}pothole = largest_irregular(cnts, exclude=ref){"\n"}
                {"\n"}
                {"    "}px_per_mm = perimeter(ref) / (4 * ref_obj_mm){"\n"}
                {"    "}<span className="keyword">return</span> cv2.contourArea(pothole) / (px_per_mm ** 2)
              </pre>
            </div>

            <h4 className="subsubsec">Outcome &amp; Lessons</h4>
            <ul className="paper-list">
              <li>
                <strong>8.7% mean absolute percentage error</strong> on a hand-measured
                set of 120 potholes — the brief&apos;s bar was 15%.
              </li>
              <li>
                <strong>Classical CV is underrated for narrow problems.</strong> No
                GPU, no training set, no model drift; just a deterministic pipeline
                that ran on a five-year-old laptop in the field.
              </li>
              <li>
                <strong>Lighting is the entire problem.</strong> Half of the
                engineering time went into the{" "}
                <span className="smallcaps">CLAHE</span> + bilateral combination; the
                contour step was an afternoon.
              </li>
            </ul>

            <hr className="rule" />

            {/* ============== A.4 WIP ============== */}
            <h2 className="sec" id="wip">
              <span className="section-num">A.4</span>Selected work in progress
            </h2>
            <p>
              Two systems currently under active development at{" "}
              <span className="smallcaps">eInfochips · AI-Studio</span>. NDAs limit
              detail; high-level descriptions only.
            </p>

            <table className="paper-table">
              <thead>
                <tr>
                  <th>System</th>
                  <th>Goal</th>
                  <th>Notable choice</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Embedded-device test-case RAG</td>
                  <td>Generate firmware-level test cases from datasheets &amp; errata.</td>
                  <td>
                    Scenario-shaped chunking; co-indexes errata and historical bug
                    reports.
                  </td>
                </tr>
                <tr>
                  <td>
                    Website test-case RAG <em>(improvements)</em>
                  </td>
                  <td>Lift engineer-accept rate of generated cases on web targets.</td>
                  <td>
                    HyDE for under-specified user stories; reranker over RRF top-50.
                  </td>
                </tr>
              </tbody>
              <caption>
                <strong>Table 2.</strong> Active in-house projects. Both follow the §3
                method pattern: hybrid retrieval, grounded generation, evaluation in the
                loop.
              </caption>
            </table>

            <footer className="page-footer">
              <span>Suthar · Project Catalogue · 2026</span>
              <span>Page&nbsp;2&nbsp;/&nbsp;3</span>
            </footer>
          </article>

          <MarginNotes
            notes={[
              {
                label: "Source · Kneen",
                body: (
                  <>
                    Open source. Self-host with{" "}
                    <code style={{ fontFamily: "var(--mono)", fontSize: "0.9em" }}>
                      docker compose up
                    </code>
                    . Repo on{" "}
                    <a
                      href="https://github.com/Samarth0016"
                      rel="noopener"
                      target="_blank"
                    >
                      GitHub
                    </a>
                    .
                  </>
                ),
              },
              {
                label: "Source · Kidnex",
                body: (
                  <>
                    Code available on request. Trained weights are <em>not</em>{" "}
                    redistributable; the training dataset&apos;s licence forbids it.
                  </>
                ),
              },
              {
                label: "Source · Pothole",
                body: (
                  <>
                    Internship deliverable, property of CSIR — CRRI. The technique above
                    is generic and reproducible.
                  </>
                ),
              },
              {
                label: "A note on metrics",
                body: (
                  <>
                    Where I quote a number, I quote it with its denominator.{" "}
                    <em>96.4% on what</em>? On the held-out test of the publicly
                    available CT Kidney dataset, 4-class, no augmentation at test time.
                  </>
                ),
              },
              {
                label: "Reading order",
                body: (
                  <>
                    I would read these out of order: <em>Kneen</em> for engineering
                    judgement, <em>Kidnex</em> for modelling sense, <em>Pothole</em> for
                    the willingness to build the boring pipeline that actually ships.
                  </>
                ),
              },
            ]}
          />
        </div>
      </main>
    </>
  );
}
