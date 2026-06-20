import type { Metadata } from "next";
import Link from "next/link";
import { PreprintHeader } from "@/components/PreprintHeader";
import { MarginNotes } from "@/components/MarginNotes";
import { MobileToc } from "@/components/MobileToc";
import { Footnote } from "@/components/Footnote";
import { RagFigure } from "@/components/RagFigure";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "Samarth Suthar — AI/ML Engineer · RAG, Computer Vision, Embedded Intelligence",
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title:
      "Samarth Suthar — AI/ML Engineer · RAG, Computer Vision, Embedded Intelligence",
    description: SITE.description,
    url: SITE.url,
    type: "article",
    publishedTime: "2026-05-19T00:00:00.000Z",
    authors: ["Samarth Suthar"],
  },
};

export default function HomePage() {
  return (
    <>
      <PreprintHeader meta="[cs.AI]  19 May 2026" />
      <main className="page" id="main">
        <div className="layout">
          <article className="col-main">
            <header className="title-block">
              <h1 className="paper-title">
                RAG Pipelines, Computer Vision, and the Systems in Between
              </h1>
              <p className="paper-subtitle">
                A working portfolio — shipped code, real metrics, and the
                thinking behind them.
              </p>

              <div className="author-top-row">
                <div className="author-glyph" aria-hidden="true">
                  <svg viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern
                        id="hatch"
                        patternUnits="userSpaceOnUse"
                        width="4"
                        height="4"
                        patternTransform="rotate(45)"
                      >
                        <line
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="4"
                          stroke="currentColor"
                          strokeWidth="0.5"
                          opacity="0.4"
                        />
                      </pattern>
                    </defs>
                    <circle cx="42" cy="42" r="41" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <circle cx="42" cy="42" r="28" fill="url(#hatch)" />
                    <circle cx="42" cy="42" r="28" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <text
                      x="42"
                      y="48"
                      textAnchor="middle"
                      fontFamily="Crimson Pro, serif"
                      fontSize="22"
                      fontWeight="500"
                      fill="currentColor"
                      fontStyle="italic"
                    >
                      S.S.
                    </text>
                  </svg>
                </div>

                <div className="author-info">
                  <p className="authors">
                    <span className="author">Samarth Suthar</span>
                    <span className="dot-sep">·</span>
                    <span className="corresp">AI/ML Engineer</span>
                  </p>
                  <p className="affiliations">
                    eInfochips (An ARROW Company), AI-Studio Division
                    <br />
                    <span style={{ fontStyle: "normal", opacity: 0.7 }}>
                      Previously · CSIR — Central Road Research Institute
                    </span>
                  </p>

                  <div className="author-meta">
                    <span className="meta-badge">Jan 2026 — present</span>
                    <span className="meta-badge">
                      <a
                        href="mailto:sutharsamarth16@gmail.com"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        sutharsamarth16@gmail.com
                      </a>
                    </span>
                    <span className="meta-badge doi">
                      <a
                        href="https://github.com/Samarth0016"
                        target="_blank"
                        rel="noopener"
                        style={{ color: "inherit", textDecoration: "none" }}
                      >
                        github.com/Samarth0016
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </header>

            <section className="abstract" aria-labelledby="abstract-label">
              <span className="abstract-label" id="abstract-label">
                Abstract
              </span>
              <p>
                This portfolio documents the work of{" "}
                <strong>Samarth Suthar</strong>, an AI/ML engineer currently at{" "}
                <strong>eInfochips AI-Studio</strong> building retrieval-augmented
                systems for embedded device test generation. The work spans two
                industrial roles and two shipped projects, each sharing a
                common thread: LLMs are most useful when they are forced to{" "}
                <em>retrieve</em> before they speak.
              </p>
              <p>
                Documented here: a hybrid RAG pipeline that lifted engineer
                accept-rate by{" "}
                <strong>+34 pp</strong> in production; a renal CT classifier at{" "}
                <strong>96.4% top-1 accuracy</strong>; a cited document-chat
                with <strong>0.91 citation precision</strong>; and an
                OpenCV-based pothole measurement tool at{" "}
                <strong>8.7% MAPE</strong> (brief required &lt;15%).{" "}
                <Link href="/projects">Projects</Link> details the full
                catalogue.{" "}
                <Link href="/about">About</Link> has the contact card.
              </p>
              <div className="keywords">
                <strong>Keywords —</strong> <code>RAG</code> <code>LLM</code>{" "}
                <code>pgvector</code> <code>ResNet-50</code>{" "}
                <code>OpenCV</code> <code>FastAPI</code> <code>Docker</code>{" "}
                <code>Redis</code> ·{" "}
                <em>
                  Categories: <span className="smallcaps">cs.AI, cs.IR, cs.CV</span>
                </em>
              </div>
            </section>

            {/* Desktop inline TOC */}
            <div className="toc">
              <div className="toc-label">Contents</div>
              <ol>
                <li>
                  <span>1&nbsp;&nbsp;<a href="#sec-1">Who I Am & What I Build</a></span>
                  <span className="dots" />
                  <span className="page-num">2</span>
                </li>
                <li>
                  <span>2&nbsp;&nbsp;<a href="#sec-2">Current Work at AI-Studio</a></span>
                  <span className="dots" />
                  <span className="page-num">3</span>
                </li>
                <li>
                  <span>3&nbsp;&nbsp;<a href="#sec-3">Methods I Reach For</a></span>
                  <span className="dots" />
                  <span className="page-num">5</span>
                </li>
                <li>
                  <span>4&nbsp;&nbsp;<a href="#sec-4">Results at a Glance</a></span>
                  <span className="dots" />
                  <span className="page-num">7</span>
                </li>
                <li>
                  <span>5&nbsp;&nbsp;<a href="#sec-5">What I'm Looking For</a></span>
                  <span className="dots" />
                  <span className="page-num">8</span>
                </li>
                <li>
                  <span>A&nbsp;&nbsp;<Link href="/projects">Project Catalogue</Link></span>
                  <span className="dots" />
                  <span className="page-num">10</span>
                </li>
                <li>
                  <span>B&nbsp;&nbsp;<Link href="/about">About · Contact</Link></span>
                  <span className="dots" />
                  <span className="page-num">14</span>
                </li>
              </ol>
            </div>
            {/* Mobile floating TOC pill */}
            <MobileToc />

            {/* ============== §1 ============== */}
            <h2 className="sec" id="sec-1">
              <span className="section-num">1</span>Who I Am &amp; What I Build
            </h2>

            <p className="first-para">
              I am an AI/ML engineer who builds systems where the interesting
              problem is not which model to use, but <em>what to show it</em>.
              Every project in this portfolio has the same skeleton: a retrieval
              layer that shapes what the model sees, and a guarantee that every
              output is traceable back to something real.
            </p>

            <p>
              Right now I am at{" "}
              <a href="https://www.einfochips.com/ai-studio/" rel="noopener" target="_blank">
                eInfochips AI-Studio
              </a>
              <Footnote
                n={1}
                text="eInfochips is a wholly-owned subsidiary of Arrow Electronics, focused on engineering services for connected devices and ASIC design. AI-Studio is their applied AI division."
              />
              , where I own the RAG system for embedded device test-case
              generation — ingesting datasheets, errata, and bug reports to
              emit candidate test cases in the project's fixture vocabulary.
              Before that I spent a research stint at{" "}
              <a href="https://crridom.gov.in" rel="noopener" target="_blank">
                CSIR–CRRI
              </a>{" "}
              building an OpenCV pipeline to measure pothole area from monocular
              phone imagery
              <span className="cite">
                [<a href="#ref-1">1</a>]
              </span>
              .
            </p>

            <p>
              Outside of work: 300+ algorithm problems across LeetCode,
              Codeforces, and GeeksForGeeks — five achievement badges on
              LeetCode. NPTEL{" "}
              <em>Python for Data Science</em>, top 2% of national cohort.
              <Footnote
                n={2}
                text="NPTEL Swayam programme, 84% final mark. Certificate available on request."
              />
            </p>

            {/* ============== §2 ============== */}
            <h2 className="sec" id="sec-2">
              <span className="section-num">2</span>Current Work at AI-Studio
            </h2>

            <h3 className="subsec">
              2.1&nbsp;&nbsp;Embedded device test-case generation
            </h3>
            <p>
              Embedded test suites encode tacit knowledge about hardware quirks,
              timing tolerances, and revision-specific errata that rarely make
              it into formal requirements. I built a RAG system that ingests
              that scattered knowledge — datasheets, errata, historical bug
              reports — and emits candidate test cases in the project's existing
              fixture vocabulary. Accuracy measured via RAGAS; hyperparameters
              tuned with Grid Search CV.
            </p>

            <figure className="figure" id="fig-1">
              <div className="figure-frame">
                <div className="rag-figure-scroll-wrap">
                  <RagFigure />
                </div>
              </div>
              <p className="swipe-hint" aria-hidden="true">swipe → to explore pipeline</p>
              <figcaption className="figure-caption">
                <strong>Figure 1.</strong> The hybrid-retrieval pipeline used
                across the production AI-Studio test-case generator and the
                open-source <em>Kneen</em> document-chat.{" "}
                <span className="smallcaps">pgvector</span> handles dense
                recall; <span className="smallcaps">BM25</span> handles lexical
                recall; Reciprocal-Rank Fusion merges the ranked lists before
                the LLM is invoked.{" "}
                <em>Hover or tap any block to read the stage's role.</em>
              </figcaption>
            </figure>

            <h3 className="subsec">2.2&nbsp;&nbsp;Website test-case RAG</h3>
            <p>
              Prior to the embedded work I improved an existing RAG pipeline for
              web-application test generation. The core finding: chunking is a
              UX decision. Test engineers want scenario-shaped chunks, not
              function-shaped ones. Switching the chunking strategy — not the
              model — lifted engineer accept-rate by{" "}
              <strong>+34 pp</strong> on the internal benchmark.
            </p>

            {/* ============== §3 ============== */}
            <h2 className="sec" id="sec-3">
              <span className="section-num">3</span>Methods I Reach For
            </h2>

            <p>
              Three primitives appear in almost every system I ship. They are
              worth stating plainly.
            </p>

            <h3 className="subsec">3.1&nbsp;&nbsp;Reciprocal-Rank Fusion</h3>
            <p>
              Given <em>m</em> ranked lists from heterogeneous retrievers
              (dense, lexical, HyDE), each document <em>d</em> receives a fused
              score:
            </p>
            <div className="equation">
              <span className="eq-body">
                RRF(<em>d</em>) ={" "}
                <span className="eq-bigop">
                  ∑<span className="lim">i&nbsp;=&nbsp;1..m</span>
                </span>
                &nbsp;
                <span className="eq-frac">
                  <span className="num">1</span>
                  <span className="den">
                    <em>k</em>&nbsp;+&nbsp;rank<sub><em>i</em></sub>(<em>d</em>)
                  </span>
                </span>
              </span>
              <span className="eq-num">(1)</span>
            </div>
            <p>
              I default to <em>k</em>&nbsp;=&nbsp;60 (TREC original
              <span className="cite">
                [<a href="#ref-2">2</a>]
              </span>
              ). The constant matters less than the property:{" "}
              <em>poorly-ranked-but-frequent</em> documents survive;{" "}
              <em>well-ranked-but-orphaned</em> ones don't get blindly promoted.
            </p>

            <h3 className="subsec">3.2&nbsp;&nbsp;Confidence-gated classification</h3>
            <p>
              The kidney-pathology classifier in <em>Kidnex</em> (ResNet-50,
              four classes
              <span className="cite">
                [<a href="#ref-3">3</a>]
              </span>
              ) never returns a label without a calibrated probability. Below a
              threshold, the patient-facing copy says{" "}
              <mark>"this scan should be reviewed by a clinician before any action"</mark>{" "}
              — not as boilerplate, but as a hard control-flow branch.
            </p>

            <h3 className="subsec">3.3&nbsp;&nbsp;Citations as a first-class output</h3>
            <p>
              In <em>Kneen</em>, the streaming API emits{" "}
              <em>(token, source-anchor)</em> tuples, not bare tokens. The
              frontend renders each token as a clickable footnote that scrolls
              the original PDF to the highlighted passage. A missing anchor is a
              visible tell for hallucination — which makes the system honest by
              design, not by hope.
            </p>

            <div className="codebox">
              <span className="label">Algorithm 1 · Cited streaming response</span>
              <pre>
                <span className="keyword">def</span>{" "}
                <span className="var">stream_answer</span>(query, store):{"\n"}
                {"    "}
                <span className="comment"># §3.1 — fuse dense, lexical, HyDE retrievers</span>
                {"\n"}
                {"    "}chunks = rrf([{"\n"}
                {"        "}store.dense_search(query, k=20),{"\n"}
                {"        "}store.bm25_search(query, k=20),{"\n"}
                {"        "}store.dense_search(hyde(query), k=10),{"\n"}
                {"    "}])[:8]{"\n"}
                {"\n"}
                {"    "}
                <span className="comment">
                  # §3.3 — every token carries its evidence anchor
                </span>
                {"\n"}
                {"    "}
                <span className="keyword">for</span> tok, src{" "}
                <span className="keyword">in</span> llm.stream(prompt(query, chunks)):
                {"\n"}
                {"        "}
                <span className="keyword">yield</span> SSE(tok, citation=src.page_anchor)
              </pre>
            </div>

            {/* ============== §4 ============== */}
            <h2 className="sec" id="sec-4">
              <span className="section-num">4</span>Results at a Glance
            </h2>

            <table className="paper-table">
              <thead>
                <tr>
                  <th>System</th>
                  <th>Stack</th>
                  <th>Metric</th>
                  <th>Value</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td data-label="System"><em>Kidnex</em> — renal CT triage</td>
                  <td data-label="Stack">ResNet-50, LLM, Flask</td>
                  <td data-label="Metric">top-1 acc., 4-class</td>
                  <td data-label="Value" className="num">96.4%</td>
                  <td data-label="Status">research</td>
                </tr>
                <tr>
                  <td data-label="System"><em>Kneen</em> — cited doc-chat</td>
                  <td data-label="Stack">FastAPI, pgvector, React</td>
                  <td data-label="Metric">citation precision*</td>
                  <td data-label="Value" className="num">0.91</td>
                  <td data-label="Status">open source</td>
                </tr>
                <tr>
                  <td data-label="System">Pothole measurement</td>
                  <td data-label="Stack">Flask, OpenCV</td>
                  <td data-label="Metric">area MAPE, n=120</td>
                  <td data-label="Value" className="num">8.7%</td>
                  <td data-label="Status">CSIR intern</td>
                </tr>
                <tr>
                  <td data-label="System">AI-Studio test-case RAG</td>
                  <td data-label="Stack">internal, Redis, Docker</td>
                  <td data-label="Metric">engineer-accept rate</td>
                  <td data-label="Value" className="num">+34&nbsp;pp</td>
                  <td data-label="Status">production</td>
                </tr>
              </tbody>
              <caption>
                <strong>Table 1.</strong> Headline metrics across four shipped
                systems. *Citation precision = fraction of generated claims for
                which the cited span actually entails the claim, hand-graded on
                n=200 query-document pairs.
              </caption>
            </table>

            {/* ============== §5 ============== */}
            <h2 className="sec" id="sec-5">
              <span className="section-num">5</span>What I&apos;m Looking For
            </h2>
            <p>
              Every time I've tried to make a model <em>cleverer</em>, the
              gains were marginal. Every time I changed{" "}
              <em>what it looked at</em>, the gains were large. I want to keep
              working on that second problem — retrieval substrate, chunking
              strategy, evidence surfacing — in production, at scale, in domains
              where wrong answers have real consequences.
            </p>
            <p>
              I'm looking for roles in{" "}
              <strong>Applied AI / ML Engineering</strong>, with a preference
              for teams shipping production-grade RAG, retrieval, or
              computer-vision systems. Available for full-time from{" "}
              <strong>June 2026</strong>. Contact card is in{" "}
              <Link href="/about">About</Link>.
            </p>

            <section className="refs" aria-labelledby="refs-heading">
              <h2
                className="sec"
                id="refs-heading"
                style={{ margin: 0, border: "none", fontSize: 20 }}
              >
                <span className="section-num">§</span>References
              </h2>
              <details className="refs-collapse" open>
                <summary>References</summary>
                <ol>
                  <li id="ref-1">
                    <b>Suthar, S.</b>{" "}
                    <em>
                      A monocular pothole measurement pipeline using
                      contour-based segmentation.
                    </em>{" "}
                    Internship report, CSIR — Central Road Research Institute,
                    May 2025.
                  </li>
                  <li id="ref-2">
                    Cormack, G.&nbsp;V., Clarke, C.&nbsp;L.&nbsp;A., &amp;
                    Büttcher, S.{" "}
                    <em>
                      Reciprocal rank fusion outperforms Condorcet and
                      individual rank learning methods.
                    </em>{" "}
                    SIGIR &apos;09, pp. 758–759.
                  </li>
                  <li id="ref-3">
                    He, K., Zhang, X., Ren, S., &amp; Sun, J.{" "}
                    <em>Deep residual learning for image recognition.</em> CVPR
                    2016.
                  </li>
                  <li id="ref-4">
                    Gao, L., Ma, X., Lin, J., &amp; Callan, J.{" "}
                    <em>
                      Precise zero-shot dense retrieval without relevance
                      labels.
                    </em>{" "}
                    ACL 2023.
                  </li>
                </ol>
              </details>
            </section>

            <footer className="page-footer">
              <span>Samarth · Portfolio · 2026</span>
              <span>Page&nbsp;1&nbsp;/&nbsp;3</span>
            </footer>
          </article>

          <MarginNotes
            notes={[
              {
                label: "Format note",
                body: (
                  <>
                    Written as a preprint — the format I read most. Margin notes
                    are asides; hover any superscript for footnotes.
                  </>
                ),
              },
              {
                label: "Current status",
                body: (
                  <>
                    Employed at eInfochips AI-Studio · Jan 2026 — present.
                    Open to full-time roles from June 2026.
                  </>
                ),
              },
              {
                label: "Code",
                body: (
                  <>
                    Source on{" "}
                    <a
                      href="https://github.com/Samarth0016"
                      rel="noopener"
                      target="_blank"
                    >
                      github.com/Samarth0016
                    </a>
                    . <em>Kneen</em> is fully open-source.{" "}
                    <em>Kidnex</em> weights gated pending IRB clarification.
                  </>
                ),
              },
              {
                label: "Reproducibility",
                body: (
                  <>
                    Hover Figure 1 to inspect the pipeline. Equation (1) is the
                    same RRF formulation used in production at eInfochips —{" "}
                    <em>k</em>&nbsp;=&nbsp;60.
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
