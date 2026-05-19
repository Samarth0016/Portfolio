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
    <aside className="col-margin" aria-label="Margin notes">
      {notes.map((n, i) => (
        <div className="margin-note" key={i}>
          <span className="mn-label">{n.label}</span>
          {n.body}
        </div>
      ))}
    </aside>
  );
}
