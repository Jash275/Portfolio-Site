import { useState } from "react";
import type { GameProps } from "./CardGame";
import Coach from "./Coach";

// From containment_report.csv of the simulated line: lot L-CAL-2207 is in racks 25 to 38 of 50.
const RACKS = 50, FIRST = 25, LAST = 38;
const badUnits = (rack: number) => (rack < FIRST || rack > LAST ? 0 : rack === FIRST ? 3 : rack === LAST ? 1 : 12);
const TOTAL = LAST - FIRST + 1;

export default function RackGame({ onFinish }: GameProps) {
  const [opened, setOpened] = useState<number[]>([]);
  const last = opened.at(-1);
  const found = opened.filter(badUnits).length;
  const done = found === TOTAL;

  let message = "Open any rack to look inside. Start near the middle.";
  if (last !== undefined) {
    const units = badUnits(last);
    if (done) message = `That was the last one. All ${TOTAL} racks are on hold.`;
    else if (units) message = `Rack ${last} has ${units} bad ${units === 1 ? "unit" : "units"}. Bad racks sit side by side, so open the ones next to it.`;
    else if (found) message = `Rack ${last} is clean, so the bad batch does not reach this far. Try next to a red one.`;
    else message = `Rack ${last} is clean. Try a ${last < FIRST ? "higher" : "lower"} number.`;
  }

  return (
    <>
      <Coach>{message}</Coach>
      <div className="racks">
        {Array.from({ length: RACKS }, (_, i) => i + 1).map((rack) => {
          const open = opened.includes(rack), units = badUnits(rack);
          return (
            <button
              key={rack}
              type="button"
              className={open ? (units ? "bad" : "clean") : undefined}
              aria-label={`Rack ${rack}${open ? (units ? `, ${units} bad` : ", clean") : ""}`}
              onClick={() => !open && !done && setOpened([...opened, rack])}
            >
              {rack}{open && units > 0 && <span aria-hidden="true"> ✕</span>}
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
            onClick={() => onFinish(`All ${TOTAL} racks found`, `You opened ${opened.length} of ${RACKS} racks.`)}
          >
            See the result
          </button>
        </div>
      ) : (
        <p className="mt-4">{found} of {TOTAL} bad racks found</p>
      )}
    </>
  );
}
