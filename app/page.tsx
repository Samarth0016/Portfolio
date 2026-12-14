import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="page page-end">
<Hero />

<main id="content">

<section className="grid" aria-labelledby="h-work">
<h2 id="h-work" className="col-label t-label">Work</h2>
<div className="col-main">

<div className="row" id="nomaizo">
<div className="row-text">
<p className="t-meta">2026 · at eInfochips</p>
<h3 className="row-name">NomAIzo AI Studio</h3>
<p className="row-idea">Turns embedded IoT specs into test cases, and every test points back to the passage it came from.</p>
<p className="t-meta row-stack">FastAPI · PostgreSQL · Redis</p>
</div>
<figure className="row-art art">
<svg viewBox="0 0 360 225" role="img" aria-label="Diagram: an IoT spec is searched two ways, dense and BM25. The results are fused with RRF, agents write a test case, and a dashed line traces each test case back to its source passage in the spec.">
<text className="d-meta" x="8" y="30">IoT spec</text>
<rect className="d-node" x="8.5" y="40.5" width="56" height="72"></rect>
<path className="d-soft" d="M16 54 H56 M16 62 H50 M16 92 H56 M16 100 H46"></path>
<rect className="d-line" x="14.5" y="70.5" width="44" height="12"></rect>
<path className="d-line" d="M64 76 C84 76 84 48 102 48"></path>
<path className="d-line" d="M64 76 C84 76 84 104 102 104"></path>
<text className="d-text" x="105" y="52">dense</text>
<text className="d-text" x="105" y="108">BM25</text>
<path className="d-line" d="M148 48 C164 48 164 76 176 76"></path>
<path className="d-line" d="M146 104 C164 104 164 76 176 76"></path>
<text className="d-text" x="182" y="80">RRF</text>
<path className="d-line" d="M212 76 H223 M218 72.5 L223 76 L218 79.5"></path>
<text className="d-text" x="227" y="80">agents</text>
<path className="d-line" d="M273 76 H284 M279 72.5 L284 76 L279 79.5"></path>
<text className="d-meta" x="317.5" y="44" textAnchor="middle">test case</text>
<rect className="d-node" x="288.5" y="52.5" width="58" height="48"></rect>
<path className="d-soft" d="M296 66 H338 M296 76 H330 M296 86 H334"></path>
<path className="d-line d-dash" d="M317 101 V164 H36 V118"></path>
<path className="d-line" d="M32.5 119 L36 114 L39.5 119"></path>
<text className="d-meta" x="48" y="186">each test cites its source</text>
</svg>
</figure>
</div>

<div className="row" id="assessment-studio">
<div className="row-text">
<p className="t-meta">2026 · at eInfochips</p>
<h3 className="row-name">Assessment Studio</h3>
<p className="row-idea">Exams for about 500 colleagues, where the clock runs on the server, not in the browser.</p>
<p className="t-meta row-stack">FastAPI · Redis · PostgreSQL</p>
</div>
<figure className="row-art art">
<svg viewBox="0 0 360 225" role="img" aria-label="Diagram: book a slot, take a timed exam, auto-grade, certificate. During the exam, Redis keeps the clock on the server, and repeated tab switches in the browser trigger automatic submission.">
<text className="d-text" x="8" y="64">book</text>
<path className="d-line" d="M44 60 H64 M59 56.5 L64 60 L59 63.5"></path>
<text className="d-text" x="72" y="64">timed exam</text>
<path className="d-line" d="M150 60 H168 M163 56.5 L168 60 L163 63.5"></path>
<text className="d-text" x="176" y="64">auto-grade</text>
<path className="d-line" d="M254 60 H270 M265 56.5 L270 60 L265 63.5"></path>
<text className="d-text" x="278" y="64">certificate</text>
<path className="d-line" d="M106 74 V164 M106 112 H122 M106 164 H122"></path>
<text className="d-text" x="130" y="116">Redis keeps the clock</text>
<text className="d-meta" x="130" y="134">on the server</text>
<text className="d-text" x="130" y="168">repeat tab switch</text>
<path className="d-line" d="M254 164 H270 M265 160.5 L270 164 L265 167.5"></path>
<text className="d-text" x="278" y="168">auto-submit</text>
<text className="d-meta" x="130" y="186">in the browser</text>
</svg>
</figure>
</div>

<Link className="row" href="/work/tinyintent">
<div className="row-text">
<p className="t-meta">2026 · independent</p>
<h3 className="row-name">TinyIntent</h3>
<p className="row-idea">A 0.5B model on a budget phone’s CPU turns speech into actions, in an app that cannot reach the network.</p>
<p className="t-meta row-stack">LoRA · llama.cpp · React Native · Kotlin</p>
</div>
<figure className="row-art art art-text">
<p className="say">“remind me tomorrow at 9am<br />to call the bank”</p>
<svg className="down" viewBox="0 0 10 16" aria-hidden="true"><path d="M5 1 V15 M1.5 11.5 L5 15 L8.5 11.5"></path></svg>
<div className="json t-meta">
<span>{"{"}&quot;intent&quot;:<b>&quot;create_reminder&quot;</b>,</span>
<span className="in1">&quot;entities&quot;:{"{"}&quot;text&quot;:<b>&quot;call the bank&quot;</b>,</span>
<span className="in2">&quot;date&quot;:<b>&quot;tomorrow&quot;</b>,&quot;time&quot;:<b>&quot;09:00&quot;</b>{"}"}{"}"}</span>
</div>
<svg className="down" viewBox="0 0 10 16" aria-hidden="true"><path d="M5 1 V15 M1.5 11.5 L5 15 L8.5 11.5"></path></svg>
<p className="t-meta">Calendar opens at tomorrow 09:00. You tap Save.</p>
</figure>
</Link>

<Link className="row" href="/work/kneen">
<div className="row-text">
<p className="t-meta">2026 · independent</p>
<h3 className="row-name">Kneen</h3>
<p className="row-idea">A document chat that tracks which parts of your document you’ve never asked about, and suggests the questions you’re missing.</p>
<p className="t-meta row-stack">FastAPI · pgvector · SSE</p>
</div>
<figure className="row-art art">
<svg viewBox="0 0 360 225" role="img" aria-label="Diagram: a document drawn as a grid of chunks. Some chunks are asked about often, some once, and some never. The never-asked chunks are dead zones, and they become suggested questions.">
<text className="d-meta" x="8" y="36">your document, chunk by chunk</text>
<path className="d-fill" d="M8 50 h22 v12 h-22 z M36 50 h22 v12 h-22 z M120 50 h22 v12 h-22 z M36 68 h22 v12 h-22 z M64 68 h22 v12 h-22 z M64 86 h22 v12 h-22 z M8 104 h22 v12 h-22 z M92 122 h22 v12 h-22 z M204 122 h22 v12 h-22 z M148 140 h22 v12 h-22 z"></path>
<path className="d-line" d="M64.5 50.5 h21 v11 h-21 z M92.5 50.5 h21 v11 h-21 z M148.5 50.5 h21 v11 h-21 z M8.5 68.5 h21 v11 h-21 z M92.5 68.5 h21 v11 h-21 z M120.5 68.5 h21 v11 h-21 z M148.5 68.5 h21 v11 h-21 z M8.5 86.5 h21 v11 h-21 z M36.5 86.5 h21 v11 h-21 z M92.5 86.5 h21 v11 h-21 z M204.5 86.5 h21 v11 h-21 z M36.5 104.5 h21 v11 h-21 z M64.5 104.5 h21 v11 h-21 z M92.5 104.5 h21 v11 h-21 z M176.5 104.5 h21 v11 h-21 z M204.5 104.5 h21 v11 h-21 z M8.5 122.5 h21 v11 h-21 z M36.5 122.5 h21 v11 h-21 z M64.5 122.5 h21 v11 h-21 z M120.5 122.5 h21 v11 h-21 z M148.5 122.5 h21 v11 h-21 z M176.5 122.5 h21 v11 h-21 z M64.5 140.5 h21 v11 h-21 z M92.5 140.5 h21 v11 h-21 z M120.5 140.5 h21 v11 h-21 z M176.5 140.5 h21 v11 h-21 z M204.5 140.5 h21 v11 h-21 z"></path>
<path className="d-soft d-dash" d="M176.5 50.5 h21 v11 h-21 z M204.5 50.5 h21 v11 h-21 z M176.5 68.5 h21 v11 h-21 z M204.5 68.5 h21 v11 h-21 z M120.5 86.5 h21 v11 h-21 z M148.5 86.5 h21 v11 h-21 z M176.5 86.5 h21 v11 h-21 z M120.5 104.5 h21 v11 h-21 z M148.5 104.5 h21 v11 h-21 z M8.5 140.5 h21 v11 h-21 z M36.5 140.5 h21 v11 h-21 z"></path>
<path className="d-line" d="M230 74 H240"></path>
<text className="d-meta" x="244" y="78">never asked</text>
<path className="d-line" d="M256 88 V108 M252.5 103 L256 108 L259.5 103"></path>
<text className="d-text" x="244" y="128">questions you</text>
<text className="d-text" x="244" y="146">haven’t asked yet</text>
<rect className="d-fill" x="8" y="171" width="10" height="10"></rect>
<text className="d-meta" x="24" y="180">asked often</text>
<rect className="d-line" x="124.5" y="171.5" width="9" height="9"></rect>
<text className="d-meta" x="140" y="180">asked</text>
<rect className="d-soft d-dash" x="196.5" y="171.5" width="9" height="9"></rect>
<text className="d-meta" x="212" y="180">never asked</text>
</svg>
</figure>
</Link>

<div className="row">
<div className="row-text">
<p className="t-meta">2025 · independent</p>
<h3 className="row-name">Kidnex</h3>
<p className="row-idea">Classifies a kidney CT scan, then reads the result alongside your history to suggest next steps over time.</p>
<p className="t-meta row-stack">ResNet-50 · LLM</p>
</div>
<figure className="row-art art">
<svg viewBox="0 0 360 225" role="img" aria-label="Diagram: a CT scan goes through ResNet-50, which picks Normal, Cyst, Tumor or Stone with a confidence score. Past a confidence gate, the result and the user’s history go to an LLM that suggests next steps over time.">
<text className="d-meta" x="8" y="30">CT scan</text>
<rect className="d-node" x="8.5" y="40.5" width="48" height="48"></rect>
<ellipse className="d-soft" cx="24" cy="64" rx="7" ry="11"></ellipse>
<ellipse className="d-soft" cx="41" cy="64" rx="7" ry="11"></ellipse>
<path className="d-line" d="M62 64 H78 M73 60.5 L78 64 L73 67.5"></path>
<text className="d-text" x="82" y="68">ResNet-50</text>
<path className="d-line" d="M154 64 H167 M162 60.5 L167 64 L162 67.5 M172 38 V96"></path>
<text className="d-text" x="180" y="46">Normal</text>
<text className="d-text" x="180" y="62">Cyst</text>
<text className="d-text" x="180" y="78">Tumor</text>
<text className="d-text" x="180" y="94">Stone</text>
<text className="d-meta" x="236" y="68">+ confidence</text>
<path className="d-line" d="M198 106 V158 M190 128 H206 M194.5 153 L198 158 L201.5 153"></path>
<text className="d-meta" x="214" y="132">confidence gate</text>
<text className="d-text" x="84" y="178">history</text>
<path className="d-line" d="M136 174 H176 M171 170.5 L176 174 L171 177.5"></path>
<text className="d-text" x="184" y="178">LLM</text>
<path className="d-line" d="M216 174 H232 M227 170.5 L232 174 L227 177.5"></path>
<text className="d-text" x="240" y="178">next steps</text>
<text className="d-meta" x="240" y="196">over time</text>
</svg>
</figure>
</div>

</div>
</section>

<section className="section grid" aria-labelledby="h-exp">
<h2 id="h-exp" className="col-label t-label">Experience</h2>
<ul className="col-main items">
<li>
<p className="t-meta">Jan 2026–now</p>
<p className="item-title">AI Engineer, eInfochips (an Arrow company)</p>
<p className="item-line">NomAIzo AI Studio and Assessment Studio, end to end.</p>
</li>
<li>
<p className="t-meta">Feb–May 2025</p>
<p className="item-title">Intern, CSIR-CRRI</p>
<p className="item-line">Built a Flask service that measures potholes from road images with OpenCV.</p>
</li>
</ul>
</section>

<section className="section grid" aria-labelledby="h-writing">
<h2 id="h-writing" className="col-label t-label">Writing</h2>
<div className="col-main row-list--plain">
<Link className="row" href="/writing/teaching-a-budget-phone">
<div className="row-text">
<p className="t-meta">28 Nov 2026 · 8 min read</p>
<h3 className="row-name">Teaching a budget phone to understand commands, offline</h3>
<p className="row-idea">From 31% to 98.5% exact match on a 2021 phone, and why I don’t fully trust that number yet.</p>
</div>
</Link>
</div>
</section>

<section className="section">
<div className="grid facts-group">
<h2 className="col-label t-label">Education</h2>
<p className="col-main">B.E. Computer Engineering, Vidush Somany Institute of Technology and Research <span className="t-meta">2022–2026</span></p>
</div>
<div className="grid facts-group">
<h2 className="col-label t-label">Awards</h2>
<ul className="col-main lines">
<li>iEnrichLives Innovation Award, eInfochips <span className="t-meta">2026</span></li>
<li>Top 2% in NPTEL’s Python for Data Science exam</li>
</ul>
</div>
</section>

</main>

<Contact />
    </div>
  );
}
