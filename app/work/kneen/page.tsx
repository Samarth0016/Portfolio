import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Kneen",
  description: "A document chat that tracks which parts of your document you’ve never asked about, and suggests the questions you’re missing.",
  alternates: { canonical: "/work/kneen" },
  openGraph: {
    type: "website",
    title: "Kneen",
    description: "A document chat that tracks which parts of your document you’ve never asked about, and suggests the questions you’re missing.",
    url: "/work/kneen",
  },
};

export default function KneenPage() {
  return (
    <div className="page page-end">
<nav className="topbar" aria-label="Site"><Link href="/">Samarth Suthar</Link></nav>

<main id="content">
<header className="detail-head">
<h1 className="t-name">Kneen</h1>
<p className="t-lead">A document chat that tracks which parts of your document you’ve never asked about, and suggests the questions you’re missing.</p>
<dl className="facts grid">
<dt>Year</dt><dd className="t-meta" style={{ fontSize: "var(--text-2)", color: "var(--ink)" }}>2026</dd>
<dt>Role</dt><dd>Independent project, sole developer</dd>
<dt>Stack</dt><dd>FastAPI, PostgreSQL with pgvector, React, Server-Sent Events, several LLM backends</dd>
</dl>
</header>

<section className="section grid" aria-labelledby="h-problem">
<h2 id="h-problem" className="col-label t-label">Problem</h2>
<div className="col-text">
<p className="prose">Document chat answers what you ask. It can’t show you what you never thought to ask, so whole sections of a long document go unread. I wanted the tool to point at the parts I haven’t looked at yet.</p>
</div>
</section>

<section className="section grid" aria-labelledby="h-how">
<h2 id="h-how" className="col-label t-label">How it works</h2>
<div className="col-main">

<figure className="diagram diagram--wide only-wide">
<svg viewBox="0 0 840 340" role="img" aria-label="Diagram. Top: a document is chunked and embedded into PostgreSQL with pgvector, which stores documents, chunk vectors and hit counts. Middle: your question is embedded, the closest chunks are retrieved, and an LLM streams an answer over SSE with citations. Bottom: chunks that are never retrieved are dead zones; an LLM turns them into questions you haven’t asked yet, and a dashed line feeds those back to where you ask questions.">
<text className="d-meta" x="16" y="28">document</text>
<rect className="d-node" x="16.5" y="38.5" width="34" height="44"></rect>
<path className="d-soft" d="M23 50 H44 M23 58 H40 M23 66 H44 M23 74 H38"></path>
<path className="d-line" d="M56 60 H84 M79 56.5 L84 60 L79 63.5"></path>
<text className="d-text" x="92" y="64">chunk</text>
<path className="d-line" d="M136 60 H160 M155 56.5 L160 60 L155 63.5"></path>
<text className="d-text" x="168" y="64">embed</text>
<path className="d-line" d="M214 60 H324 M319 56.5 L324 60 L319 63.5"></path>

<rect className="d-node" x="330.5" y="36.5" width="150" height="170"></rect>
<text className="d-text" x="344" y="62">PostgreSQL</text>
<text className="d-meta" x="344" y="80">+ pgvector</text>
<text className="d-meta" x="344" y="150">documents</text>
<text className="d-meta" x="344" y="168">chunk vectors</text>
<text className="d-meta" x="344" y="186">hit counts</text>

<text className="d-text" x="16" y="184">your question</text>
<path className="d-line" d="M110 180 H160 M155 176.5 L160 180 L155 183.5"></path>
<text className="d-text" x="168" y="184">embed</text>
<path className="d-line" d="M214 180 H324 M319 176.5 L324 180 L319 183.5"></path>

<path className="d-line" d="M481 120 H506 M501 116.5 L506 120 L501 123.5"></path>
<text className="d-text" x="514" y="124">top chunks</text>
<path className="d-line" d="M592 120 H616 M611 116.5 L616 120 L611 123.5"></path>
<text className="d-text" x="624" y="124">LLM</text>
<path className="d-line" d="M658 120 H682 M677 116.5 L682 120 L677 123.5"></path>
<text className="d-text" x="690" y="124">answer over SSE</text>
<text className="d-meta" x="690" y="142">with citations</text>

<path className="d-line" d="M405 207 V270"></path>
<text className="d-text" x="356" y="294">never retrieved</text>
<text className="d-meta" x="356" y="312">= dead zones</text>
<path className="d-line" d="M348 290 H300 M305 286.5 L300 290 L305 293.5"></path>
<text className="d-text" x="262" y="294">LLM</text>
<path className="d-line" d="M254 290 H150 M155 286.5 L150 290 L155 293.5"></path>
<text className="d-text" x="16" y="286">questions you</text>
<text className="d-text" x="16" y="304">haven’t asked yet</text>
<path className="d-line d-dash" d="M40 270 V196"></path>
<path className="d-line" d="M36.5 199 L40 194 L43.5 199"></path>
</svg>
</figure>

<figure className="diagram only-narrow" style={{ aspectRatio: "340 / 400" }}>
<svg viewBox="0 0 340 400" role="img" aria-label="Diagram, top to bottom. A document is chunked and embedded; your question is embedded. Both go into PostgreSQL with pgvector, which stores documents, vectors and hit counts. On the left, the top chunks go to an LLM that answers over SSE with citations. On the right, never-retrieved chunks go to an LLM that writes questions you haven’t asked yet, which loop back to where you ask.">
<text className="d-text" x="16" y="28">document</text>
<text className="d-text" x="184" y="28">your question</text>
<path className="d-line" d="M40 38 V62 M36.5 57 L40 62 L43.5 57 M208 38 V62 M204.5 57 L208 62 L211.5 57"></path>
<text className="d-text" x="16" y="84">chunk, embed</text>
<text className="d-text" x="184" y="84">embed</text>
<path className="d-line" d="M40 94 V122 M36.5 117 L40 122 L43.5 117 M208 94 V122 M204.5 117 L208 122 L211.5 117"></path>
<rect className="d-node" x="16.5" y="128.5" width="307" height="64"></rect>
<text className="d-text" x="28" y="154">PostgreSQL + pgvector</text>
<text className="d-meta" x="28" y="176">documents · vectors · hit counts</text>
<path className="d-line" d="M40 193 V222 M36.5 217 L40 222 L43.5 217 M208 193 V222 M204.5 217 L208 222 L211.5 217"></path>
<text className="d-text" x="16" y="244">top chunks</text>
<text className="d-text" x="184" y="244">never retrieved</text>
<path className="d-line" d="M40 254 V282 M36.5 277 L40 282 L43.5 277 M208 254 V282 M204.5 277 L208 282 L211.5 277"></path>
<text className="d-text" x="16" y="304">LLM</text>
<text className="d-text" x="184" y="304">LLM</text>
<path className="d-line" d="M40 314 V342 M36.5 337 L40 342 L43.5 337 M208 314 V342 M204.5 337 L208 342 L211.5 337"></path>
<text className="d-text" x="16" y="364">answer over SSE</text>
<text className="d-meta" x="16" y="382">with citations</text>
<text className="d-text" x="184" y="364">questions you</text>
<text className="d-text" x="184" y="382">haven’t asked yet</text>
<path className="d-line d-dash" d="M310 373 H330 V24 H282"></path>
<path className="d-line" d="M287 20.5 L282 24 L287 27.5"></path>
</svg>
</figure>

<ol className="steps">
<li><b>Ingest.</b> A document is split into chunks and embedded into PostgreSQL with pgvector, in the same database as the documents.</li>
<li><b>Answer.</b> A question retrieves the closest chunks by cosine similarity. The model streams its answer token by token over SSE, with inline citations to those chunks.</li>
<li><b>Find the gaps.</b> Every retrieval is counted per chunk. Chunks that are never retrieved are dead zones, and an LLM turns them into “Questions you haven’t asked yet”. Document Insights also shows coverage and the most-referenced sections.</li>
</ol>
</div>
</section>

<section className="section grid" aria-labelledby="h-decisions">
<h2 id="h-decisions" className="col-label t-label">Decisions</h2>
<ul className="col-text points" style={{ marginTop: "0" }}>
<li><b>pgvector in Postgres, not a separate vector database.</b> Vectors, documents and hit counts live together, so “what’s similar” and “what’s never been used” are queries on the same tables.</li>
<li><b>Count use per chunk, not per document.</b> Coverage only helps if it points at a passage you can open and read.</li>
<li><b>Cite while streaming.</b> Citations map to retrieved chunks as tokens arrive, so a source appears with its sentence, not after the answer.</li>
<li><b>Turn gaps into questions.</b> A list of unread chunks is a chore. A question is something you want answered.</li>
</ul>
</section>

<section className="section grid" aria-labelledby="h-next">
<h2 id="h-next" className="col-label t-label">Next</h2>
<div className="col-main row-list--plain">
<div className="row">
<div className="row-text">
<p className="t-meta">2025 · independent</p>
<h3 className="row-name">Kidnex</h3>
<p className="row-idea">Classifies a kidney CT scan, then reads the result alongside your history to suggest next steps over time.</p>
</div>
</div>
</div>
</section>
</main>

<Contact />
    </div>
  );
}
