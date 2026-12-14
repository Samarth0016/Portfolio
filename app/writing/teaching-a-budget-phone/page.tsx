import Link from "next/link";
import { Contact } from "@/components/Contact";
import { SITE } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

const TITLE = "Teaching a budget phone to understand commands, offline";
const DESCRIPTION = "From 31% to 98.5% exact match on a 2021 phone, and why I don’t fully trust that number yet.";
const PATH = "/writing/teaching-a-budget-phone";
const PUBLISHED = "2026-11-28";
/** Bump on real edits to the post. */
const MODIFIED = "2026-11-28";

export const metadata = pageMeta({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  type: "article",
  publishedTime: PUBLISHED,
});

const POST_URL = `${SITE.url}${PATH}`;
const blogPosting = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${POST_URL}#article`,
  headline: TITLE,
  description: DESCRIPTION,
  datePublished: PUBLISHED,
  dateModified: MODIFIED,
  url: POST_URL,
  mainEntityOfPage: POST_URL,
  image: `${SITE.url}/opengraph-image`,
  inLanguage: "en",
  author: { "@id": `${SITE.url}/#person` },
  publisher: { "@id": `${SITE.url}/#person` },
  about: ["On-device LLM inference", "Fine-tuning", "Intent parsing"],
};

export default function PostPage() {
  return (
    <div className="page page-end">
<nav className="topbar" aria-label="Site"><Link href="/">Samarth Suthar</Link></nav>

<main id="content">
<article>
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPosting) }}
/>

<header className="article-head grid">
<div className="col-lead">
<p className="t-meta"><time dateTime={PUBLISHED}>28 Nov 2026</time> · 8 min read · <Link href="/work/tinyintent">TinyIntent</Link></p>
<h1 className="t-name">Teaching a budget phone to understand commands, offline</h1>
<p className="t-lead">My 2021 budget phone now turns “remind me tomorrow at 9am to call the bank” into a pre-filled calendar entry in about 1.6 seconds, with no internet connection. The model behind it has half a billion parameters and fits in 379 MB.</p>
</div>
</header>

<div className="article-section grid">
<div className="col-main article-body">
<p>Out of the box, the same model got only 31% of my test commands exactly right. After fine-tuning it on 7,210 generated examples, it gets <strong>98.5%</strong> right on the phone. This post covers how I got there, what the phone taught me about running an LLM on a cheap CPU, and why I don’t fully trust that 98.5% yet.</p>
<p>Everything is public:</p>
<ul>
<li><strong>Android app:</strong> <a href="https://github.com/Samarth0016/tinyintent-product" target="_blank" rel="noopener">Samarth0016/tinyintent-product<svg className="ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 L9 3 M4.5 3 H9 V7.5"></path></svg></a></li>
<li><strong>Fine-tuning and eval code:</strong> <a href="https://github.com/Samarth0016/tinyintent" target="_blank" rel="noopener">Samarth0016/tinyintent<svg className="ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 L9 3 M4.5 3 H9 V7.5"></path></svg></a></li>
<li><strong>Model (GGUF + LoRA):</strong> <a href="https://huggingface.co/semitune/tinyintent-qwen2.5-0.5b" target="_blank" rel="noopener">semitune/tinyintent-qwen2.5-0.5b<svg className="ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 L9 3 M4.5 3 H9 V7.5"></path></svg></a> on Hugging Face</li>
</ul>
</div>
</div>

<section className="article-section grid" aria-labelledby="s-idea">
<h2 id="s-idea" className="col-label">The idea: the model only writes JSON</h2>
<div className="col-main article-body">
<p>TinyIntent splits the job in two. A small LLM reads the command and writes one JSON object naming the intent and its details. Plain code, the dispatcher, then carries out the action. The model never touches the phone directly.</p>

<figure className="diagram only-wide" style={{ aspectRatio: "840 / 210" }}>
<svg viewBox="0 0 840 210" role="img" aria-label="Pipeline: a plain-text command goes to Qwen2.5-0.5B with a 69-token prompt, which writes JSON. If the JSON is valid, the dispatcher works out dates in code and fires the Android action, which stops one tap short. If not, the app retries once with grammar-constrained decoding and checks the JSON again.">
<text className="d-text" x="16" y="104">command</text>
<text className="d-meta" x="16" y="122">plain text</text>
<path className="d-line" d="M84 100 H112 M107 96.5 L112 100 L107 103.5"></path>
<rect className="d-node" x="120.5" y="76.5" width="150" height="48"></rect>
<text className="d-text" x="132" y="97">Qwen2.5-0.5B</text>
<text className="d-meta" x="132" y="115">69-token prompt</text>
<path className="d-line" d="M271 100 H296 M291 96.5 L296 100 L291 103.5"></path>
<text className="d-text" x="302" y="104">JSON</text>
<path className="d-line" d="M342 100 H370 M365 96.5 L370 100 L365 103.5"></path>
<path className="d-node" d="M376 100 L420 72 L464 100 L420 128 Z"></path>
<text className="d-text" x="420" y="104" textAnchor="middle">valid?</text>
<path className="d-line" d="M464 100 H500 M495 96.5 L500 100 L495 103.5"></path>
<text className="d-meta" x="470" y="92">yes</text>
<text className="d-text" x="508" y="104">dispatcher</text>
<text className="d-meta" x="508" y="122">dates in code</text>
<path className="d-line" d="M588 100 H616 M611 96.5 L616 100 L611 103.5"></path>
<text className="d-text" x="624" y="104">Android action</text>
<text className="d-meta" x="624" y="122">one tap short</text>
<path className="d-line" d="M420 128 V170 M416.5 165 L420 170 L423.5 165"></path>
<text className="d-meta" x="428" y="152">no</text>
<text className="d-text" x="420" y="190" textAnchor="middle">retry once with grammar</text>
<path className="d-line" d="M336 186 H318 V116 M314.5 121 L318 116 L321.5 121"></path>
</svg>
<figcaption className="t-meta">TinyIntent pipeline: six steps, one decision.</figcaption>
</figure>

<figure className="diagram only-narrow" style={{ aspectRatio: "340 / 432" }}>
<svg viewBox="0 0 340 432" role="img" aria-label="Pipeline, top to bottom: a plain-text command goes to Qwen2.5-0.5B with a 69-token prompt, which writes JSON. If the JSON is valid, the dispatcher works out dates in code and fires the Android action, one tap short. If not, the app retries once with grammar and checks again.">
<text className="d-text" x="32" y="28">command</text>
<text className="d-meta" x="32" y="46">plain text</text>
<path className="d-line" d="M48 56 V80 M44.5 75 L48 80 L51.5 75"></path>
<rect className="d-node" x="24.5" y="86.5" width="200" height="48"></rect>
<text className="d-text" x="36" y="107">Qwen2.5-0.5B</text>
<text className="d-meta" x="36" y="125">69-token prompt</text>
<path className="d-line" d="M48 136 V160 M44.5 155 L48 160 L51.5 155"></path>
<text className="d-text" x="32" y="180">JSON</text>
<path className="d-line" d="M48 190 V216 M44.5 211 L48 216 L51.5 211"></path>
<path className="d-node" d="M8 250 L48 222 L88 250 L48 278 Z"></path>
<text className="d-text" x="48" y="254" textAnchor="middle">valid?</text>
<path className="d-line" d="M88 250 H136 M131 246.5 L136 250 L131 253.5"></path>
<text className="d-meta" x="96" y="242">no</text>
<text className="d-text" x="144" y="254">retry once with grammar</text>
<path className="d-line" d="M224 240 V176 H80 M85 172.5 L80 176 L85 179.5"></path>
<path className="d-line" d="M48 278 V306 M44.5 301 L48 306 L51.5 301"></path>
<text className="d-meta" x="56" y="296">yes</text>
<text className="d-text" x="32" y="326">dispatcher</text>
<text className="d-meta" x="32" y="344">dates in code</text>
<path className="d-line" d="M48 354 V378 M44.5 373 L48 378 L51.5 373"></path>
<text className="d-text" x="32" y="398">Android action</text>
<text className="d-meta" x="32" y="416">one tap short</text>
</svg>
<figcaption className="t-meta">TinyIntent pipeline: six steps, one decision.</figcaption>
</figure>

<p>If the JSON fails validation, the app retries once with grammar-constrained decoding. Dates and times are worked out by the dispatcher, not by the model.</p>
<p>There are 14 intents, chosen because a stock Android phone can actually carry them out: timers, alarms, reminders, messages, calls, music, opening apps and settings, flashlight, volume, web search, navigation and notes, plus <code>unknown</code> for everything else. Anything risky stops one tap short. The dialer opens but you press Call; the message is pre-filled but you press Send.</p>
<p>The phone is a Samsung Galaxy A32 4G, with a MediaTek Helio G80 (2 fast and 6 slow CPU cores) and about 4 GB of free RAM. llama.cpp can’t use its GPU, so everything runs on the CPU. The app is built with React Native and llama.rn, a wrapper around llama.cpp.</p>
</div>
</section>

<section className="article-section grid" aria-labelledby="s-prompting">
<h2 id="s-prompting" className="col-label">Step one: how far does prompting get you?</h2>
<div className="col-main article-body">
<p>Not far enough. I started with off-the-shelf instruct models: a long system prompt listing every intent and its entities, plus 12 worked examples. That prompt is about 1,200 tokens. llama.cpp caches it, so each command only pays for its own new tokens.</p>
<p>On my first test set of 131 English commands, run on the phone:</p>
<div className="table-wrap" tabIndex={0} role="region" aria-label="Prompting results by model">
<table className="data data--wide data--drop-size">
<thead><tr><th scope="col">Model</th><th scope="col" className="num">Size</th><th scope="col" className="num">Exact match</th><th scope="col" className="num">Intent accuracy</th><th scope="col" className="num">Median latency</th></tr></thead>
<tbody>
<tr><td>Qwen2.5-1.5B</td><td className="num">1,066 MB</td><td className="num">61.1%</td><td className="num">87.8%</td><td className="num">10.9 s</td></tr>
<tr><td>Qwen3-0.6B</td><td className="num">378 MB</td><td className="num">54.2%</td><td className="num">81.7%</td><td className="num">6.4 s</td></tr>
<tr><td>Qwen2.5-0.5B</td><td className="num">469 MB</td><td className="num">39.7%</td><td className="num">67.2%</td><td className="num">4.1 s</td></tr>
</tbody>
</table>
</div>
<p>Each model is shown with its better decoding mode. “Exact match” means the intent and every entity are right. The biggest model is both the most accurate and too slow to use.</p>
<p>The mistakes fell into a few patterns:</p>
<ul>
<li><strong>Arithmetic.</strong> “30 seconds” became <code>180</code>.</li>
<li><strong>Invented details.</strong> Alarms got labels nobody asked for.</li>
<li><strong>Copy-paste.</strong> The whole command landed in the <code>text</code> or <code>query</code> field.</li>
<li><strong>Near-miss intents.</strong> “Open Wi-Fi settings” was treated as launching an app.</li>
<li><strong>Ignoring missing information.</strong> “Set an alarm” with no time was carried out anyway instead of being flagged.</li>
<li><strong>Typos.</strong> These sent commands to <code>unknown</code>.</li>
</ul>
<p>These are not knowledge gaps. They are habits, and fine-tuning is good at fixing habits.</p>
</div>
</section>

<section className="article-section grid" aria-labelledby="s-data">
<h2 id="s-data" className="col-label">Step two: training data you can trust</h2>
<div className="col-main article-body">
<p>I generated the training data with plain code instead of another LLM, so every label is correct by construction. The generator combines sentence templates with slot lists: contacts, apps, songs, places, times and durations. Code computes the answer, so “one hour twenty minutes” is always paired with <code>4800</code>, never with a model’s guess.</p>
<p>The final set is 7,210 training and 363 validation examples. A few choices mattered more than the volume:</p>
<ul>
<li><strong>18% are <code>unknown</code>:</strong>
<ul>
<li>450 commands missing required information (“text mom” with no message);</li>
<li>520 look-alike requests the phone can’t do (smart home, payments, rides, bookings);</li>
<li>150 chit-chat;</li>
<li>150 gibberish.</li>
</ul>
</li>
<li><strong>Only what was said.</strong> Half to two-thirds of the rows carry no optional entity, which teaches the model not to invent labels.</li>
<li><strong>Messy input.</strong> About 10% of rows contain typos and about 15% mimic speech-recognizer output.</li>
<li><strong>Written rules for ambiguous cases.</strong> For example:
<ul>
<li>no am/pm means morning;</li>
<li>“tonight” means pm;</li>
<li>“wake me up in 30 minutes” is a timer, not an alarm;</li>
<li>a question goes to web search with the full question.</li>
</ul>
</li>
</ul>
<p>Then I checked the generator itself:</p>
<ul>
<li>An independent parser re-read about 270,000 generated numbers, times and dates, and all of them matched their labels.</li>
<li>Every label passes the JSON schema, and no two identical commands carry different labels.</li>
<li>415 rows that nearly duplicated a test command were dropped, so the tests stay unseen.</li>
<li>The output is deterministic: the same seed gives the same data.</li>
</ul>
<p>I also wrote a second, harder test set of 211 commands aimed at the baseline’s failure patterns. Neither test set is ever used for training.</p>
</div>
</section>

<section className="article-section grid" aria-labelledby="s-tuning">
<h2 id="s-tuning" className="col-label">Step three: fine-tuning</h2>
<div className="col-main article-body">
<p>I fine-tuned two small models, Qwen2.5-0.5B-Instruct and Qwen3-0.6B, with LoRA on a GPU server. The run itself is unremarkable, which is the point:</p>
<div className="table-wrap">
<table className="data">
<thead><tr><th scope="col">Setting</th><th scope="col">Value</th></tr></thead>
<tbody>
<tr><td>Adapter</td><td>LoRA, rank 16, alpha 32, on all linear layers</td></tr>
<tr><td>Optimizer</td><td>learning rate 2e-4, cosine schedule, 5% warmup</td></tr>
<tr><td>Batch, epochs</td><td>16, 3 epochs</td></tr>
<tr><td>Loss</td><td>only on the JSON answer, not on the prompt</td></tr>
<tr><td>Export</td><td>merged into the base model, converted to GGUF, quantized to Q4_K_M</td></tr>
</tbody>
</table>
</div>
<p>Two decisions made the phone faster, not just more accurate:</p>
<ul>
<li><strong>A 69-token prompt instead of 1,200.</strong> The fine-tuned model learns the intents from the data, so its prompt just names them, with no examples. The app must send exactly this prompt, because it is what the model was trained on.</li>
<li><strong>Compact JSON.</strong> Training on JSON without spaces cut output length by about 24%. Each generated token costs roughly 70 ms on this phone, so this saves around 0.75 s per command.</li>
</ul>
<p>Qwen3 was trained with thinking turned off: nobody wants a reasoning trace before their flashlight turns on. Quantizing to 4 bits lost at most one test command compared with the full-precision model.</p>
</div>
</section>

<section className="article-section grid" aria-labelledby="s-results">
<h2 id="s-results" className="col-label">Results on the phone</h2>
<div className="col-main article-body">
<p>Fine-tuning took exact match from 31.3% to 98.5% for Qwen2.5-0.5B, and from 41.2% to 97.7% for Qwen3-0.6B. Both models also got faster. I ran all 342 test commands on the phone, one model after another, letting it cool down between runs.</p>

<figure className="diagram only-wide" style={{ aspectRatio: "840 / 372" }}>
<svg viewBox="0 0 840 372" role="img" aria-label="Chart of exact match against median latency per command on the phone, 342 commands. Qwen2.5-0.5B moves from 31.3% at 2.44 s as a base model to 98.5% at 1.63 s fine-tuned. Qwen3-0.6B moves from 41.2% at 6.38 s to 97.7% at 1.56 s. Both fine-tuned models sit at the top left: more accurate and faster.">
<path className="d-hair" d="M72 40 H800 M72 115 H800 M72 190 H800 M72 265 H800"></path>
<path className="d-soft" d="M72 340 H800"></path>
<text className="d-meta" x="60" y="44" textAnchor="end">100%</text>
<text className="d-meta" x="60" y="119" textAnchor="end">75%</text>
<text className="d-meta" x="60" y="194" textAnchor="end">50%</text>
<text className="d-meta" x="60" y="269" textAnchor="end">25%</text>
<text className="d-meta" x="60" y="344" textAnchor="end">0%</text>
<text className="d-meta" x="72" y="362" textAnchor="middle">0 s</text>
<text className="d-meta" x="176" y="362" textAnchor="middle">1 s</text>
<text className="d-meta" x="280" y="362" textAnchor="middle">2 s</text>
<text className="d-meta" x="384" y="362" textAnchor="middle">3 s</text>
<text className="d-meta" x="488" y="362" textAnchor="middle">4 s</text>
<text className="d-meta" x="592" y="362" textAnchor="middle">5 s</text>
<text className="d-meta" x="696" y="362" textAnchor="middle">6 s</text>
<text className="d-meta" x="800" y="362" textAnchor="middle">7 s</text>
<path className="d-line" d="M323.5 240.6 L244.6 51.9 M250.5 57 L244.6 51.9 L244.1 59.7"></path>
<path className="d-line d-dash" d="M729.8 214.5 L241.8 49.5"></path>
<path className="d-line" d="M249.5 48.4 L241.8 49.5 L247.3 55"></path>
<circle className="d-node" cx="325.8" cy="246.1" r="4.5"></circle>
<circle className="d-node" cx="735.5" cy="216.4" r="4.5"></circle>
<circle className="d-fill" cx="241.5" cy="44.5" r="4.5"></circle>
<circle className="d-fill" cx="234.2" cy="46.9" r="4.5"></circle>
<text className="d-text" x="338" y="250">Qwen2.5-0.5B base</text>
<text className="d-meta" x="338" y="268">31.3% · 2.44 s</text>
<text className="d-text" x="735.5" y="240" textAnchor="middle">Qwen3-0.6B base</text>
<text className="d-meta" x="735.5" y="258" textAnchor="middle">41.2% · 6.38 s</text>
<text className="d-text" x="224" y="18" textAnchor="end">Qwen2.5-0.5B fine-tuned</text>
<text className="d-meta" x="224" y="34" textAnchor="end">98.5% · 1.63 s</text>
<text className="d-text" x="224" y="66" textAnchor="end">Qwen3-0.6B fine-tuned</text>
<text className="d-meta" x="224" y="82" textAnchor="end">97.7% · 1.56 s</text>
</svg>
<figcaption className="t-meta">On-device evaluation, test v1 + test hard (342 commands), November 2026. Exact match against median latency per command; up and to the left is better. Solid line Qwen2.5-0.5B, dashed Qwen3-0.6B.</figcaption>
</figure>

<figure className="diagram only-narrow" style={{ aspectRatio: "340 / 372" }}>
<svg viewBox="0 0 340 372" role="img" aria-label="Chart of exact match against median latency per command on the phone, 342 commands. Qwen2.5-0.5B moves from 31.3% at 2.44 s to 98.5% at 1.63 s after fine-tuning. Qwen3-0.6B moves from 41.2% at 6.38 s to 97.7% at 1.56 s.">
<path className="d-hair" d="M48 64 H324 M48 133 H324 M48 202 H324 M48 271 H324"></path>
<path className="d-soft" d="M48 340 H324"></path>
<text className="d-meta" x="42" y="68" textAnchor="end">100%</text>
<text className="d-meta" x="42" y="137" textAnchor="end">75%</text>
<text className="d-meta" x="42" y="206" textAnchor="end">50%</text>
<text className="d-meta" x="42" y="275" textAnchor="end">25%</text>
<text className="d-meta" x="42" y="344" textAnchor="end">0%</text>
<text className="d-meta" x="48" y="362" textAnchor="middle">0 s</text>
<text className="d-meta" x="126.8" y="362" textAnchor="middle">2 s</text>
<text className="d-meta" x="205.6" y="362" textAnchor="middle">4 s</text>
<text className="d-meta" x="284.4" y="362" textAnchor="middle">6 s</text>
<path className="d-line" d="M143.1 247.7 L113.6 76 M118.2 82.3 L113.6 76 L111.3 83.5"></path>
<path className="d-line d-dash" d="M294.8 222.5 L115.7 75.4"></path>
<path className="d-line" d="M123.3 77.1 L115.7 75.4 L118.9 82.5"></path>
<circle className="d-node" cx="144.1" cy="253.6" r="4.5"></circle>
<circle className="d-node" cx="299.4" cy="226.3" r="4.5"></circle>
<circle className="d-fill" cx="112.2" cy="68.1" r="4.5"></circle>
<circle className="d-fill" cx="109.5" cy="70.3" r="4.5"></circle>
<text className="d-text" x="124" y="16">fine-tuned</text>
<text className="d-meta" x="124" y="34">Qwen2.5 98.5% · 1.63 s</text>
<text className="d-meta" x="124" y="50">Qwen3 97.7% · 1.56 s</text>
<text className="d-text" x="152" y="252">Qwen2.5 base</text>
<text className="d-meta" x="152" y="268">31.3% · 2.44 s</text>
<path className="d-soft" d="M299.4 232 V288"></path>
<text className="d-text" x="324" y="302" textAnchor="end">Qwen3 base</text>
<text className="d-meta" x="324" y="318" textAnchor="end">41.2% · 6.38 s</text>
</svg>
<figcaption className="t-meta">342 commands on the phone. Up and to the left is better. Solid Qwen2.5-0.5B, dashed Qwen3-0.6B.</figcaption>
</figure>

<p>The split by test set shows where the remaining errors are:</p>
<div className="table-wrap" tabIndex={0} role="region" aria-label="Fine-tuned results by test set">
<table className="data data--wide">
<thead><tr><th scope="col">Model</th><th scope="col" className="num">Test v1 (131)</th><th scope="col" className="num">Test hard (211)</th><th scope="col" className="num">Intent accuracy</th><th scope="col" className="num">95th-percentile latency</th></tr></thead>
<tbody>
<tr><td>Qwen2.5-0.5B fine-tuned</td><td className="num">100%</td><td className="num">97.6%</td><td className="num">99.7%</td><td className="num">2.83 s</td></tr>
<tr><td>Qwen3-0.6B fine-tuned</td><td className="num">99.2%</td><td className="num">96.7%</td><td className="num">99.1%</td><td className="num">2.56 s</td></tr>
<tr><td>Qwen3-0.6B base</td><td className="num">51.1%</td><td className="num">35.1%</td><td className="num">74.0%</td><td className="num">10.40 s</td></tr>
<tr><td>Qwen2.5-0.5B base</td><td className="num">36.6%</td><td className="num">28.0%</td><td className="num">52.3%</td><td className="num">3.95 s</td></tr>
</tbody>
</table>
</div>
<p>The speed-up comes from a much shorter context (69 prompt tokens instead of about 1,200) and shorter answers (about 17 output tokens instead of 22). The biggest gain is Qwen3, whose median time per command fell from 6.4 s to 1.6 s.</p>
<p>I’m shipping Qwen2.5-0.5B. It is slightly more accurate and never needed the grammar retry. The <a href="https://github.com/Samarth0016/tinyintent/blob/main/results/finetuned.md" target="_blank" rel="noopener">full evaluation matrix<svg className="ext" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 9 L9 3 M4.5 3 H9 V7.5"></path></svg></a>, with per-slice scores, per-intent F1 and confusion matrices, is in the repo.</p>
</div>
</section>

<section className="article-section grid" aria-labelledby="s-phone">
<h2 id="s-phone" className="col-label">What the phone taught me</h2>
<div className="col-main article-body">
<p>Most of my debugging time went into the phone, not the model. Five lessons:</p>
<ol>
<li><strong>A locked screen makes it about 3x slower.</strong> When the phone is locked or another app is in front, Android moves the app onto the slow cores. Benchmarks only mean something with the screen on and the app in front. I also exempt the app from battery optimization during test runs.</li>
<li><strong>More threads is not always faster.</strong> The Helio G80 has 2 fast cores and 6 slow ones. Six threads gave the best speed (8.6 tokens/s generation for base Qwen3-0.6B). Eight threads collapsed to 3.7 tokens/s.</li>
<li><strong>Heat is a variable you have to log.</strong> Long test runs while charging pushed the battery to about 40 °C and Android’s thermal status to 3, “severe”. My test runner now waits for the battery to cool below 37 °C before each run and logs the temperature. Even so, a single command on a cool phone took 1.0–1.4 s, against 1.6 s in the hot test runs.</li>
<li><strong>Constrained decoding is expensive on a slow CPU.</strong> Forcing the output to match a JSON grammar guarantees valid JSON, but costs 3–5 s per command on this phone. The fine-tuned model almost never needs it.</li>
<li><strong>Retry only on failure.</strong> The app decodes freely first. Only when the answer fails schema validation does it retry once with the grammar. On 342 test commands, that retry fired 0 times for Qwen2.5 and twice for Qwen3. Both retries fixed the answer: one turned <code>&quot;app&quot;:&quot;spotfy&quot;</code> into <code>spotify</code>.</li>
</ol>
<p>I also checked that the phone gives the same answers as the server. With the same model file, llama.cpp on the phone matched the server on all 342 commands for Qwen2.5, and on all but one for Qwen3.</p>
</div>
</section>

<section className="article-section grid" aria-labelledby="s-breaks">
<h2 id="s-breaks" className="col-label">What still breaks, and why 98.5% is optimistic</h2>
<div className="col-main article-body">
<p>The fine-tuned Qwen2.5 got 5 of 342 commands wrong. Every one points to a gap in the training data, not a random error:</p>
<div className="table-wrap">
<table className="data">
<thead><tr><th scope="col">Command</th><th scope="col">Model said</th><th scope="col">Correct answer</th></tr></thead>
<tbody>
<tr><td>set a timer for 1 hour and 5 minutes</td><td className="num" style={{ textAlign: "left" }}>6,300 s</td><td className="num" style={{ textAlign: "left" }}>3,900 s</td></tr>
<tr><td>start a countdown for one hour twenty minutes</td><td className="num" style={{ textAlign: "left" }}>4,200 s</td><td className="num" style={{ textAlign: "left" }}>4,800 s</td></tr>
<tr><td>set an alarm for quarter to seven</td><td className="num" style={{ textAlign: "left" }}>07:15</td><td className="num" style={{ textAlign: "left" }}>06:45</td></tr>
<tr><td>opn gmial</td><td>open Google Maps</td><td>open Gmail</td></tr>
<tr><td>how do i reset my router</td><td>unknown (unsupported)</td><td>web search</td></tr>
</tbody>
</table>
</div>
<p>The training data has too few hour-plus-minute durations, “quarter to” times, misspelled app names and “how do I …” questions. Those are fixable.</p>
<p>The harder problem is the score itself. I wrote the training templates <strong>and</strong> both test sets, so the tests share my phrasing habits. Real people will say things I never thought of. The model has also only been tested on one phone and in English. I expect the score on real users’ commands to be noticeably lower. Measuring that is the next step.</p>
</div>
</section>

<section className="article-section grid" aria-labelledby="s-next">
<h2 id="s-next" className="col-label">What’s next</h2>
<div className="col-main article-body">
<ol>
<li><strong>A real-user test set.</strong> 50–100 commands from friends, labelled with the same rules and never used for training. This is the number that matters.</li>
<li><strong>Fix the data gaps and retrain.</strong> More hour-plus-minute durations, “quarter to” and “X past” times, misspelled app names and “how do I …” questions.</li>
<li><strong>Voice input.</strong> Android’s on-device speech recognizer, via <code>expo-speech-recognition</code>. Each recognizer writes numbers, times and casing its own way, so the training data needs to match its style.</li>
</ol>
<p>The broader lesson: a half-billion-parameter model is enough for a narrow, well-defined job on a phone, if you give it clean data and let plain code handle everything else.</p>
</div>
</section>

</article>

<section className="section grid" aria-labelledby="h-project">
<h2 id="h-project" className="col-label t-label">Project</h2>
<div className="col-main row-list--plain">
<Link className="row" href="/work/tinyintent">
<div className="row-text">
<p className="t-meta">2026 · independent</p>
<h3 className="row-name">TinyIntent</h3>
<p className="row-idea">A 0.5B model on a budget phone’s CPU turns speech into actions, in an app that cannot reach the network.</p>
</div>
</Link>
</div>
</section>
</main>

<Contact />
    </div>
  );
}
