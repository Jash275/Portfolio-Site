"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { rooms } from "@/data/rooms";
import { turnOffAll, turnOnAll, useLights } from "@/lib/lights";
import { createInspector, isPhone } from "./inspector";

type Props = Record<"sky" | "moon" | "taxi" | "inspector", React.ReactNode> & { drawings: React.ReactNode[] };

/** The playable part of the hero: the lights, the inspector and the keyboard. */
export default function Shift({ sky, moon, taxi, inspector: inspectorArt, drawings }: Props) {
  const lights = useLights();
  const allOn = lights.length === rooms.length;
  const frame = useRef<HTMLDivElement>(null);
  const car = useRef<HTMLDivElement>(null);
  const man = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const inspector = useRef<ReturnType<typeof createInspector> | null>(null);
  const firstDark = rooms.find(({ key }) => !lights.includes(key)) ?? rooms[0];

  useEffect(() => {
    const instance = createInspector(car.current!, man.current!, body.current!);
    inspector.current = instance;
    return () => instance.destroy();
  }, []);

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
    frame.current!.querySelectorAll<HTMLElement>(".r")[target]?.focus();
  }

  return (
    <>
      <section className={allOn ? "stage dawn" : "stage"}>
        {sky}
        <div className="page hero">
          <div>
            <h1>Take a night shift with me.</h1>
            <p>I&apos;m Jash Jivani, an IT undergraduate at DJSCE, Mumbai. I work on audit analytics, data pipelines and generative AI.</p>
            <p className="muted">Six rooms, six of my projects. Do each job for 20 seconds and the light comes on.</p>
            <div className="row mt-6">
              <Link href={`/projects/${firstDark.slug}`} className="btn primary needs-js">Start the shift</Link>
              <a href="/resume/jash-jivani-resume.pdf" target="_blank" rel="noreferrer noopener" className="btn">Open resume</a>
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
                    aria-label={on ? `${label}, ${fact}, light on` : `${label}, light off`}
                    className={on ? "r on" : "r"}
                    onPointerEnter={(event) => event.pointerType === "mouse" && inspector.current?.goTo(i)}
                    onFocus={() => inspector.current?.goTo(i)}
                    onKeyDown={(event) => onKeyDown(event, i)}
                  >
                    {drawings[i]}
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
        <p aria-live="polite">{allOn ? "All six lights are on. Shift done." : `${lights.length} of 6 lights on`}</p>
        <button type="button" className="btn" onClick={allOn ? turnOffAll : turnOnAll}>
          {allOn ? "Start again" : "Turn on all the lights"}
        </button>
      </div>
      {/* Without JavaScript the rooms are plain links, shown with their lights on. */}
      <noscript>
        <style>
          {".needs-js{display:none!important}.r .dark{opacity:0}.r .lit{opacity:1}.r small{display:block}.r>span{background:var(--lamp);color:var(--night)}"}
        </style>
      </noscript>
    </>
  );
}
