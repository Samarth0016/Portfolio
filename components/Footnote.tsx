type Props = {
  n: number;
  text: string;
};

export function Footnote({ n, text }: Props) {
  return (
    <span className="fn" data-fn={text}>
      {n}
    </span>
  );
}
