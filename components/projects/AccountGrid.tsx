"use client";

import { useEffect, useRef, useState } from "react";
import { AUDIT_FLAGS as FLAGS } from "@/data/auditFlags";

const TOTAL = FLAGS.length;
const EXCEPTIONS = FLAGS.replace(/0/g, "").length;
const BODY_LENGTH = 14;
const STEP_MS = 80;
const SWEEP_MS = 2400;
const COUNT_MS = 250;
const SWIPE_PX = 24;

const FACTS =
  "Grid of 2,398 accounts from an IT audit. 1,065 are exceptions: 448 dormant, 228 never logged in, 196 with access after termination, 193 terminated but still active.";

type Mode = "idle" | "sample" | "sweep" | "steer" | "done";
type Point = [number, number];
type View = { mode: Mode; checked: number; found: number };

const UP: Point = [0, -1];
const DOWN: Point = [0, 1];
const LEFT: Point = [-1, 0];
const RIGHT: Point = [1, 0];
const KEYS: Record<string, Point> = {
  arrowup: UP, w: UP, arrowdown: DOWN, s: DOWN, arrowleft: LEFT, a: LEFT, arrowright: RIGHT, d: RIGHT,
};

const format = (value: number) => value.toLocaleString("en-US");
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function statusText({ mode, found }: View) {
  switch (mode) {
    case "sample":
      return `This sample found ${format(found)} exceptions. The other ${format(EXCEPTIONS - found)} would have stayed hidden.`;
    case "sweep":
      return "Checking every account.";
    case "steer":
      return "Use the arrow keys, or swipe on a phone. Press Esc to stop.";
    case "done":
      return "All 2,398 accounts checked. 1,065 exceptions found, 44.4% of the total.";
    default:
      return "1,065 of 2,398 accounts are exceptions. How many would a sample find?";
  }
}

/** Owns the canvas and every timer. React only hears about changes through onChange. */
function createGrid(canvas: HTMLCanvasElement, onChange: (view: View) => void) {
  const ctx = canvas.getContext("2d")!;
  const seen = new Uint8Array(TOTAL);
  let mode: Mode = "idle";
  let width = 0, cell = 0, cols = 0, rows = 0;
  let checked = 0, found = 0, lastCount = 0;
  let body: Point[] = [], dir = RIGHT, moved = RIGHT;
  let frame = 0, timer = 0, onScreen = true;

  function square(i: number, color: string, size: number) {
    const side = cell * size, pad = (cell - side) / 2;
    ctx.fillStyle = color;
    ctx.fillRect((i % cols) * cell + pad, Math.floor(i / cols) * cell + pad, side, side);
  }

  function draw() {
    ctx.clearRect(0, 0, width, rows * cell);
    for (let i = 0; i < TOTAL; i++) {
      const bad = FLAGS[i] !== "0";
      if (seen[i]) square(i, bad ? "#ff6b57" : "#c9a3b5", bad ? 0.84 : 0.42);
      else square(i, bad && mode === "idle" ? "#a5483e" : "#4b2436", 0.84);
    }
    if (mode !== "steer") return;
    const shown = reducedMotion() ? 1 : body.length;
    for (let k = shown - 1; k >= 0; k--) square(body[k][1] * cols + body[k][0], k ? "#ffd27a" : "#ffffff", 0.88);
  }

  function check(i: number) {
    if (seen[i]) return;
    seen[i] = 1;
    checked++;
    if (FLAGS[i] !== "0") found++;
  }

  function report() {
    lastCount = performance.now();
    onChange({ mode, checked, found });
  }

  function stopTimers() {
    cancelAnimationFrame(frame);
    clearInterval(timer);
    frame = timer = 0;
  }

  function enter(next: Mode, keepChecked = false) {
    stopTimers();
    if (cols === 0) resize();
    mode = next;
    if (!keepChecked) {
      seen.fill(0);
      checked = found = 0;
    }
  }

  function show() {
    draw();
    report();
  }

  function finish() {
    enter("done", true);
    for (let i = 0; i < TOTAL; i++) check(i);
    show();
  }

  function sample() {
    enter("sample");
    while (checked < 60) check(Math.floor(Math.random() * TOTAL));
    show();
  }

  function sweep(keepChecked = false) {
    enter("sweep", keepChecked);
    if (reducedMotion()) return finish();
    show();
    const start = performance.now();
    const tick = (now: number) => {
      const progress = (now - start) / SWEEP_MS;
      if (progress >= 1) return finish();
      const end = Math.min(TOTAL, Math.floor(progress * rows) * cols);
      for (let i = 0; i < end; i++) check(i);
      draw();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
  }

  function checkAroundHead() {
    const [x, y] = body[0];
    const reach = cols === 58 ? 1 : 2;
    for (let a = -reach; a <= reach; a++)
      for (let b = -reach; b <= reach; b++) {
        const X = x + a, Y = y + b, i = Y * cols + X;
        if (X >= 0 && X < cols && Y >= 0 && i < TOTAL) check(i);
      }
  }

  function step() {
    const [x, y] = body[0];
    moved = dir;
    body.unshift([(x + dir[0] + cols) % cols, (y + dir[1] + rows) % rows]);
    if (body.length > BODY_LENGTH) body.pop();
    checkAroundHead();
    if (checked === TOTAL) return finish();
    draw();
    if (performance.now() - lastCount >= COUNT_MS) report();
  }

  /** Steering only runs while the visitor can see it. */
  function updateTimer() {
    const run = mode === "steer" && onScreen && !document.hidden;
    if (run && !timer) timer = window.setInterval(step, STEP_MS);
    if (!run && timer) {
      clearInterval(timer);
      timer = 0;
    }
  }

  function steer() {
    enter("steer");
    body = [[3, 1]];
    dir = moved = RIGHT;
    checkAroundHead();
    show();
    updateTimer();
  }

  function turn(next: Point) {
    // Compared with the last real move, so two quick keys cannot add up to a reversal.
    if (next[0] !== -moved[0] || next[1] !== -moved[1]) dir = next;
  }

  function stop() {
    enter("idle");
    show();
  }

  function resize() {
    const nextWidth = canvas.clientWidth;
    if (!nextWidth) return;
    const nextCols = nextWidth >= 560 ? 58 : 44;
    const columnsChanged = cols !== 0 && nextCols !== cols;
    width = nextWidth;
    cols = nextCols;
    rows = Math.ceil(TOTAL / cols);
    cell = width / cols;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(rows * cell * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (columnsChanged) stop();
    else draw();
  }

  const resizeObserver = new ResizeObserver(resize);
  const viewObserver = new IntersectionObserver((entries) => {
    // Leaving and returning can arrive together, so only the latest entry counts.
    onScreen = entries[entries.length - 1].isIntersecting;
    updateTimer();
  });
  // The first drawing waits until the grid is close to the screen, so it does not slow the page load.
  const nearObserver = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    nearObserver.disconnect();
    resizeObserver.observe(canvas);
  }, { rootMargin: "200px" });
  nearObserver.observe(canvas);
  viewObserver.observe(canvas);
  document.addEventListener("visibilitychange", updateTimer);

  return {
    sample, sweep, steer, stop, turn,
    destroy() {
      stopTimers();
      resizeObserver.disconnect();
      viewObserver.disconnect();
      nearObserver.disconnect();
      document.removeEventListener("visibilitychange", updateTimer);
    },
  };
}

export default function AccountGrid() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const steerButton = useRef<HTMLButtonElement>(null);
  const grid = useRef<ReturnType<typeof createGrid> | null>(null);
  const swipeStart = useRef<Point | null>(null);
  const wasSteering = useRef(false);
  const [view, setView] = useState<View>({ mode: "idle", checked: 0, found: 0 });
  const steering = view.mode === "steer";

  useEffect(() => {
    const instance = createGrid(canvas.current!, setView);
    grid.current = instance;
    return () => instance.destroy();
  }, []);

  // The steering buttons disappear when steering ends, so give their focus a home.
  useEffect(() => {
    if (wasSteering.current && !steering) {
      const active = document.activeElement;
      if (active === document.body || active === canvas.current) steerButton.current?.focus({ preventScroll: true });
    }
    wasSteering.current = steering;
  }, [steering]);

  function startSteering() {
    const element = canvas.current!;
    element.focus({ preventScroll: true });
    // On a wide screen this only scrolls when part of the grid is out of view.
    const block = window.matchMedia("(max-width: 899px)").matches ? "start" : "nearest";
    element.scrollIntoView({ behavior: reducedMotion() ? "instant" : "smooth", block });
    grid.current?.steer();
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (!steering || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key === "Escape") {
      event.preventDefault();
      grid.current?.stop();
    } else if (event.target === canvas.current && KEYS[event.key.toLowerCase()]) {
      event.preventDefault();
      grid.current?.turn(KEYS[event.key.toLowerCase()]);
    }
  }

  function onPointerMove(event: React.PointerEvent) {
    if (!steering || !swipeStart.current) return;
    const x = event.clientX - swipeStart.current[0], y = event.clientY - swipeStart.current[1];
    if (Math.max(Math.abs(x), Math.abs(y)) < SWIPE_PX) return;
    grid.current?.turn(Math.abs(x) > Math.abs(y) ? (x > 0 ? RIGHT : LEFT) : y > 0 ? DOWN : UP);
    swipeStart.current = [event.clientX, event.clientY];
  }

  const arrow = (label: string, direction: Point, path: string, place: string) => (
    <button
      type="button"
      aria-label={label}
      onClick={() => grid.current?.turn(direction)}
      className={`btn h-14 w-14 justify-center !p-0 ${place}`}
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-2" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  );

  return (
    <div className="account-grid" onKeyDown={onKeyDown}>
      <canvas
        ref={canvas}
        role={steering ? "application" : "img"}
        aria-label={steering ? "Account grid. Use the arrow keys to steer." : FACTS}
        tabIndex={steering ? 0 : -1}
        className={steering ? "touch-none select-none" : ""}
        onPointerDown={(event) => { swipeStart.current = [event.clientX, event.clientY]; }}
        onPointerMove={onPointerMove}
        onPointerUp={() => { swipeStart.current = null; }}
        onPointerCancel={() => { swipeStart.current = null; }}
      />
      <noscript>
        <style>{".account-grid canvas,.grid-controls{display:none!important}"}</style>
        <p>{FACTS}</p>
      </noscript>
      <div className="grid-controls mt-5">
        {steering ? (
          <>
            <div className="steer-pad mb-4 w-max grid-cols-3 gap-2">
              {arrow("Up", UP, "M5 15l7-7 7 7", "col-start-2")}
              {arrow("Left", LEFT, "M15 5l-7 7 7 7", "col-start-1 row-start-2")}
              {arrow("Down", DOWN, "M5 9l7 7 7-7", "col-start-2 row-start-2")}
              {arrow("Right", RIGHT, "M9 5l7 7-7 7", "col-start-3 row-start-2")}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="btn" onClick={() => grid.current?.sweep(true)}>Finish it for me</button>
              <button type="button" className="btn" onClick={() => grid.current?.stop()}>Stop</button>
              <p className="tabular-nums">{format(view.checked)} checked, {format(view.found)} exceptions found</p>
            </div>
          </>
        ) : (
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn" onClick={() => grid.current?.sample()}>Check a sample of 60</button>
            <button type="button" className="btn" onClick={() => grid.current?.sweep()}>Check all 2,398</button>
            <button type="button" ref={steerButton} className="btn" onClick={startSteering}>Steer it yourself</button>
          </div>
        )}
        <p aria-live="polite" className="mt-4 min-h-[3.1em]">{statusText(view)}</p>
      </div>
    </div>
  );
}
