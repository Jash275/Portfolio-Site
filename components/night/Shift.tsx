"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { digitOf, rooms } from "@/data/rooms";
import { turnOffAll, turnOnAll, useLights } from "@/lib/lights";
import { createInspector, isPhone } from "./inspector";
import { useJobDialog } from "./useJobDialog";

type Props = Record<"sky" | "moon" | "taxi" | "inspector", React.ReactNode> & { drawings: React.ReactNode[] };

/** The playable part of the hero: the lights, the inspector and the keyboard. */
export default function Shift({ sky, moon, taxi, inspector: inspectorArt, drawings }: Props) {
  const router = useRouter();
  const lights = useLights();
  const allOn = lights.length === rooms.length;
  const frame = useRef<HTMLDivElement>(null);
  const car = useRef<HTMLDivElement>(null);
  const man = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const inspector = useRef<ReturnType<typeof createInspector> | null>(null);
  const lastRoom = useRef(-1);

  useEffect(() => {
    const instance = createInspector(car.current!, man.current!, body.current!);
    inspector.current = instance;
    return () => instance.destroy();
  }, []);

  const roomLinks = () => frame.current!.querySelectorAll<HTMLElement>(".r");

  const { show, dialog } = useJobDialog({
    onShow(next) {
      if (next === "report") return;
      lastRoom.current = rooms.findIndex(({ key }) => key === next);
      inspector.current?.goTo(lastRoom.current);
    },
    // The focus goes back to the room that was played last.
    onClosed: () => roomLinks()[lastRoom.current]?.focus(),
    // The case study opens instead of the game.
    onFail: (next) => router.push(next === "report" ? "/projects" : `/projects/${rooms[lastRoom.current].slug}`),
  });

  /** The next dark room, or the safe when every light is on. */
  function openNext() {
    if (allOn) lastRoom.current = -1;
    show(rooms.find(({ key }) => !lights.includes(key))?.key ?? "report");
  }

  function onRoomClick(event: React.MouseEvent, i: number) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(rooms[i].key);
  }

  function onKeyDown(event: React.KeyboardEvent, i: number) {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const phone = isPhone(), perFloor = phone ? 1 : 2, left = i - (i % 2);
    const target = {
      ArrowUp: i - perFloor,
      ArrowDown: i + perFloor,
      ArrowLeft: phone ? i : left,
      ArrowRight: phone ? i : left + 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    roomLinks()[target]?.focus();
  }

  return (
    <>
      <section className={allOn ? "stage dawn" : "stage"}>
        {sky}
        <div className="page hero">
          <div>
            <h1>Take a night shift with me.</h1>
            <p>I&apos;m Jash Jivani, an IT undergraduate at DJSCE, Mumbai. I work on audit analytics, data pipelines and generative AI.</p>
            <p className="muted">Six rooms, six of my projects. Do the job in a room to turn on its light and get a number. Six numbers open the safe.</p>
            <div className="row mt-6">
              <button
                type="button"
                className="btn primary needs-js"
                onClick={openNext}
              >
                {allOn ? "Open the safe" : lights.length ? "Next room" : "Start the shift"}
              </button>
              <a href="/resume/jash-jivani-resume.pdf" target="_blank" rel="noreferrer noopener" className="btn">Open resume</a>
            </div>
            <div className="status needs-js">
              <p aria-live="polite">{allOn ? "All six lights are on." : `${lights.length} of 6 lights on`}</p>
              <ul aria-hidden="true">
                {rooms.map(({ key, fact }) => (
                  <li key={key} className="digit" data-on={lights.includes(key)}>{lights.includes(key) ? digitOf(fact) : ""}</li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <div className="roof" aria-hidden="true">
              {moon}
              <div className="sign">Night shift</div>
              <div className="tank" />
            </div>
            <div className="frame" ref={frame}>
              {rooms.map(({ key, label, fact, slug }, i) => {
                const on = lights.includes(key);
                return (
                  <Link
                    key={key}
                    href={`/projects/${slug}`}
                    aria-label={on ? `${label}, ${fact}, light on` : `${i === 0 && !lights.length ? "Start here, " : ""}${label}, light off`}
                    className={on ? "r on" : "r"}
                    onPointerEnter={(event) => event.pointerType === "mouse" && inspector.current?.goTo(i)}
                    onFocus={() => inspector.current?.goTo(i)}
                    onClick={(event) => onRoomClick(event, i)}
                    onKeyDown={(event) => onKeyDown(event, i)}
                  >
                    {drawings[i]}
                    {i === 0 && !lights.length && <em className="start needs-js">Start here </em>}
                    <span>{label}<small>{fact}</small></span>
                  </Link>
                );
              })}
              <div className="shaft"><div className="car" ref={car} /></div>
              <div className="man" ref={man}><div ref={body}>{inspectorArt}</div></div>
            </div>
          </div>
        </div>
        <div className="street">{taxi}</div>
      </section>
      <div className="page bar needs-js">
        <p>{allOn ? "Shift done." : "No time to play?"}</p>
        <button type="button" className="btn" onClick={allOn ? turnOffAll : turnOnAll}>
          {allOn ? "Start again" : "Turn on all the lights"}
        </button>
      </div>
      {dialog}
      {/* Without JavaScript the rooms are plain links, shown with their lights on. */}
      <noscript>
        <style>
          {".r .dark{opacity:0}.r .lit{opacity:1}.r small{display:block}.r>span{background:var(--lamp);color:var(--night)}"}
        </style>
      </noscript>
    </>
  );
}
