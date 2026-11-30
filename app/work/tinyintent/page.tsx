import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "TinyIntent",
  description: "A 0.5B model on a budget phone’s CPU turns speech into actions, in an app that cannot reach the network.",
  alternates: { canonical: "/work/tinyintent" },
  openGraph: {
    type: "website",
    title: "TinyIntent",
    description: "A 0.5B model on a budget phone’s CPU turns speech into actions, in an app that cannot reach the network.",
    url: "/work/tinyintent",
  },
};

export default function TinyIntentPage() {
  return (
    <div className="page page-end">
<nav className="topbar" aria-label="Site"><Link href="/">Samarth Suthar</Link></nav>

<main id="content">
<header className="detail-head">
<h1 className="t-name">TinyIntent</h1>
<p className="t-lead">A 0.5B model on a budget phone’s CPU turns speech into actions, in an app that cannot reach the network.</p>
<dl className="facts grid">
<dt>Year</dt><dd className="t-meta" style={{ fontSize: "var(--text-2)", color: "var(--ink)" }}>2026</dd>
<dt>Role</dt><dd>Independent project: data, fine-tuning, evaluation and the Android app</dd>
<dt>Stack</dt><dd>Qwen2.5-0.5B, LoRA, llama.cpp, React Native, Kotlin</dd>
<dt>Device</dt><dd>Samsung Galaxy A32 4G, CPU only</dd>
</dl>
</header>

<section className="section grid" aria-labelledby="h-problem">
<h2 id="h-problem" className="col-label t-label">Problem</h2>
<div className="col-text">
<p className="prose">Voice assistants need a server, a data plan and a fast phone. People on 4 GB phones with patchy, expensive data get left out. Could a 0.5B model on a 2021 budget phone do the job reliably, offline?</p>
</div>
</section>

<section className="section grid" aria-labelledby="h-how">
<h2 id="h-how" className="col-label t-label">How it works</h2>
<div className="col-main">

<figure className="diagram only-wide" style={{ aspectRatio: "840 / 260" }}>
<svg viewBox="0 0 840 260" role="img" aria-label="Diagram, all inside a dashed boundary marked on the phone, the app has no INTERNET permission. You speak; an offline recognizer, checked to have no network access, produces text; Qwen2.5-0.5B with LoRA, quantized to Q4_K_M at 379 MB on the CPU, outputs JSON. The JSON is schema-checked with one grammar retry if invalid; code does the date and time arithmetic; Kotlin fires the Android action across 14 intents; you tap Save, Send or Call.">
<rect className="d-soft d-dash" x="8.5" y="8.5" width="823" height="243" rx="2"></rect>
<text className="d-meta" x="24" y="36">on the phone · the app has no INTERNET permission</text>
<text className="d-text" x="32" y="100">you speak</text>
<path className="d-line" d="M102 96 H128 M123 92.5 L128 96 L123 99.5"></path>
<text className="d-text" x="136" y="100">offline recognizer</text>
<text className="d-meta" x="136" y="118">checked: no network</text>
<path className="d-line" d="M268 96 H294 M289 92.5 L294 96 L289 99.5"></path>
<text className="d-text" x="302" y="100">text</text>
<path className="d-line" d="M336 96 H364 M359 92.5 L364 96 L359 99.5"></path>
<rect className="d-node" x="372.5" y="72.5" width="196" height="48"></rect>
<text className="d-text" x="384" y="93">Qwen2.5-0.5B, LoRA</text>
<text className="d-meta" x="384" y="111">Q4_K_M · 379 MB · CPU</text>
<path className="d-line" d="M569 96 H594 M589 92.5 L594 96 L589 99.5"></path>
<text className="d-text" x="602" y="100">JSON</text>
<path className="d-line" d="M617 108 V148 H40 V182 M36.5 177 L40 182 L43.5 177"></path>
<text className="d-text" x="32" y="204">schema check</text>
<text className="d-meta" x="32" y="222">retry once if invalid</text>
<path className="d-line" d="M210 200 H236 M231 196.5 L236 200 L231 203.5"></path>
<text className="d-text" x="244" y="204">code does dates, times</text>
<text className="d-meta" x="244" y="222">model only extracts</text>
<path className="d-line" d="M410 200 H436 M431 196.5 L436 200 L431 203.5"></path>
<text className="d-text" x="444" y="204">Android action</text>
<text className="d-meta" x="444" y="222">Kotlin · 14 intents</text>
<path className="d-line" d="M606 200 H632 M627 196.5 L632 200 L627 203.5"></path>
<text className="d-text" x="640" y="204">you tap Save</text>
<text className="d-meta" x="640" y="222">or Send, or Call</text>
</svg>
</figure>

<figure className="diagram only-narrow" style={{ aspectRatio: "340 / 600" }}>
<svg viewBox="0 0 340 600" role="img" aria-label="Diagram, top to bottom, inside a dashed boundary marked on the phone, no INTERNET permission: you speak; offline recognizer, checked for no network; Qwen2.5-0.5B with LoRA, Q4_K_M, 379 MB, on the CPU; JSON; schema check with one retry if invalid; code does dates and times; Android action through Kotlin across 14 intents; you tap Save, Send or Call.">
<rect className="d-soft d-dash" x="8.5" y="8.5" width="323" height="583" rx="2"></rect>
<text className="d-meta" x="24" y="36">on the phone · no INTERNET permission</text>
<text className="d-text" x="32" y="76">you speak</text>
<path className="d-line" d="M40 88 V112 M36.5 107 L40 112 L43.5 107"></path>
<text className="d-text" x="32" y="132">offline recognizer</text>
<text className="d-meta" x="32" y="150">checked: no network</text>
<path className="d-line" d="M40 160 V184 M36.5 179 L40 184 L43.5 179"></path>
<rect className="d-node" x="24.5" y="190.5" width="220" height="48"></rect>
<text className="d-text" x="36" y="211">Qwen2.5-0.5B, LoRA</text>
<text className="d-meta" x="36" y="229">Q4_K_M · 379 MB · CPU</text>
<path className="d-line" d="M40 240 V264 M36.5 259 L40 264 L43.5 259"></path>
<text className="d-text" x="32" y="284">JSON</text>
<path className="d-line" d="M40 294 V318 M36.5 313 L40 318 L43.5 313"></path>
<text className="d-text" x="32" y="338">schema check</text>
<text className="d-meta" x="32" y="356">retry once if invalid</text>
<path className="d-line" d="M40 366 V390 M36.5 385 L40 390 L43.5 385"></path>
<text className="d-text" x="32" y="410">code does dates, times</text>
<text className="d-meta" x="32" y="428">model only extracts</text>
<path className="d-line" d="M40 438 V462 M36.5 457 L40 462 L43.5 457"></path>
<text className="d-text" x="32" y="482">Android action</text>
<text className="d-meta" x="32" y="500">Kotlin · 14 intents</text>
<path className="d-line" d="M40 510 V534 M36.5 529 L40 534 L43.5 529"></path>
<text className="d-text" x="32" y="554">you tap Save</text>
<text className="d-meta" x="32" y="572">or Send, or Call</text>
</svg>
</figure>

<ol className="steps">
<li><b>Listen offline.</b> Speech goes to a recognizer that the app checks, at runtime, has no network permission. The library’s own “on-device” flag silently falls back to the online one below Android 13.</li>
<li><b>Extract, don’t compute.</b> The model only outputs normalized values like 09:00 or tomorrow, as JSON across 14 intents. Code checks the schema and does all date and time arithmetic.</li>
<li><b>Act, then stop.</b> A Kotlin module calls the matching Android API. Messages, calls and reminders stop at the system screen, where you tap Send, Call or Save.</li>
</ol>
</div>
</section>

<section className="section grid" aria-labelledby="h-decisions">
<h2 id="h-decisions" className="col-label t-label">Decisions</h2>
<ul className="col-text points" style={{ marginTop: "0" }}>
<li><b>Fine-tune, don’t prompt.</b> Few-shot prompting peaked at 41% exact match on small models and needed a 1,200-token prompt. A LoRA fine-tune reached 98.5% with a 69-token prompt.</li>
<li><b>Labels correct by construction.</b> A seeded generator computes every number, time and date in code. An independent parser re-checked 270,000 of them, and 415 near-duplicates of test commands were removed.</li>
<li><b>Grammar only when needed.</b> Constrained decoding guarantees valid JSON but costs 3–5 s on this CPU. Decoding runs free and retries with the grammar only on invalid output: 0% of commands needed it.</li>
<li><b>Privacy the OS enforces.</b> The app declares three permissions, microphone, alarm and contacts, and not INTERNET. It cannot reach the network.</li>
</ul>
</section>

<section className="section grid" aria-labelledby="h-results">
<h2 id="h-results" className="col-label t-label">Results</h2>
<div className="col-text">
<p className="t-quiet">On the phone, CPU only, 342 held-out commands.</p>
<table className="results">
<tbody>
<tr><th scope="row">Exact match</th><td className="t-value">31.3% → 98.5%</td><td className="t-meta">few-shot base → fine-tuned</td></tr>
<tr><th scope="row">Median latency</th><td className="t-value">1.63 s → 1.37 s</td><td className="t-meta">serialized inference queue</td></tr>
<tr><th scope="row">Time to ready</th><td className="t-value">4.8 s → 1.9 s</td><td className="t-meta">prompt KV cache saved</td></tr>
<tr><th scope="row">Phone vs PC</th><td className="t-value">0 of 342</td><td className="t-meta">answers that differ</td></tr>
</tbody>
</table>
<p className="note">I wrote both the test sets and the training templates, so these numbers are likely optimistic. A real-user test set is next.</p>
</div>
</section>

<section className="section grid" aria-labelledby="h-links">
<h2 id="h-links" className="col-label t-label">Links</h2>
<ul className="col-main links">
<li><a href="https://github.com/Samarth0016/tinyintent" target="_blank" rel="noopener">Research code on GitHub<svg className="ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 L9 3 M4.5 3 H9 V7.5"></path></svg></a></li>
</ul>
</section>

<section className="section grid" aria-labelledby="h-next">
<h2 id="h-next" className="col-label t-label">Next</h2>
<div className="col-main row-list--plain">
<Link className="row" href="/work/kneen">
<div className="row-text">
<p className="t-meta">2026 · independent</p>
<h3 className="row-name">Kneen</h3>
<p className="row-idea">A document chat that tracks which parts of your document you’ve never asked about, and suggests the questions you’re missing.</p>
</div>
</Link>
</div>
</section>
</main>

<Contact />
    </div>
  );
}
