import { FORMULA_FULL, FORMULA_SHORT } from "./formula-paths";

/** One cosine period every `period` px, with the peak (cos 0 = 1) at `peakX`. */
function wave(width: number, height: number, amp: number, peakX: number, period: number, step: number) {
  const mid = height / 2;
  const parts: string[] = [];
  for (let x = 0; x <= width; x += step) {
    const y = mid - amp * Math.cos((2 * Math.PI * (x - peakX)) / period);
    parts.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(2)}`);
  }
  return parts.join(" ");
}

const WAVE_WIDE = wave(1440, 160, 60, 446, 880, 4);
const WAVE_NARROW = wave(390, 120, 44, 24, 520, 2);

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
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={WAVE_WIDE}></path>
          <rect className="hero-cover" x="0" y="0" width="1440" height="160"></rect>
        </svg>
        <svg
          className="hero-curve hero-curve--narrow"
          viewBox="0 0 390 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={WAVE_NARROW}></path>
          <rect className="hero-cover" x="0" y="0" width="390" height="120"></rect>
        </svg>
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
