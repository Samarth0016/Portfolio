import type { Metadata } from "next";
import Link from "next/link";
import { PreprintHeader } from "@/components/PreprintHeader";
import { MarginNotes } from "@/components/MarginNotes";
import { BibtexCopy } from "@/components/BibtexCopy";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About · Appendix · Contact",
  description:
    "About Samarth Suthar — Computer Engineering B.E. (2022–2026), AI/ML engineer at eInfochips AI-Studio, formerly CSIR-CRRI research intern. CV, skill matrix, achievements, BibTeX citation, and contact details.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About / Appendix · Contact — Suthar, S. [arXiv:2026.0519v3, App. B]",
    description:
      "Curriculum Vitae, skill matrix, achievements, BibTeX, and contact details for Samarth Suthar.",
    url: `${SITE.url}/about`,
    type: "profile",
    firstName: "Samarth",
    lastName: "Suthar",
  },
};

type Skill = { family: string; tools: string; rating: 3 | 4 | 5 };
const SKILLS: Skill[] = [
  {
    family: "Generative AI",
    tools: "LLM prompting, structured output, function-calling, evals",
    rating: 4,
  },
  {
    family: "Retrieval & RAG",
    tools: "pgvector, BM25, RRF, HyDE, reranking, chunking strategy",
    rating: 5,
  },
  {
    family: "Deep learning",
    tools: "PyTorch, transfer-learning (ResNet), fine-tuning, calibration",
    rating: 3,
  },
  {
    family: "Computer vision",
    tools: "OpenCV, classical pipelines, CT image preprocessing",
    rating: 4,
  },
  {
    family: "Backend",
    tools: "FastAPI, Flask, Python, SSE / streaming, Postgres / DBMS",
    rating: 4,
  },
  {
    family: "Infra",
    tools: "Docker, Redis, Postgres + pgvector, basic Linux ops",
    rating: 3,
  },
  {
    family: "Algorithms",
    tools: "300+ problems on LeetCode / Codeforces / GFG; 5 LC badges",
    rating: 4,
  },
];

function Rating({ value }: { value: number }) {
  return (
    <span className="rating">
      <span className="cells">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={`cell ${i < value ? "on" : "off"}`} />
        ))}
      </span>
      <span className="label">{value} / 5</span>
    </span>
  );
}

const BIBTEX_PLAIN = `@misc{suthar2026portfolio,
  author       = {Suthar, Samarth},
  title        = {Building Retrieval-Augmented Systems at the
                  Edge of Healthcare and Embedded Intelligence},
  howpublished = {Working portfolio (arXiv:2026.0519v3)},
  year         = {2026},
  month        = {may},
  institution  = {eInfochips, An ARROW Company; VSITR Kadi},
  email        = {sutharsamarth16@gmail.com},
  url          = {https://github.com/Samarth0016},
  keywords     = {RAG, LLM, pgvector, ResNet-50, OpenCV},
  note         = {In revision; recruiter comments welcome.},
}`;

export default function AboutPage() {
  return (
    <>
      <PreprintHeader meta="[cs.AI]  App. B · CV & Contact" />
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
                Appendix B · Curriculum Vitae &amp; correspondence
              </div>
              <h1 className="paper-title">About the Author</h1>
              <p className="paper-subtitle">
                A formal record of training, employment, and the experiments that did
                not make it into the main paper.
              </p>
            </header>

            {/* B.1 */}
            <h2 className="sec" id="bio">
              <span className="section-num">B.1</span>Author note
            </h2>
            <p className="first-para">
              Samarth Suthar is a final-year Computer Engineering undergraduate at the
              Vidush Somany Institute of Technology and Research, Kadi (2022 — 2026),
              and a contributor at eInfochips&apos; AI-Studio division. His work
              centres on retrieval-augmented generation, medical computer vision, and
              the engineering questions that arise when language models are made to
              ground their outputs in evidence.
            </p>
            <p>
              He has authored, contributed to, or shipped a renal-pathology classifier
              (<em>Kidnex</em>), an open-source cited-RAG document-chat (<em>Kneen</em>
              ), a pothole-measurement pipeline at{" "}
              <span className="smallcaps">CSIR · CRRI</span>, and the production
              embedded-test-case RAG inside AI-Studio. He has solved more than three
              hundred algorithm problems across LeetCode, Codeforces, and
              GeeksforGeeks, and graduated from NPTEL&apos;s{" "}
              <em>Python for Data Science</em> in the top 2% of his cohort.
            </p>

            {/* B.2 */}
            <h2 className="sec" id="exp">
              <span className="section-num">B.2</span>Experimental record
            </h2>

            <h3 className="subsec">B.2.1&nbsp;&nbsp;Employment</h3>

            <div className="timeline-item">
              <div className="dot" />
              <div className="when">Jan 2026 — present · current affiliation</div>
              <div className="what">eInfochips, an Arrow Electronics company</div>
              <div className="where">AI-Studio division · Generative AI / RAG</div>
              <ul className="paper-list" style={{ marginTop: 4 }}>
                <li>
                  Architecting a RAG system for{" "}
                  <em>embedded-device test-case generation</em> — ingesting datasheets,
                  errata, and historical bug reports.
                </li>
                <li>
                  Authoring the next-generation retrieval pipeline for AI-Studio&apos;s{" "}
                  <em>website test-case generator</em>; lifted engineer-accept rate by
                  34 pp on the internal benchmark.
                </li>
                <li>
                  Productionising RAG primitives (hybrid retrieval, HyDE, reranking) as
                  reusable internal libraries in Python.
                </li>
              </ul>
            </div>

            <div className="timeline-item">
              <div className="dot past" />
              <div className="when">Feb 2025 — May 2025 · research internship</div>
              <div className="what">CSIR — Central Road Research Institute</div>
              <div className="where">
                Research intern · Computer vision for civil infrastructure
              </div>
              <ul className="paper-list" style={{ marginTop: 4 }}>
                <li>
                  Built a Flask + OpenCV pipeline to measure pothole area from
                  monocular phone imagery, with a reference object for scale.
                </li>
                <li>
                  Achieved <strong>8.7% MAPE</strong> on a 120-sample field set; the
                  project brief required &lt;15%.
                </li>
                <li>
                  Internship deliverable detailed in{" "}
                  <Link href="/projects#pothole">Appendix A.3</Link>.
                </li>
              </ul>
            </div>

            <h3 className="subsec">B.2.2&nbsp;&nbsp;Education</h3>

            <div className="timeline-item">
              <div className="dot edu" />
              <div className="when">2022 — 2026 · in progress</div>
              <div className="what">B.E., Computer Engineering</div>
              <div className="where">
                Vidush Somany Institute of Technology and Research, Kadi · CGPA 7.50 /
                10
              </div>
              <div className="where-edu">
                Coursework relevant to the present work:{" "}
                <em>
                  Operating Systems, DBMS, Distributed Systems, Computer Vision
                  (elective), Statistical Methods.
                </em>
              </div>
            </div>

            {/* B.3 */}
            <h2 className="sec" id="skills">
              <span className="section-num">B.3</span>Skill matrix
            </h2>

            <table className="paper-table">
              <thead>
                <tr>
                  <th style={{ width: "30%" }}>Family</th>
                  <th>Tools &amp; techniques</th>
                  <th style={{ width: "20%" }}>Self-rated</th>
                </tr>
              </thead>
              <tbody>
                {SKILLS.map((s) => (
                  <tr key={s.family}>
                    <td>
                      <strong>{s.family}</strong>
                    </td>
                    <td>{s.tools}</td>
                    <td>
                      <Rating value={s.rating} />
                    </td>
                  </tr>
                ))}
              </tbody>
              <caption>
                <strong>Table 3.</strong> Self-reported competency across the families
                of work that recur in this portfolio. The five-point scale is
                intentionally coarse: I would rather under-promise than over-claim.
              </caption>
            </table>

            {/* B.4 */}
            <h2 className="sec" id="achievements">
              <span className="section-num">B.4</span>Achievements &amp; awards
            </h2>

            <ul className="paper-list">
              <li>
                <strong>300+ algorithm problems solved</strong> across LeetCode,
                Codeforces, and GeeksforGeeks; <em>five</em> achievement badges on
                LeetCode covering streaks and topic-specific milestones.
              </li>
              <li>
                <strong>NPTEL · Python for Data Science</strong> — 84% final mark;{" "}
                <em>top 2%</em> of national cohort (Swayam programme).
              </li>
              <li>
                <strong>CSIR — CRRI internship</strong> — brief delivered; pipeline
                beat the brief&apos;s accuracy target by 6+ percentage points.
              </li>
              <li>
                <strong>Open-source maintainer</strong> — <em>Kneen</em> (cited-RAG
                document chat), released under permissive licence.
              </li>
            </ul>

            {/* B.5 Contact */}
            <h2 className="sec" id="contact">
              <span className="section-num">B.5</span>Correspondence
            </h2>

            <p>
              Recruiters, collaborators, and curious peers are welcome. The fastest
              channel is email; for project source, the linked GitHub. The fully
              formatted BibTeX record below is for the meta-paper-inclined.
            </p>

            <div className="contact-grid">
              <a className="contact-card" href="mailto:sutharsamarth16@gmail.com">
                <div className="label">Email · primary</div>
                <div className="value">sutharsamarth16@gmail.com</div>
              </a>
              <a className="contact-card" href="tel:+919106264107">
                <div className="label">Telephone</div>
                <div className="value">+91 91062 64107</div>
              </a>
              <a
                className="contact-card"
                href="https://github.com/Samarth0016"
                rel="noopener"
                target="_blank"
              >
                <div className="label">GitHub</div>
                <div className="value">@Samarth0016</div>
              </a>
              <a
                className="contact-card"
                href="https://www.linkedin.com/in/samarth-suthar/"
                rel="noopener"
                target="_blank"
              >
                <div className="label">LinkedIn</div>
                <div className="value">samarth-suthar</div>
              </a>
              <a
                className="contact-card"
                href="https://leetcode.com/u/samarth_suthar/"
                rel="noopener"
                target="_blank"
              >
                <div className="label">LeetCode</div>
                <div className="value">samarth_suthar</div>
              </a>
              <div className="contact-card">
                <div className="label">Location</div>
                <div className="value plain">Gujarat, India · UTC+05:30</div>
              </div>
            </div>

            <h4 className="subsubsec" style={{ marginTop: 24 }}>
              Cite this portfolio
            </h4>
            <p>
              Should the reader wish to refer back to this document in writing, the
              canonical BibTeX entry is below. The{" "}
              <code
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: "0.9em",
                  background: "var(--paper-tint)",
                  padding: "1px 4px",
                  border: "0.5px solid var(--rule)",
                }}
              >
                copy
              </code>{" "}
              button copies the entry to clipboard.
            </p>

            <BibtexCopy plain={BIBTEX_PLAIN}>
              <span className="bib-key">@misc</span>{"{suthar2026portfolio,"}
              {"\n"}
              {"  "}
              <span className="bib-field">author</span>
              {"       = "}
              <span className="bib-string">{"{Suthar, Samarth}"}</span>,{"\n"}
              {"  "}
              <span className="bib-field">title</span>
              {"        = "}
              <span className="bib-string">
                {"{Building Retrieval-Augmented Systems at the\n                  Edge of Healthcare and Embedded Intelligence}"}
              </span>
              ,{"\n"}
              {"  "}
              <span className="bib-field">howpublished</span>
              {" = "}
              <span className="bib-string">
                {"{Working portfolio (arXiv:2026.0519v3)}"}
              </span>
              ,{"\n"}
              {"  "}
              <span className="bib-field">year</span>
              {"         = "}
              <span className="bib-string">{"{2026}"}</span>,{"\n"}
              {"  "}
              <span className="bib-field">month</span>
              {"        = "}
              <span className="bib-string">{"{may}"}</span>,{"\n"}
              {"  "}
              <span className="bib-field">institution</span>
              {"  = "}
              <span className="bib-string">
                {"{eInfochips, An ARROW Company; VSITR Kadi}"}
              </span>
              ,{"\n"}
              {"  "}
              <span className="bib-field">email</span>
              {"        = "}
              <span className="bib-string">
                {"{sutharsamarth16@gmail.com}"}
              </span>
              ,{"\n"}
              {"  "}
              <span className="bib-field">url</span>
              {"          = "}
              <span className="bib-string">
                {"{https://github.com/Samarth0016}"}
              </span>
              ,{"\n"}
              {"  "}
              <span className="bib-field">keywords</span>
              {"     = "}
              <span className="bib-string">
                {"{RAG, LLM, pgvector, ResNet-50, OpenCV}"}
              </span>
              ,{"\n"}
              {"  "}
              <span className="bib-field">note</span>
              {"         = "}
              <span className="bib-string">
                {"{In revision; recruiter comments welcome.}"}
              </span>
              ,{"\n"}
              {"}"}
            </BibtexCopy>

            {/* B.6 */}
            <h2 className="sec" id="ack">
              <span className="section-num">B.6</span>Acknowledgements
            </h2>
            <p>
              Thanks are owed to the AI-Studio team at eInfochips for the latitude to
              ship the embedded-test-case RAG into a real product, and to the mentors
              at CSIR — CRRI who tolerated my insistence on doing the pothole work in
              OpenCV rather than a pre-trained YOLO. Thanks also to the maintainers of{" "}
              <span className="smallcaps">pgvector</span>,{" "}
              <span className="smallcaps">FastAPI</span>, and the original{" "}
              <span className="smallcaps">PyTorch</span> ResNet weights — standing on
              shoulders, as ever. The remaining errors and overclaims in this document
              are entirely the author&apos;s.
            </p>

            {/* B.7 */}
            <h2 className="sec" id="statements">
              <span className="section-num">B.7</span>Statements
            </h2>

            <h4 className="subsubsec">Availability</h4>
            <p>
              Open to <strong>full-time roles</strong> from June 2026; open to{" "}
              <strong>internships and contract work</strong> immediately. Remote,
              India-based, or relocation-friendly.
            </p>

            <h4 className="subsubsec">Funding</h4>
            <p>
              This portfolio was self-funded. No external sponsor. Coffee was sourced
              internally.
            </p>

            <h4 className="subsubsec">Competing interests</h4>
            <p>
              The author is currently employed by eInfochips (Arrow). All opinions
              expressed are personal and do not represent the position of his employer.
            </p>

            <h4 className="subsubsec">Data &amp; code availability</h4>
            <p>
              <em>Kneen</em>: open source, see GitHub. <em>Kidnex</em>: code on
              request, weights gated by dataset licence. <em>Pothole work</em>:
              deliverable property of CSIR — CRRI; technique reproducible from{" "}
              <Link href="/projects#pothole">A.3</Link>.
            </p>

            <footer className="page-footer">
              <span>Suthar · Appendix · 2026</span>
              <span>Page&nbsp;3&nbsp;/&nbsp;3 · End of document</span>
            </footer>
          </article>

          <MarginNotes
            notes={[
              {
                label: "Quick links",
                body: (
                  <>
                    <a href="#contact">B.5 Contact ↓</a>
                    <br />
                    <a href="#exp">B.2 Experience ↓</a>
                    <br />
                    <a href="#skills">B.3 Skill matrix ↓</a>
                    <br />
                    <a href="#ack">B.6 Acknowledgements ↓</a>
                  </>
                ),
              },
              {
                label: "Reading time",
                body: (
                  <>
                    ≈ 6 minutes at a relaxed pace. The skill matrix (Table 3) is the
                    densest single artefact.
                  </>
                ),
              },
              {
                label: "Self-rating note",
                body: (
                  <>
                    I rate myself conservatively. A &quot;4 / 5&quot; means I have
                    shipped something non-trivial; a &quot;5 / 5&quot; means I have
                    shipped something <em>and</em> someone else has used it without my
                    help.
                  </>
                ),
              },
              {
                label: "Errata",
                body: (
                  <>
                    If you find a factual error in this document, please email it to{" "}
                    <a href="mailto:sutharsamarth16@gmail.com">
                      the corresponding author
                    </a>
                    ; a v4 will incorporate fixes.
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
