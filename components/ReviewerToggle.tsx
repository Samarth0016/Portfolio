"use client";

import { useEffect, useState } from "react";

type Note = {
  label: string;
  bodyHtml: string;
  tag: string;
};

const REVIEWER_NOTES: Note[] = [
  {
    label: "Reviewer 2",
    bodyHtml:
      'The paper would benefit from a comparison to <em>Brown et al., 2020</em>. <span style="color:var(--ink-soft);">(Reviewer 2 has not read Brown et al., 2020.)</span>',
    tag: "rating: weak reject ▸ rebuttable",
  },
  {
    label: "Reviewer 1",
    bodyHtml:
      "I am pleased to see RRF stated explicitly in Eq.&nbsp;(1) rather than buried in a footnote. <em>Accept.</em>",
    tag: "rating: weak accept ▸ confident",
  },
  {
    label: "Reviewer 3",
    bodyHtml:
      'The author claims "k=60 is from the original TREC paper." This is correct, but I would like to see ablations across k ∈ {10, 30, 60, 100}. Minor revision.',
    tag: "rating: borderline ▸ minor revision",
  },
  {
    label: "AC note",
    bodyHtml:
      "Two reviewers lean accept, one minor revision. <strong>Recommend acceptance subject to recruiter interview.</strong>",
    tag: "area chair",
  },
];

export function ReviewerToggle() {
  const [on, setOn] = useState(false);

  // Inject reviewer notes into any margin column on the page, plus a single
  // inline strikethrough/insertion on the body so reviewers feel "live".
  useEffect(() => {
    const margin = document.querySelector(".col-margin");
    if (margin && !margin.querySelector(".reviewer-note")) {
      REVIEWER_NOTES.forEach((n) => {
        const div = document.createElement("div");
        div.className = "reviewer-note";
        div.innerHTML = `<span class="mn-label">▸ ${n.label}</span>${n.bodyHtml}<em class="tag">${n.tag}</em>`;
        margin.appendChild(div);
      });
    }

    // inline edit
    const paragraphs = document.querySelectorAll(".col-main p");
    for (const p of paragraphs) {
      if (
        p.innerHTML.includes("cleverer") &&
        !p.innerHTML.includes("rev-strike")
      ) {
        p.innerHTML = p.innerHTML.replace(
          "cleverer",
          `<span class="rev-strike">cleverer</span><span class="rev-insert"> [larger]</span>`
        );
        break;
      }
    }
  }, []);

  function toggle() {
    const next = !on;
    setOn(next);
    document.body.classList.toggle("reviewers-on", next);
  }

  return (
    <button
      type="button"
      className={`reviewer-toggle${on ? " active" : ""}`}
      onClick={toggle}
      aria-pressed={on}
    >
      <span className="swatch" />
      {on ? "hide reviewer comments" : "show reviewer comments"}
    </button>
  );
}
