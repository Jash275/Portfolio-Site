"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Art from "@/components/art/Art";
import { digitOf, rooms } from "@/data/rooms";
import { room, type RoomKey } from "@/lib/art";
import { turnOn, useLights } from "@/lib/lights";
import { jobs } from "./games/jobs";
import Safe from "./Safe";

export type JobKey = RoomKey | "report";
type Props = { job: JobKey; onChange: (job: JobKey) => void; onClose: () => void };

/** The next dark room after this one, or the safe when every light is on. */
function nextJob(job: RoomKey, lights: RoomKey[]): JobKey {
  const start = rooms.findIndex(({ key }) => key === job);
  return [...rooms.slice(start + 1), ...rooms.slice(0, start)].find(({ key }) => !lights.includes(key))?.key ?? "report";
}

function Job({ job, onChange, close }: { job: RoomKey; onChange: Props["onChange"]; close: () => void }) {
  const [outcome, setOutcome] = useState<{ score: string; detail?: string } | null>(null);
  const [round, setRound] = useState(0);
  const atHome = usePathname() === "/";
  const nextButton = useRef<HTMLButtonElement>(null);
  const play = useRef<HTMLDivElement>(null);
  const next = nextJob(job, useLights());
  const { title, story, rule, points, note, result, Game } = jobs[job];
  const { slug, fact } = rooms.find(({ key }) => key === job)!;

  // The answer buttons are gone now, so the focus moves to the first button of the result.
  useEffect(() => {
    if (!outcome) return;
    nextButton.current?.focus({ preventScroll: true });
    play.current?.closest("dialog")?.scrollTo(0, 0);
  }, [outcome]);

  useEffect(() => {
    if (round) play.current?.querySelector("button")?.focus();
  }, [round]);

  function restart() {
    setOutcome(null);
    setRound(round + 1);
  }

  return (
    <div className={outcome ? "cols finished" : "cols"}>
      <div>
        <Art svg={room(job, false)} className="job-room" />
        <div className="info">
          <div className="heading">
            <h2 id="job-title">{title}</h2>
            <button type="button" className="shut" aria-label="Close" onClick={close}>
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3L13 13M13 3L3 13" /></svg>
            </button>
          </div>
          <p className="story">{story}</p>
          <div className="how">
            {rule && <p>{rule}</p>}
            <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
          </div>
          {note && <p className="muted note">{note}</p>}
        </div>
      </div>
      <div className="play" ref={play}>
        {outcome ? (
          <>
            <div id="job-result">
              <h2>{outcome.score}</h2>
              {outcome.detail && <p>{outcome.detail}</p>}
              <p className="mt-4 text-[20px]">{result}</p>
              <p className="number"><b className="digit">{digitOf(fact)}</b> Your number for the safe</p>
            </div>
            <div className="row">
              <button type="button" ref={nextButton} aria-describedby="job-result" className="btn primary" onClick={() => onChange(next)}>
                {next === "report" ? "Open the safe" : "Next room"}
              </button>
              <Link href={`/projects/${slug}`} className="btn" onClick={close}>Read the case study</Link>
              <button type="button" className="btn" onClick={restart}>Play again</button>
              {atHome ? (
                <button type="button" className="btn" onClick={close}>Back to the building</button>
              ) : (
                <Link href="/" className="btn" onClick={close}>Back to the building</Link>
              )}
            </div>
          </>
        ) : (
          <>
            <Game key={round} onFinish={(score, detail) => { turnOn(job); setOutcome({ score, detail }); }} />
            <button type="button" className="again" onClick={restart}>Start over</button>
          </>
        )}
      </div>
    </div>
  );
}

/** Mounted while it is open. Every way out, Esc included, goes through the close event. */
export default function JobDialog({ job, onChange, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const element = dialog.current!;
    if (!element.open) element.showModal();
    element.querySelector<HTMLElement>(".play button, .safe button")?.focus({ preventScroll: true });
    element.scrollTop = 0;
  }, [job]);

  return (
    <dialog ref={dialog} aria-labelledby="job-title" className={job === "report" ? "job rep" : "job"} onClose={onClose}>
      {job === "report" ? <Safe onClose={close} /> : <Job key={job} job={job} onChange={onChange} close={close} />}
    </dialog>
  );
}
