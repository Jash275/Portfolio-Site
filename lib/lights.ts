import { useSyncExternalStore } from "react";
import { rooms } from "@/data/rooms";
import type { RoomKey } from "./art";

const STORAGE_KEY = "night-shift";
const NONE: RoomKey[] = [];
const listeners = new Set<() => void>();
let lit: RoomKey[] | undefined;

function read() {
  if (!lit) {
    let saved = "";
    try {
      saved = localStorage.getItem(STORAGE_KEY) ?? "";
    } catch {
      // Storage is blocked: the lights then last until the page is closed.
    }
    const names = saved.split(",");
    lit = rooms.map(({ key }) => key).filter((key) => names.includes(key));
  }
  return lit;
}

function write(next: RoomKey[]) {
  lit = next;
  try {
    localStorage.setItem(STORAGE_KEY, next.join(","));
  } catch {
    // Same as above.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const turnOn = (key: RoomKey) => read().includes(key) || write([...read(), key]);
export const turnOnAll = () => write(rooms.map(({ key }) => key));
export const turnOffAll = () => write([]);

/** The lit rooms. The server and the first client render see none, so saved lights come on after hydration. */
export const useLights = () => useSyncExternalStore(subscribe, read, () => NONE);
