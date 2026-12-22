import { useState } from "react";
import type { GameProps } from "./CardGame";

const ODD = [7, 18, 29];
const isOdd = (dot: number) => ODD.includes(dot);
const amount = (dot: number) => (isOdd(dot) ? "98,000" : `${((dot * 7) % 5) + 3},000`);
const radius = (dot: number) => (isOdd(dot) ? 19 : 6 + ((dot * 7) % 5));

export default function AnomalyGame({ onFinish }: GameProps) {
  const [tapped, setTapped] = useState<number[]>([]);
  const found = tapped.filter(isOdd).length;
  const last = tapped.at(-1);

  function tap(dot: number) {
    if (tapped.includes(dot)) return;
    const next = [...tapped, dot];
    const extra = next.filter((other) => !isOdd(other)).length;
    if (next.length - extra === ODD.length) onFinish(extra ? `Found all 3, with ${extra} extra` : "Found all 3");
    else setTapped(next);
  }

  return (
    <>
      <div className="dots">
        {Array.from({ length: 36 }, (_, dot) => (
          <button key={dot} type="button" aria-label={`Amount ${amount(dot)}`} onClick={() => tap(dot)}>
            <svg viewBox="0 0 46 46" aria-hidden="true">
              <circle cx="23" cy="23" r={radius(dot)} fill={!tapped.includes(dot) ? "#93caff" : isOdd(dot) ? "var(--alert)" : "#5b7ea8"} />
            </svg>
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-3">
        {last !== undefined && (isOdd(last) ? "Right. " : "Not quite. ")}{found} of 3 found
      </p>
    </>
  );
}
