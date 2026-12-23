import { useEffect, useRef, useState } from "react";
import Coach from "./Coach";
import Progress from "./Progress";

/** onFinish gets the score as a heading, and a short explanation if the game needs one. */
export type GameProps = { onFinish: (score: string, detail?: string) => void };

export type Question = {
  title: string;
  lines: [label: string, value: string][];
  /** The line that decides the answer. It is marked in the example and after every answer. */
  look: number;
  bad: boolean;
  why: string;
};

type Props = GameProps & {
  no: string;
  yes: string;
  /** What one card is called, for example "Badge". */
  item: string;
  /** The first question is a worked example and does not count. */
  questions: Question[];
  hint: string;
  scene?: (index: number, choice: boolean | null) => React.ReactNode;
};

/** One card at a time, two answers. After each answer the game waits and explains it. */
export default function CardGame({ no, yes, item, questions, hint, scene, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const buttons = useRef<HTMLDivElement>(null);
  const { title, lines, look, bad, why } = questions[index];
  const example = index === 0;
  const right = choice === bad;
  const answered = choice !== null && (right || !example);
  const last = index + 1 === questions.length;

  // The buttons change after an answer, so the focus moves to the first new one.
  const mounted = useRef(false);
  useEffect(() => {
    if (mounted.current) buttons.current?.querySelector("button")?.focus();
    mounted.current = true;
  }, [index, answered]);

  function answer(flagged: boolean) {
    setChoice(flagged);
    if (!example) setResults([...results, flagged === bad]);
  }

  function next() {
    if (last) return onFinish(`${results.filter(Boolean).length} of ${results.length} right`);
    setIndex(index + 1);
    setChoice(null);
  }

  let message = index === 1 ? "Now you try. These count." : `${item} ${index} of ${questions.length - 1}. What do you think?`;
  if (example) message = choice === null ? `First, an example. ${hint}` : `Not this one. ${hint}`;
  if (answered) message = `${right ? "Right." : "Not quite."} ${why}`;

  const button = (flagged: boolean, label: string) => (
    <button type="button" className={`btn ${example && flagged !== bad ? "" : "primary"}`} onClick={() => answer(flagged)}>
      {label}
    </button>
  );

  return (
    <>
      {scene?.(index, choice)}
      <div className="card-q">
        <b className="block font-display text-[26px] leading-tight">{title}</b>
        <dl>
          {lines.map(([label, value], i) => (
            <div key={label} className={i === look && (example || answered) ? "look" : undefined}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="dock">
        <Coach>{message}</Coach>
        <div className="row" ref={buttons}>
          {answered ? (
            <button type="button" className="btn primary" onClick={next}>{last ? "See the result" : `Next ${item.toLowerCase()}`}</button>
          ) : (
            <>{button(false, no)}{button(true, yes)}</>
          )}
        </div>
      </div>
      <Progress results={results} total={questions.length - 1} />
    </>
  );
}
