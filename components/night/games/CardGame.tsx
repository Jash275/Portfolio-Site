import { useState } from "react";

/** onFinish gets the score as a sentence. Every game calls it once, whatever the score is. */
export type GameProps = { onFinish: (score: string) => void };

type Props = GameProps & {
  no: string;
  yes: string;
  questions: { title: string; lines: string[]; bad: boolean }[];
};

/** One card at a time, two answers. The buttons stay in place, so the focus does too. */
export default function CardGame({ no, yes, questions, onFinish }: Props) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const { title, lines, bad } = questions[index];

  function answer(flagged: boolean) {
    const right = flagged === bad;
    const total = score + (right ? 1 : 0);
    if (index + 1 === questions.length) return onFinish(`${total} of ${questions.length} right`);
    setScore(total);
    setIndex(index + 1);
    setFeedback(right ? "Right. " : "Not quite. ");
  }

  return (
    <>
      <div className="card-q">
        <b className="block font-display text-[30px] leading-tight">{title}</b>
        {lines.map((line) => <p key={line}>{line}</p>)}
      </div>
      <div className="row">
        <button type="button" className="btn primary" onClick={() => answer(false)}>{no}</button>
        <button type="button" className="btn primary" onClick={() => answer(true)}>{yes}</button>
      </div>
      <p aria-live="polite" className="mt-3">
        {feedback}{index + 1} of {questions.length}
        {/* The card is not in the live region, so a screen reader hears the new one here. */}
        <span className="sr-only">. {title}. {lines.join(". ")}</span>
      </p>
    </>
  );
}
