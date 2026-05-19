type Note = {
  label: string;
  /** Rendered as React children — pass JSX so links/elements work. */
  body: React.ReactNode;
};

type Props = {
  notes: Note[];
};

export function MarginNotes({ notes }: Props) {
  return (
    <>
      {/* Desktop: existing sticky right column */}
      <aside className="col-margin" aria-label="Margin notes">
        {notes.map((n, i) => (
          <div className="margin-note" key={i}>
            <span className="mn-label">{n.label}</span>
            {n.body}
          </div>
        ))}
      </aside>

      {/* Mobile: inline expandable accordions — CSS shows this at ≤768px */}
      <div className="inline-margin-notes" aria-label="Margin notes (expanded)">
        {notes.map((n, i) => (
          <details className="mn-accordion" key={i}>
            <summary className="mn-accordion-trigger">{n.label}</summary>
            <div className="mn-accordion-body">{n.body}</div>
          </details>
        ))}
      </div>
    </>
  );
}
