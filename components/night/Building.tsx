import Art from "@/components/art/Art";
import { rooms } from "@/data/rooms";
import { INSPECTOR, MOON, room, SKY, TAXI } from "@/lib/art";
import Shift from "./Shift";

/** Draws the building on the server, so the artwork is not part of the page script. */
export default function Building() {
  return (
    <Shift
      sky={<Art svg={SKY} className="sky" />}
      moon={<Art svg={MOON} className="moon" />}
      taxi={<Art svg={TAXI} className="taxi" />}
      inspector={<Art svg={INSPECTOR} />}
      drawings={rooms.map(({ key }) => <Art key={key} svg={room(key)} />)}
    />
  );
}
