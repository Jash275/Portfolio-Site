import { useEffect, useState } from "react";
import type { GameProps } from "./CardGame";

// The torque limits of station OP40 in the simulated line.
const LOW = 112;
const HIGH = 128;
const BOLTS = 3;
const NM_PER_MS = 0.045;
const START = 95;

/** A point on the dial: 90 Nm is on the far left, 150 Nm on the far right. */
function point(torque: number, radius: number) {
  const angle = Math.PI * (1 - (torque - 90) / 60);
  return `${200 + radius * Math.cos(angle)} ${175 - radius * Math.sin(angle)}`;
}

const arc = (from: number, to: number, color: string) => (
  <path d={`M${point(from, 140)}A140 140 0 0 1 ${point(to, 140)}`} fill="none" stroke={color} strokeWidth="24" />
);

export default function BoltGame({ onFinish }: GameProps) {
  const [calm] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [torque, setTorque] = useState(START);
  const [bolt, setBolt] = useState(1);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");

  // The needle only moves while the game is open and the tab is visible.
  useEffect(() => {
    if (calm) return;
    let frame = 0, last = 0, value = START, direction = 1;
    function tick(now: number) {
      const step = Math.min(40, now - (last || now)) * NM_PER_MS;
      last = now;
      value = Math.min(149, Math.max(91, value + direction * step));
      if (value === 149) direction = -1;
      if (value === 91) direction = 1;
      setTorque(value);
      frame = requestAnimationFrame(tick);
    }
    function run() {
      cancelAnimationFrame(frame);
      last = 0;
      if (!document.hidden) frame = requestAnimationFrame(tick);
    }
    run();
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", run);
    };
  }, [calm]);

  function stop() {
    const value = Math.round(torque), good = value >= LOW && value <= HIGH;
    const total = score + (good ? 1 : 0);
    if (bolt === BOLTS) return onFinish(`${total} of ${BOLTS} bolts in range`);
    setScore(total);
    setBolt(bolt + 1);
    setFeedback(good ? `Right. ${value} Nm, in range. ` : `Not quite. ${value} Nm, out of range. `);
  }

  return (
    <>
      <svg viewBox="0 0 400 190" className="max-h-[230px]" aria-hidden="true">
        {arc(90, 150, "#613a0e")}
        {arc(LOW, HIGH, "#7fe0a4")}
        <path d={`M200 175L${point(torque, 128)}`} stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" />
        <circle cx="200" cy="175" r="13" fill="var(--ink)" />
        {/* The outline keeps the number readable while the needle passes behind it. */}
        <text
          x="200"
          y="130"
          textAnchor="middle"
          fill="var(--ink)"
          stroke="var(--night)"
          strokeWidth="12"
          strokeLinejoin="round"
          paintOrder="stroke"
          className="font-display text-[30px] font-bold"
        >
          {Math.round(torque)} Nm
        </text>
      </svg>
      {calm && (
        <input
          type="range"
          min="90"
          max="150"
          value={torque}
          onChange={(event) => setTorque(Number(event.target.value))}
          aria-label="Torque in Nm"
          className="my-3 h-11 w-full accent-lamp"
        />
      )}
      <div className="row">
        <button type="button" className="btn primary" onClick={stop}>{calm ? "Tighten" : "Stop"}</button>
      </div>
      <p aria-live="polite" className="mt-3">{feedback}Bolt {bolt} of {BOLTS}</p>
    </>
  );
}
