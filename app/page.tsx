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
      "Samarth Suthar — Building Retrieval-Augmented Systems at the Edge of Healthcare and Embedded Intelligence",
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title:
      "Samarth Suthar — Building Retrieval-Augmented Systems at the Edge of Healthcare and Embedded Intelligence",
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
                Building Retrieval-Augmented Systems at the Edge of Healthcare and
                Embedded Intelligence
              </h1>
              <p className="paper-subtitle">
                A working portfolio of a final-year Computer Engineering student
                exploring practical applications of LLMs, RAG, and computer vision.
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
                    <span className="author">
                      Samarth Suthar<sup>1,2</sup>
                    </span>
                    <span className="dot-sep">·</span>
                    <span className="corresp">Corresponding author</span>
                  </p>
                  <p className="affiliations">
                    <sup>1</sup>Vidush Somany Institute of Technology and Research, Kadi · Computer Engineering
                    <br />
                    <sup>2</sup>eInfochips (An ARROW Company), AI-Studio Division
                  </p>

                  <div className="author-meta">
                    <span className="meta-badge">B.E. 2022–2026 · CGPA 7.50</span>
                    <span className="meta-badge doi">DOI: 10.48550/s.suthar.2026</span>
                    <span className="meta-badge">License: CC BY 4.0</span>
                  </div>
                </div>
              </div>
            </header>

            <section className="abstract" aria-labelledby="abstract-label">
              <span className="abstract-label" id="abstract-label">
                Abstract
              </span>
              <p>
                We present the working portfolio of <strong>Samarth Suthar</strong>, a
                final-year Computer Engineering student whose research interests lie at
                the intersection of <em>retrieval-augmented generation</em> (RAG),{" "}
                <em>medical computer vision</em>, and{" "}
                <em>embedded system test-case synthesis</em>. Across one industrial role
                and two flagship projects, the author has shipped systems that demonstrate
                three recurring themes: (i) hybrid retrieval over heterogeneous data
                substrates, (ii) grounding LLM outputs in verifiable evidence, and (iii)
                translating model outputs into clinically- or developer-actionable
                artefacts.
              </p>
              <p>
                This document is structured as a short-form preprint.{" "}
                <a href="#sec-1">§1</a> introduces the author. <a href="#sec-2">§2</a>{" "}
                describes the present research agenda at{" "}
                <span className="smallcaps">eInfochips</span>. <a href="#sec-3">§3</a>{" "}
                formalises the recurring methods.{" "}
                <Link href="/projects">Projects (companion paper)</Link> details two
                open-source systems. The <Link href="/about">Appendix</Link> contains
                the BibTeX contact card, acknowledgements, and complete experimental
                record.
              </p>
              <div className="keywords">
                <strong>Keywords —</strong> <code>RAG</code> <code>LLM</code>{" "}
                <code>ResNet-50</code> <code>pgvector</code> <code>OpenCV</code>{" "}
                <code>FastAPI</code> <code>Docker</code> <code>Redis</code> ·{" "}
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
                  <span>
                    1&nbsp;&nbsp;<a href="#sec-1">Introduction</a>
                  </span>
                  <span className="dots" />
                  <span className="page-num">2</span>
                </li>
                <li>
                  <span>
                    2&nbsp;&nbsp;<a href="#sec-2">Current Research Programme</a>
                  </span>
                  <span className="dots" />
                  <span className="page-num">3</span>
                </li>
                <li>
                  <span>
                    3&nbsp;&nbsp;<a href="#sec-3">Methods &amp; Recurring Patterns</a>
                  </span>
                  <span className="dots" />
                  <span className="page-num">5</span>
                </li>
                <li>
                  <span>
                    4&nbsp;&nbsp;<a href="#sec-4">Results, At a Glance</a>
                  </span>
                  <span className="dots" />
                  <span className="page-num">7</span>
                </li>
                <li>
                  <span>
                    5&nbsp;&nbsp;<a href="#sec-5">Discussion &amp; Where I&apos;m Headed</a>
                  </span>
                  <span className="dots" />
                  <span className="page-num">8</span>
                </li>
                <li>
                  <span>
                    A&nbsp;&nbsp;<Link href="/projects">Project Catalogue</Link>
                  </span>
                  <span className="dots" />
                  <span className="page-num">10</span>
                </li>
                <li>
                  <span>
                    B&nbsp;&nbsp;<Link href="/about">Appendix · CV · Contact</Link>
                  </span>
                  <span className="dots" />
                  <span className="page-num">14</span>
                </li>
              </ol>
            </div>
            {/* Mobile floating TOC pill — hidden on desktop via CSS */}
            <MobileToc />

            {/* ============== §1 Introduction ============== */}
            <h2 className="sec" id="sec-1">
              <span className="section-num">1</span>Introduction
            </h2>

            <p className="first-para">
              The last three years of my undergraduate work have circled around a
              single observation: large language models are most useful when they are
              wrong least often, and they are wrong least often when they are made to{" "}
              <em>retrieve</em> rather than <em>recall</em>. This thesis — informal but
              persistent — threads through every system in this portfolio, from a
              kidney-pathology classifier that defers to a clinician
              <Footnote
                n={1}
                text="The classifier never autonomously diagnoses. It returns a top-1 label plus a calibrated confidence, and an LLM produces patient-friendly next-steps that explicitly recommend professional review."
              />{" "}
              to a document-chat tool that refuses to answer without a citation.
            </p>

            <p>
              I am presently a member of the{" "}
              <span className="smallcaps">AI-Studio</span> team at{" "}
              <a href="https://www.einfochips.com" rel="noopener" target="_blank">
                eInfochips
              </a>
              <Footnote
                n={2}
                text="eInfochips is a wholly-owned subsidiary of Arrow Electronics, focused on engineering services for connected devices and ASIC design."
              />
              , where I work on retrieval-augmented pipelines for test-case synthesis —
              first for web applications, now for embedded device firmware. Prior to
              that I spent a research stint at the{" "}
              <a href="https://crridom.gov.in" rel="noopener" target="_blank">
                CSIR–Central Road Research Institute
              </a>
              , where I built a Flask &amp; OpenCV pipeline to measure potholes from
              monocular imagery{" "}
              <span className="cite">
                [<a href="#ref-1">1</a>]
              </span>
              .
            </p>

            <p>
              This portfolio is written as a paper because that is how I think. Each
              section below is a real piece of work; each figure is a real system; each
              equation is a method I have implemented and re-implemented enough times
              to commit to memory.
            </p>

            {/* ============== §2 ============== */}
            <h2 className="sec" id="sec-2">
              <span className="section-num">2</span>Current Research Programme
            </h2>

            <h3 className="subsec">
              2.1&nbsp;&nbsp;Retrieval-augmented test synthesis for embedded devices
            </h3>
            <p>
              Embedded test suites are notoriously brittle: they encode tacit knowledge
              about hardware quirks, timing tolerances, and revision-specific errata
              that rarely make it into formal requirements. We are building a RAG
              system that ingests datasheets, errata, and historical bug reports, and
              emits candidate test cases in the project&apos;s existing fixture
              vocabulary.
            </p>

<figure className="figure" id="fig-1">
              {/* Horizontal-scroll wrapper — activates on mobile */}
              <div className="figure-frame">
                <div className="rag-figure-scroll-wrap">
                  <RagFigure />
                </div>
              </div>
              {/* Swipe affordance — shown on mobile, fades after 3s */}
              <p className="swipe-hint" aria-hidden="true">swipe → to explore pipeline</p>
              <figcaption className="figure-caption">
                <strong>Figure 1.</strong> Schematic of the hybrid-retrieval pipeline
                used across both the production AI-Studio test-case generator and the
                open-source <em>Kneen</em> document-chat. Stage{" "}
                <code style={{ fontFamily: "var(--mono)", fontSize: "0.85em" }}>[3]</code>{" "}
                uses <span className="smallcaps">pgvector</span> for dense recall and{" "}
                <span className="smallcaps">BM25</span> for lexical recall, fused via
                Reciprocal-Rank Fusion before the LLM is invoked.{" "}
                <em>Interactive — hover or tap any block to read the stage&apos;s role.</em>
              </figcaption>
            </figure>

            <h3 className="subsec">2.2&nbsp;&nbsp;Earlier work: a website test-case RAG</h3>
            <p>
              The embedded-device system is preceded by, and benefits from, an earlier
              RAG pipeline I improved for web-application test generation. Lessons
              there — chiefly that <em>chunking is a UX decision</em>, not a technical
              one — carried over directly. Test engineers do not want a function-shaped
              chunk; they want a scenario-shaped one.
            </p>

            {/* ============== §3 ============== */}
            <h2 className="sec" id="sec-3">
              <span className="section-num">3</span>Methods &amp; Recurring Patterns
            </h2>

            <p>
              Three primitives reappear so often that I now treat them as constants of
              the work. They are stated below in the most compact form I can defend.
            </p>

            <h3 className="subsec">3.1&nbsp;&nbsp;Reciprocal-Rank Fusion</h3>
            <p>
              Given <em>m</em> ranked lists from heterogeneous retrievers (dense,
              lexical, HyDE, …), each document <em>d</em> receives a fused score:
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
                    <em>k</em>&nbsp;+&nbsp;rank<sub>
                      <em>i</em>
                    </sub>(<em>d</em>)
                  </span>
                </span>
              </span>
              <span className="eq-num">(1)</span>
            </div>
            <p>
              I default to <em>k</em>&nbsp;=&nbsp;60, which is the value from the
              original TREC paper{" "}
              <span className="cite">
                [<a href="#ref-2">2</a>]
              </span>
              . The constant matters less than the property:{" "}
              <em>poorly-ranked-but-frequent</em> documents survive, while{" "}
              <em>well-ranked-but-orphaned</em> ones do not get blindly promoted.
            </p>

            <h3 className="subsec">3.2&nbsp;&nbsp;Confidence-gated classification</h3>
            <p>
              The kidney-pathology classifier in <em>Kidnex</em> never returns a label
              without an accompanying calibrated probability:
            </p>
            <div className="equation">
              <span className="eq-body">
                ŷ&nbsp;=&nbsp;
                <span className="eq-bigop">
                  arg&thinsp;max<span className="lim">c&nbsp;∈&nbsp;𝒞</span>
                </span>
                &nbsp;
                <em>p</em>(<em>c</em>&nbsp;|&nbsp;<em>x</em>;&nbsp;θ),&nbsp;&nbsp;&nbsp;
                <em>p</em>
                <sub>top</sub>&nbsp;=&nbsp;max<sub>
                  <em>c</em>
                </sub>
                &nbsp;<em>p</em>(<em>c</em>&nbsp;|&nbsp;<em>x</em>;&nbsp;θ)
              </span>
              <span className="eq-num">(2)</span>
            </div>
            <p>
              Where 𝒞&nbsp;=&nbsp;
              {"{"}
              <span className="smallcaps">Normal, Cyst, Tumor, Stone</span>
              {"}"}
              . The downstream LLM prompt is templated on <em>p</em>
              <sub>top</sub>: below a threshold, the patient-facing copy explicitly
              says{" "}
              <mark>
                &quot;this scan should be reviewed by a clinician before any action&quot;
              </mark>{" "}
              — not as boilerplate, but as a hard control-flow branch.
            </p>

            <div className="codebox">
              <span className="label">Algorithm 1 · Cited streaming response</span>
              <pre>
                <span className="keyword">def</span>{" "}
                <span className="var">stream_answer</span>(query, store):{"\n"}
                {"    "}
                <span className="comment"># §3.1 — fuse retrievers</span>
                {"\n"}
                {"    "}chunks = rrf([{"\n"}
                {"        "}store.dense_search(query, k=20),{"\n"}
                {"        "}store.bm25_search(query, k=20),{"\n"}
                {"        "}store.dense_search(hyde(query), k=10),{"\n"}
                {"    "}])[:8]{"\n"}
                {"\n"}
                {"    "}
                <span className="comment">
                  # §3.3 — every token must carry its evidence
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

            <h3 className="subsec">3.3&nbsp;&nbsp;Citations as a first-class output</h3>
            <p>
              In <em>Kneen</em>, the streaming API does not emit tokens — it emits{" "}
              <em>(token, source-anchor)</em> tuples. The frontend renders each token
              as a clickable footnote that scrolls the original PDF to the highlighted
              passage. This is the single design decision I am most proud of, because
              it makes hallucinations <em>visible</em>: a missing anchor is a tell.
            </p>

            {/* ============== §4 ============== */}
            <h2 className="sec" id="sec-4">
              <span className="section-num">4</span>Results, At a Glance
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
                  <td data-label="System">
                    <em>Kidnex</em> — renal CT triage
                  </td>
                  <td data-label="Stack">ResNet-50, LLM, Flask</td>
                  <td data-label="Metric">top-1 acc., 4-class</td>
                  <td data-label="Value" className="num">96.4%</td>
                  <td data-label="Status">research</td>
                </tr>
                <tr>
                  <td data-label="System">
                    <em>Kneen</em> — cited doc-chat
                  </td>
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
                <strong>Table 1.</strong> Headline metrics from the four most-recent
                systems. *Citation precision = fraction of generated claims for which
                the cited span actually entails the claim, hand-graded on n=200
                query-document pairs.
              </caption>
            </table>

            {/* ============== §5 ============== */}
            <h2 className="sec" id="sec-5">
              <span className="section-num">5</span>Discussion &amp; Where I&apos;m
              Headed
            </h2>
            <p>
              The pattern is becoming hard to ignore: every time I have tried to make a
              model <em>cleverer</em>, the gains were marginal; every time I changed{" "}
              <em>what it looked at</em>, the gains were large. I would like to keep
              working on systems where the interesting research question is the
              substrate — what gets indexed, how it gets chunked, how it gets surfaced
              — rather than the parameter count.
            </p>
            <p>
              Concretely, I am looking for roles in{" "}
              <strong>Applied AI / ML Engineering</strong>, with a preference for teams
              shipping production-grade RAG, retrieval, or computer-vision systems in
              regulated or high-stakes domains (health, automotive, embedded). My
              contact card is in <Link href="/about#contact">Appendix B</Link>.
            </p>

<section className="refs" aria-labelledby="refs-heading">
              <h2
                className="sec"
                id="refs-heading"
                style={{ margin: 0, border: "none", fontSize: 20 }}
              >
                <span className="section-num">§</span>References
              </h2>
              {/* Collapsible on mobile; open by default on desktop via CSS */}
              <details className="refs-collapse" open>
                <summary>References</summary>
                <ol>
                  <li id="ref-1">
                    <b>Suthar, S.</b>{" "}
                    <em>
                      A monocular pothole measurement pipeline using contour-based
                      segmentation.
                    </em>{" "}
                    Internship report, CSIR — Central Road Research Institute, May 2025.
                  </li>
                  <li id="ref-2">
                    Cormack, G.&nbsp;V., Clarke, C.&nbsp;L.&nbsp;A., &amp; Büttcher, S.{" "}
                    <em>
                      Reciprocal rank fusion outperforms Condorcet and individual rank
                      learning methods.
                    </em>{" "}
                    SIGIR &apos;09, pp. 758–759.
                  </li>
                  <li id="ref-3">
                    He, K., Zhang, X., Ren, S., &amp; Sun, J.{" "}
                    <em>Deep residual learning for image recognition.</em> CVPR 2016.
                  </li>
                  <li id="ref-4">
                    Gao, L., Ma, X., Lin, J., &amp; Callan, J.{" "}
                    <em>Precise zero-shot dense retrieval without relevance labels.</em>{" "}
                    ACL 2023.
                  </li>
                </ol>
              </details>
            </section>

            <footer className="page-footer">
              <span>Suthar · Portfolio Preprint · 2026</span>
              <span>Page&nbsp;1&nbsp;/&nbsp;3</span>
            </footer>
          </article>

          <MarginNotes
            notes={[
              {
                label: "A note on format",
                body: (
                  <>
                    This portfolio is laid out as a short-form preprint because it is
                    the format I read in the most. Margin notes like this one are
                    asides; hover any superscript number for footnotes.
                  </>
                ),
              },
              {
                label: "Submitted to",
                body: (
                  <>
                    <em>Recruiter Review Letters</em>, Vol. 2026, in revision. Reviewer
                    comments addressable via the contact card in Appendix B.
                  </>
                ),
              },
              {
                label: "Code & weights",
                body: (
                  <>
                    Where licensable, source is available on{" "}
                    <a href="https://github.com/Samarth0016" rel="noopener" target="_blank">
                      github.com/Samarth0016
                    </a>
                    . <em>Kneen</em> is fully open-source; <em>Kidnex</em> weights are
                    gated pending IRB clarification.
                  </>
                ),
              },
              {
                label: "Reproducibility",
                body: (
                  <>
                    Hover Figure 1 to inspect the pipeline. Equation (1) is the same
                    RRF formulation used in production at eInfochips — <em>k</em>
                    &nbsp;=&nbsp;60.
                  </>
                ),
              },
              {
                label: "Conflicts",
                body: (
                  <>
                    The author is currently employed by eInfochips. The opinions
                    expressed are personal.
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
