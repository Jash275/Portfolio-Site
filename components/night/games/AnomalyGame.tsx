import { useState } from "react";
import type { GameProps } from "./CardGame";
import Coach from "./Coach";
import Progress from "./Progress";

// Sample payments, for the game only. The first big one is the example.
const BIG: Record<number, number> = { 7: 98, 18: 91, 29: 87 };
const EXAMPLE = 7;
const thousands = (dot: number) => BIG[dot] ?? ((dot * 7) % 5) + 3;
const radius = (dot: number) => (BIG[dot] ? BIG[dot] / 5 : 6 + ((dot * 7) % 5));

export default function AnomalyGame({ onFinish }: GameProps) {
  const [tapped, setTapped] = useState<number[]>([]);
  const last = tapped.at(-1);
  const found = tapped.filter((dot) => BIG[dot]).length;
  const total = Object.keys(BIG).length;
  const done = found === total;

  let message = "One big payment is ringed to get you started. Tap it.";
  if (last !== undefined) {
    const amount = `${thousands(last)},000.`;
    message = BIG[last]
      ? `Right. ${amount} The normal ones are between 3,000 and 7,000.${done ? "" : ` ${total - found} more to find.`}`
      : `Not quite. ${amount} That is a normal amount here.`;
  }

  const extra = tapped.length - found;
  return (
    <>
      <Coach>{message}</Coach>
      <div className="dots">
        {Array.from({ length: 36 }, (_, dot) => {
          const open = tapped.includes(dot);
          return (
            <button
              key={dot}
              type="button"
              aria-label={`Payment of ${thousands(dot)},000${open ? (BIG[dot] ? ", flagged" : ", normal") : ""}`}
              onClick={() => !open && !done && setTapped([...tapped, dot])}
            >
              <svg viewBox="0 0 46 46" aria-hidden="true">
                <circle cx="23" cy="23" r={radius(dot)} fill={!open ? "#93caff" : BIG[dot] ? "var(--alert)" : "#5b7ea8"} />
                {dot === EXAMPLE && !found && <circle cx="23" cy="23" r="21.5" fill="none" stroke="var(--lamp)" strokeWidth="3" />}
              </svg>
            </button>
          );
        })}
      </div>
      {done ? (
        <div className="row">
          <button
            type="button"
            className="btn primary"
            ref={(button) => button?.focus()}
            onClick={() => onFinish(extra ? `Found all 3, with ${extra} extra` : "Found all 3")}
          >
            See the result
          </button>
        </div>
      ) : (
        <Progress results={Array(found).fill(true)} total={total} />
      )}
    </>
  );
}
