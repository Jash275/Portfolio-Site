"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Art from "@/components/art/Art";
import { rooms } from "@/data/rooms";
import { room, type RoomKey } from "@/lib/art";
import { turnOn, useLights } from "@/lib/lights";
import { jobs } from "./games/jobs";
import ShiftReport from "./ShiftReport";

export type JobKey = RoomKey | "report";
type Props = { job: JobKey; onChange: (job: JobKey) => void; onClose: () => void };

/** The next dark room after this one, or the report when every light is on. */
function nextJob(job: RoomKey, lights: RoomKey[]): JobKey {
  const start = rooms.findIndex(({ key }) => key === job);
  return [...rooms.slice(start + 1), ...rooms.slice(0, start)].find(({ key }) => !lights.includes(key))?.key ?? "report";
}

function Job({ job, onChange, close }: { job: RoomKey; onChange: Props["onChange"]; close: () => void }) {
  const [score, setScore] = useState("");
  const atHome = usePathname() === "/";
  const caseStudy = useRef<HTMLAnchorElement>(null);
  const next = nextJob(job, useLights());
  const { title, rule, note, result, Game } = jobs[job];

  // The answer buttons are gone now, so the focus moves to the first link of the result.
  useEffect(() => {
    if (score) caseStudy.current?.focus();
  }, [score]);

  return (
    <div className="cols">
      <div>
        <Art svg={room(job, false)} />
        <div className="info">
          <h2 id="job-title">{title}</h2>
          <p>{rule}</p>
          {note && <p className="muted mt-2">{note}</p>}
          <button type="button" className="btn mt-4" onClick={close}>Close</button>
        </div>
      </div>
      <div className="play">
        {score ? (
          <>
            <div id="job-result">
              <h2>{score}</h2>
              <p className="mb-5 text-[20px]">{result}</p>
            </div>
            <div className="row">
              <Link
                ref={caseStudy}
                href={`/projects/${rooms.find(({ key }) => key === job)!.slug}`}
                aria-describedby="job-result"
                className="btn primary"
                onClick={close}
              >
                Read the case study
              </Link>
              <button type="button" className="btn" onClick={() => onChange(next)}>
                {next === "report" ? "See the shift report" : "Next room"}
              </button>
              {atHome ? (
                <button type="button" className="btn" onClick={close}>Back to the building</button>
              ) : (
                <Link href="/" className="btn" onClick={close}>Back to the building</Link>
              )}
            </div>
          </>
        ) : (
          <Game onFinish={(text) => { turnOn(job); setScore(text); }} />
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
    element.scrollTop = 0;
    element.querySelector<HTMLElement>(".play button, .play input, .paper h2")?.focus();
  }, [job]);

  return (
    <dialog ref={dialog} aria-labelledby="job-title" className={job === "report" ? "job rep" : "job"} onClose={onClose}>
      {job === "report" ? <ShiftReport onClose={close} /> : <Job key={job} job={job} onChange={onChange} close={close} />}
    </dialog>
  );
}
