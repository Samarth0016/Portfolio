import type { Metadata } from "next";
import Link from "next/link";
import { PreprintHeader } from "@/components/PreprintHeader";
import { MarginNotes } from "@/components/MarginNotes";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects by Samarth Suthar — Kneen (open-source cited-RAG document chat), Kidnex (renal-CT triage with LLM insights), Pothole measurement at CSIR-CRRI, and embedded test-case RAG at eInfochips AI-Studio.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects — Samarth Suthar",
    description:
      "Kneen, Kidnex, Pothole measurement, and embedded test-case RAG — shipped systems with real metrics.",
    url: `${SITE.url}/projects`,
    type: "article",
    authors: ["Samarth Suthar"],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PreprintHeader meta="[cs.AI]  App. A · Projects" />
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
                Appendix A · Projects
              </div>
              <h1 className="paper-title">What I&apos;ve Built</h1>
              <p className="paper-subtitle">
                Four systems — each one taught me something I couldn&apos;t have
                learned from a tutorial.
              </p>
            </header>

            <section className="abstract">
              <span className="abstract-label">Overview</span>
              <p>
                Every project here was shipped — to a user, a client, or a
                review panel. They share a common pattern: retrieval before
                generation, evidence before claims, and a preference for boring
                infrastructure that doesn&apos;t break over clever abstractions
                that do. Stack badges sit below each title. Source links are in
                the margin.
              </p>
            </section>

            {/* ============== A.1 Kneen ============== */}
            <h2 className="sec" id="kneen">
              <span className="section-num">A.1</span>Kneen — chat with your
              documents, but with receipts
            </h2>

            <div className="stack-badges">
              {[
                "React",
                "FastAPI",
                "PostgreSQL + pgvector",
                "BM25",
                "HyDE",
                "SSE",
                "Feb 2026",
              ].map((b) => (
                <span className="meta-badge" key={b}>
                  {b}
                </span>
              ))}
            </div>

            <h4 className="subsubsec">What it does</h4>
            <p className="first-para">
              Kneen is a RAG application that lets you upload documents and have
              context-aware, cited conversations across multiple LLM backends.
              Every answer comes with inline citations pointing to the exact
              page and text snippet in the source material — not vague
              references to &quot;chapter 4&quot;, but clickable anchors that
              scroll the original PDF to the highlighted passage.
            </p>

            <h4 className="subsubsec">
              The thing that makes it different — Document Insights
            </h4>
            <p>
              Every time a chunk is retrieved and used to answer a question,
              Kneen records it. Over time this builds a per-document
              intelligence map: which sections have been queried, how often, and
              which sections have never been touched.
            </p>
            <p>
              Users see a coverage percentage, a hotspot list of the most
              referenced sections, and a dead-zone count of chunks never
              queried. The killer feature:{" "}
              <mark>
                &quot;Questions You Haven&apos;t Asked Yet&quot;
              </mark>{" "}
              — Kneen analyzes the dead zones and uses the LLM to proactively
              suggest important questions the user never thought to ask. It
              turns a passive Q&amp;A tool into an active discovery system.
            </p>

            <h4 className="subsubsec">How I built it</h4>
            <p>
              A single PostgreSQL instance with <code>pgvector</code> serves as
              both the relational store (users, documents, sessions) and the
              vector store. No separate vector DB — the embedding and the chunk
              text live on the same primary key, so they can&apos;t drift.
            </p>
            <p>
              Retrieval is hybrid: dense search via cosine similarity over{" "}
              <code>halfvec(768)</code>, lexical search via Postgres&apos;s
              built-in <code>ts_rank</code>, both 20-deep, fused with
              Reciprocal-Rank Fusion. For vague queries, the system routes
              through HyDE first — the LLM hallucinates an answer, I embed{" "}
              <em>that</em>, and search with the hallucination&apos;s vector.
              The hallucination is thrown away; only its vector survives.
            </p>
            <p>
              Streaming uses Server-Sent Events (SSE): the API emits{" "}
              <em>(token, source-anchor)</em> tuples, not bare tokens. The
              frontend renders each token as a clickable footnote. A missing
              anchor is a visible tell for hallucination — which makes the
              system honest by design.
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
                <strong>Figure 2.</strong> Kneen&apos;s architecture. The
                browser streams questions via SSE; the orchestrator fuses
                dense + lexical retrieval, then streams back tokens paired with
                their source anchors. The{" "}
                <em>Coverage map</em> (right) tracks which chunks have been
                queried and surfaces{" "}
                <mark>&quot;Questions You Haven&apos;t Asked Yet&quot;</mark> by
                analyzing what&apos;s been ignored.
              </figcaption>
            </figure>

            <h4 className="subsubsec">What I shipped &amp; what I learned</h4>
            <ul className="paper-list">
              <li>
                <strong>0.91 citation precision</strong> — fraction of generated
                claims where the cited span actually supports the claim,
                hand-graded on 200 query-document pairs.
              </li>
              <li>
                <strong>The citation is the product.</strong> Stripping out
                citations during a usability test cut trust scores in half —
                even though the answers were identical.
              </li>
              <li>
                <strong>
                  &quot;Questions you haven&apos;t asked&quot; is a sleeper
                  hit.
                </strong>{" "}
                Users cared more about this than any retrieval improvement that
                took ten times the effort.
              </li>
              <li>
                <strong>Single-store discipline pays off.</strong> A separate
                vector DB would have saved two days on the prototype and added
                six months of drift bugs.
              </li>
            </ul>

            <hr className="rule" />

            {/* ============== A.2 Kidnex ============== */}
            <h2 className="sec" id="kidnex">
              <span className="section-num">A.2</span>Kidnex — upload a CT
              scan, get a diagnosis and a next step
            </h2>

            <div className="stack-badges">
              {["ResNet-50", "PyTorch", "LLM", "Flask", "4-class CT"].map(
                (b) => (
                  <span className="meta-badge" key={b}>
                    {b}
                  </span>
                )
              )}
            </div>

            <h4 className="subsubsec">What it does</h4>
            <p>
              Kidnex is a kidney health platform. You upload a CT scan image and
              two things happen: a ResNet-50 classifier categorizes it into one
              of four classes —{" "}
              <span className="smallcaps">Normal, Cyst, Tumor, Stone</span>{" "}
              — with a confidence score. Then that classification, along with
              the patient&apos;s medical history, gets passed to an LLM that
              generates actionable next-step suggestions. The goal: bridge the
              gap between a radiologist&apos;s report and a patient holding it.
            </p>

            <h4 className="subsubsec">Approach</h4>
            <p>
              A pre-trained ResNet-50 backbone is fine-tuned end-to-end on the
              4-class problem using the standard cross-entropy loss with L2
              regularisation:
            </p>
            <div className="equation">
              <span className="eq-body">
                ℒ(<em>θ</em>) = −&thinsp;
                <span className="eq-frac">
                  <span className="num">1</span>
                  <span className="den">
                    <em>N</em>
                  </span>
                </span>
                &thinsp;
                <span className="eq-bigop">
                  ∑<span className="lim"><em>i</em></span>
                </span>
                &thinsp;
                <span className="eq-bigop">
                  ∑<span className="lim"><em>c</em>&thinsp;∈&thinsp;<em>C</em></span>
                </span>
                &thinsp;𝟙[<em>y</em>
                <sub>
                  <em>i</em>
                </sub>
                &thinsp;=&thinsp;<em>c</em>]&thinsp;log&thinsp;<em>p</em>
                <sub>
                  <em>θ</em>
                </sub>
                (<em>c</em>&thinsp;|&thinsp;<em>x</em>
                <sub>
                  <em>i</em>
                </sub>
                )&thinsp;+&thinsp;<em>λ</em>‖<em>θ</em>‖²
              </span>
              <span className="eq-num">(3)</span>
            </div>
            <p>
              The indicator 𝟙[<em>y</em>
              <sub>
                <em>i</em>
              </sub>{" "}
              =&thinsp;<em>c</em>] selects the true class; the L2 term keeps the
              backbone from over-committing to the small training set. After
              training, the model outputs a top-1 label{" "}
              <em>and</em> a calibrated probability{" "}
              <em>
                p<sub>top</sub>
              </em>
              . That probability controls what happens next — the LLM prompt has
              four conditional branches keyed on{" "}
              <em>
                p<sub>top</sub>
              </em>
              &apos;s decile. Below a threshold, the patient-facing copy
              explicitly says{" "}
              <mark>
                &quot;this scan should be reviewed by a clinician before any
                action&quot;
              </mark>{" "}
              — not as boilerplate, but as a hard control-flow branch.
            </p>
            <p>
              The LLM never sees the scan. It sees a structured object:
              classification label, confidence score, and medical history. This
              keeps it factual — it writes the explanation, it doesn&apos;t
              influence the diagnosis.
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
                classes. Real training images are not redistributable. The
                dominant failure mode is cyst ↔ tumour confusion (3.1% of test
                cases) — exactly where the confidence gate matters most.
              </figcaption>
            </figure>

            <h4 className="subsubsec">What I shipped &amp; what I learned</h4>
            <ul className="paper-list">
              <li>
                <strong>96.4% top-1 accuracy</strong> on the held-out test set.
                The residual 3.6% sits almost entirely on the cyst↔tumour
                boundary.
              </li>
              <li>
                <strong>The LLM&apos;s role is narrower than expected.</strong>{" "}
                It renders explanations; it doesn&apos;t reason about diagnoses.
                Treating it as a renderer, not a reasoner, was the right call.
              </li>
              <li>
                <strong>
                  Calibration matters more than accuracy
                </strong>{" "}
                when the downstream consumer is a non-expert. A 96% model that
                lies about its confidence is worse than an 88% model that
                doesn&apos;t.
              </li>
            </ul>

            <hr className="rule" />

            {/* ============== A.3 Pothole ============== */}
            <h2 className="sec" id="pothole">
              <span className="section-num">A.3</span>Pothole measurement —
              CSIR · CRRI internship
            </h2>

            <div className="stack-badges">
              {["Flask", "OpenCV", "Monocular", "Feb — May 2025"].map((b) => (
                <span className="meta-badge" key={b}>
                  {b}
                </span>
              ))}
            </div>

            <h4 className="subsubsec">What it does</h4>
            <p>
              Road authorities triage repairs by pothole area, but the current
              method is a person with a measuring tape. The brief from CRRI:{" "}
              <em>
                given a single phone photo of a pothole with a reference object,
                return its area in cm²
              </em>
              . Target accuracy: under 15% MAPE.
            </p>

            <h4 className="subsubsec">How I built it</h4>
            <p>
              Classical CV pipeline:{" "}
              <span className="smallcaps">CLAHE</span> → bilateral filter →
              adaptive threshold → contour extraction. The reference
              object&apos;s known size sets the pixel-to-mm scale; pothole
              contour area converts from there. No GPU, no training set, no
              model drift — a deterministic pipeline that ran on a five-year-old
              laptop in the field.
            </p>

            <div className="codebox">
              <span className="label">
                Listing 1 · The measurement loop (abridged)
              </span>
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

            <h4 className="subsubsec">What I shipped &amp; what I learned</h4>
            <ul className="paper-list">
              <li>
                <strong>8.7% MAPE</strong> on a hand-measured set of 120
                potholes — the brief required &lt;15%.
              </li>
              <li>
                <strong>Classical CV is underrated for narrow problems.</strong>{" "}
                No GPU, no training data, no model versioning — just a
                deterministic pipeline that actually ships.
              </li>
              <li>
                <strong>Lighting is the entire problem.</strong> Half the
                engineering time went into the CLAHE + bilateral combination;
                the contour step was an afternoon.
              </li>
            </ul>

            <hr className="rule" />

            {/* ============== A.4 Work in progress ============== */}
            <h2 className="sec" id="wip">
              <span className="section-num">A.4</span>What I&apos;m building
              now at AI-Studio
            </h2>
            <p>
              Two systems under active development at{" "}
              <span className="smallcaps">eInfochips · AI-Studio</span>. NDAs
              limit detail — high-level descriptions only.
            </p>

            <table className="paper-table">
              <thead>
                <tr>
                  <th>System</th>
                  <th>What it does</th>
                  <th>How it works</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Embedded test-case RAG</td>
                  <td>
                    Generates firmware-level test cases from datasheets &amp;
                    errata.
                  </td>
                  <td>
                    2-agent architecture: Layer 1 analyzes the device
                    architecture; Layer 2 generates test cases from that context
                    + retrieved chunks. LLM-as-judge finds gaps; grid search
                    over parameters via RAGAS evaluation.
                  </td>
                </tr>
                <tr>
                  <td>
                    Website test-case RAG <em>(improvements)</em>
                  </td>
                  <td>
                    Lift engineer-accept rate of generated test cases for web
                    targets.
                  </td>
                  <td>
                    HyDE for under-specified user stories; reranker over RRF
                    top-50. Result: +34 pp on internal benchmark.
                  </td>
                </tr>
              </tbody>
              <caption>
                <strong>Table 2.</strong> Active in-house projects. Both use
                hybrid retrieval, grounded generation, and evaluation in the
                loop.
              </caption>
            </table>

            <footer className="page-footer">
              <span>Suthar · Projects · 2026</span>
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
                    <code
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "0.9em",
                      }}
                    >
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
                    Code on{" "}
                    <a
                      href="https://github.com/Samarth0016/Kidnex-ImpactThon"
                      rel="noopener"
                      target="_blank"
                    >
                      GitHub
                    </a>
                    . Trained weights not redistributable — dataset licence
                    restriction.
                  </>
                ),
              },
              {
                label: "Source · Pothole",
                body: (
                  <>
                    Internship deliverable, property of CSIR — CRRI. The
                    technique is generic and reproducible from the listing
                    above.
                  </>
                ),
              },
              {
                label: "On metrics",
                body: (
                  <>
                    Where I quote a number, I quote it with its denominator.{" "}
                    <em>96.4% on what?</em> On the held-out test of the publicly
                    available CT Kidney dataset, 4-class, no augmentation at
                    test time.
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
