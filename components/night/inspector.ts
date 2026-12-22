const PHONE = "(max-width: 899px)";
const RIDE_MS = 450;
const WALK_MS = 320;

export const isPhone = () => window.matchMedia(PHONE).matches;
const wait = (ms: number) =>
  new Promise((done) => setTimeout(done, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : ms));

/** Moves the lift and the night inspector. React never sets these styles, so a new render cannot undo them. */
export function createInspector(car: HTMLElement, man: HTMLElement, body: HTMLElement) {
  let floor = 0, x = 0, facing = 1, turn = 0, width = window.innerWidth;

  function place() {
    const floors = isPhone() ? 6 : 3, gap = isPhone() ? 8 : 10;
    const y = floor * ((car.parentElement!.clientHeight - gap * (floors - 1)) / floors + gap);
    car.style.transform = man.style.transform = `translateY(${y}px)`;
    body.style.transform = `translateX(${x}px) scaleX(${facing})`;
  }

  async function walk(to: number, me: number) {
    if (x === to) return;
    facing = to < x ? -1 : 1;
    x = to;
    body.classList.add("walk");
    place();
    await wait(WALK_MS);
    if (me === turn) body.classList.remove("walk");
  }

  /** Back to the lift, ride, walk into the room. A newer call cancels the older one. */
  async function goTo(room: number) {
    const me = ++turn;
    body.classList.remove("walk");
    const target = isPhone() ? room : room >> 1;
    if (floor !== target) {
      await walk(0, me);
      if (me !== turn) return;
      floor = target;
      place();
      await wait(RIDE_MS);
      if (me !== turn) return;
    }
    await walk(isPhone() ? 64 : room % 2 ? 92 : -92, me);
  }

  /** Back in the lift. Only a new width counts: phones also report a resize when the address bar hides. */
  function onResize() {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    turn++;
    body.classList.remove("walk");
    x = 0;
    floor = Math.min(floor, isPhone() ? 5 : 2);
    place();
  }

  window.addEventListener("resize", onResize);
  return {
    goTo,
    destroy() {
      turn++;
      window.removeEventListener("resize", onResize);
    },
  };
}
