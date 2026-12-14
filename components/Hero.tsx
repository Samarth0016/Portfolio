import { FORMULA_FULL, FORMULA_SHORT } from "./formula-paths";

/**
 * The curve: y = base - amp * cos(2π (x - cx) / period), drawn in CSS pixels.
 * Its centre cx is pinned to the formula's centre (see --fc in globals.css), so
 * a crest (cos 0 = 1) sits right under the formula. base is chosen so that
 * crest still clears the formula's bottom edge: the wave runs below the
 * formula at every width and never crosses it.
 */
function wave(width: number, base: number, amp: number, cx: number, period: number, step: number) {
  const parts: string[] = [];
  for (let x = 0; x <= width; x += step) {
    const y = base - amp * Math.cos((2 * Math.PI * (x - cx)) / period);
    parts.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(2)}`);
  }
  return parts.join(" ");
}

// Wide: 4000 x 320. The band's middle is y = 160 and the formula's centre x = 2000.
// The formula's bottom edge is 51 px below the middle, so the crest
// (263 - 34 = 229, 69 px below the middle) clears it by 18 px.
const WAVE_WIDE = wave(4000, 263, 34, 2000, 880, 4);
// Narrow: 2000 x 240, middle y = 120, centre x = 1000. The short formula's
// bottom is 34.5 px below the middle; the crest (170.5) clears it by 16 px.
const WAVE_NARROW = wave(2000, 190.5, 20, 1000, 360, 2);

const FULL_ALT =
  "Cosine similarity: cos theta equals A dot B over the length of A times the length of B, which equals the sum of A i times B i over the square root of the sum of A i squared times the square root of the sum of B i squared.";
const SHORT_ALT =
  "Cosine similarity: cos theta equals A dot B over the length of A times the length of B.";

export function Hero() {
  return (
    <header className="hero">
      <div className="grid">
        <div className="col-lead">
          <h1 className="t-name">Samarth Suthar</h1>
          <p className="t-lead">I build AI agents and retrieval systems that run in production.</p>
          <p className="t-lead">
            AI Engineer at eInfochips, working on <a href="#nomaizo">agentic QA automation</a> for
            embedded teams and <a href="#assessment-studio">the exam platform</a> 500 colleagues
            take tests on.
          </p>
        </div>
      </div>

      <div className="hero-math grid">
        <svg
          className="hero-curve hero-curve--wide"
          viewBox="0 0 4000 320"
          aria-hidden="true"
        >
          <path d={WAVE_WIDE}></path>
        </svg>
        <svg
          className="hero-curve hero-curve--narrow"
          viewBox="0 0 2000 240"
          aria-hidden="true"
        >
          <path d={WAVE_NARROW}></path>
        </svg>
        <div className="hero-cover" aria-hidden="true"></div>
        <figure className="col-main">
          <svg className="hero-formula hero-formula--full" viewBox={FORMULA_FULL.viewBox} role="img" aria-label={FULL_ALT}>
            <path d={FORMULA_FULL.d}></path>
          </svg>
          <svg className="hero-formula hero-formula--short" viewBox={FORMULA_SHORT.viewBox} role="img" aria-label={SHORT_ALT}>
            <path d={FORMULA_SHORT.d}></path>
          </svg>
        </figure>
      </div>
    </header>
  );
}
