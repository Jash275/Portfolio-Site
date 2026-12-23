import { useState } from "react";
import { SCORE_GAP } from "@/data/scoreGap";
import type { GameProps } from "./CardGame";
import Coach from "./Coach";

const x = (month: number) => 20 + month * 32;
const y = (gap: number) => 50 - gap * 36;
const LAST = SCORE_GAP.length - 1;
const months = (count: number) => `${count} ${count === 1 ? "month" : "months"}`;

export default function LoanGame({ onFinish }: GameProps) {
  const [month, setMonth] = useState(1);
  const left = LAST - month;
  const gap = -SCORE_GAP[month];

  function flag() {
    if (!gap) return onFinish("Too early", "Both groups still looked the same at this point. The first drop came 5 months before.");
    onFinish(`Flagged ${months(left)} early`, gap === 1 ? "You caught the first small drop." : "By now the drop was clear.");
  }

  function next() {
    if (left === 1) onFinish("Too late", "These borrowers have stopped paying. The first drop came 5 months before.");
    else setMonth(month + 1);
  }

  return (
    <>
      <svg viewBox="0 0 400 190" className="max-h-[220px]" aria-hidden="true">
        <path d="M20 50H372" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 8" opacity=".7" />
        <path d="M372 20V176" stroke="var(--alert)" strokeWidth="3" strokeDasharray="6 6" />
        <polyline
          points={SCORE_GAP.slice(0, month + 1).map((value, i) => `${x(i)},${y(value)}`).join(" ")}
          fill="none"
          stroke="#c3b2ff"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={x(month)} cy={y(SCORE_GAP[month])} r="9" fill="var(--lamp)" />
        <g fill="var(--ink)" className="text-[17px]">
          <text x="20" y="30">Kept paying</text>
          <text x="360" y="186" textAnchor="end">Stopped paying</text>
        </g>
      </svg>
      <div className="dock">
        <Coach>
          {month === 1 ? "Press Next month and watch the purple line. " : ""}
          {gap ? `The purple line is ${gap} ${gap === 1 ? "point" : "points"} lower. ` : month === 1 ? "" : "No drop yet. "}
          {months(left)} to go.
        </Coach>
        <div className="row">
          <button type="button" className="btn primary" onClick={next}>Next month</button>
          <button type="button" className="btn" onClick={flag}>Raise the flag</button>
        </div>
      </div>
    </>
  );
}
