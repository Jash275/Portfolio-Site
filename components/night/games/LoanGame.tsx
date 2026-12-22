import { useState } from "react";
import { SCORE_GAP } from "@/data/scoreGap";
import type { GameProps } from "./CardGame";

const x = (month: number) => 20 + month * 32;
const y = (gap: number) => 50 - gap * 36;
const LAST = SCORE_GAP.length - 1;
const months = (count: number) => `${count} ${count === 1 ? "month" : "months"}`;

export default function LoanGame({ onFinish }: GameProps) {
  const [month, setMonth] = useState(1);
  const left = LAST - month;
  const gap = -SCORE_GAP[month];

  return (
    <>
      <svg viewBox="0 0 400 190" className="max-h-[220px]" aria-hidden="true">
        <path d="M20 50H372" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" strokeDasharray="2 8" opacity=".5" />
        <polyline
          points={SCORE_GAP.slice(0, month + 1).map((value, i) => `${x(i)},${y(value)}`).join(" ")}
          fill="none"
          stroke="#c3b2ff"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={x(month)} cy={y(SCORE_GAP[month])} r="9" fill="var(--lamp)" />
        <text x="20" y="30" fill="var(--ink)" className="text-[20px]">Healthy peers</text>
      </svg>
      <div className="row">
        <button
          type="button"
          className="btn primary"
          onClick={() => onFinish(gap ? `Flagged ${months(left)} early` : "Too early, nothing had changed yet")}
        >
          Raise the flag
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => (left === 1 ? onFinish("Too late, the loan defaulted") : setMonth(month + 1))}
        >
          Next month
        </button>
      </div>
      <p aria-live="polite" className="mt-3">
        {months(left)} before default
        <span className="sr-only">. {gap ? `${gap} points below healthy peers` : "Level with healthy peers"}</span>
      </p>
    </>
  );
}
