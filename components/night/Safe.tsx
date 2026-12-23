import { useEffect, useRef, useState } from "react";
import { digitOf, rooms } from "@/data/rooms";
import ShiftReport from "./ShiftReport";

const OPEN_MS = 1100;

/** The safe of the regulatory room. Its six numbers come from the six rooms, and the shift report is inside. */
export default function Safe({ onClose }: { onClose: () => void }) {
  const [state, setState] = useState<"locked" | "opening" | "open">("locked");
  const report = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== "opening") return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setState("open"), calm ? 0 : OPEN_MS);
    return () => clearTimeout(timer);
  }, [state]);

  useEffect(() => {
    if (state === "open") report.current?.querySelector("h2")?.focus();
  }, [state]);

  if (state === "open") return <div ref={report}><ShiftReport onClose={onClose} /></div>;

  return (
    <div className="safe">
      <h2 id="job-title">You have all six numbers</h2>
      <p>Each room gave you one. Turn the handle to open the safe.</p>
      <ul className="code" aria-label="Safe numbers">
        {rooms.map(({ key, label, fact }) => (
          <li key={key}><b className="digit">{digitOf(fact)}</b><span>{label}</span></li>
        ))}
      </ul>
      <svg viewBox="0 0 320 200" className={`safe-art ${state}`} aria-hidden="true">
        <rect x="50" y="4" width="220" height="186" rx="10" fill="#8e6278" />
        <rect x="70" y="190" width="28" height="10" fill="#2a1520" />
        <rect x="222" y="190" width="28" height="10" fill="#2a1520" />
        <rect x="66" y="20" width="188" height="154" rx="4" fill="#2a1520" />
        <rect x="112" y="44" width="96" height="124" rx="3" fill="#fff1df" transform="rotate(-3 160 106)" />
        <path d="M128 68H184M128 86H192M128 104H178M128 122H190" stroke="#b9a39a" strokeWidth="6" strokeLinecap="round" transform="rotate(-3 160 106)" />
        <g className="door">
          <rect x="66" y="20" width="188" height="154" rx="4" fill="#b98a9f" />
          <circle cx="160" cy="97" r="50" fill="#8e6278" />
          <circle cx="160" cy="97" r="38" fill="#c9a3b5" />
          <path className="wheel" d="M160 97V66M160 97L187 112.500M160 97L133 112.500" stroke="#5c2246" strokeWidth="9" strokeLinecap="round" />
          <circle cx="160" cy="97" r="9" fill="#5c2246" />
        </g>
      </svg>
      <div className="row">
        <button type="button" className="btn primary" aria-disabled={state !== "locked"} onClick={() => setState("opening")}>Turn the handle</button>
        <button type="button" className="btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
