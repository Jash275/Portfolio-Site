import { room, type ExtraKey, type RoomKey } from "@/lib/art";
import Art from "./Art";

type Props = { name: RoomKey | ExtraKey; inspectorAt?: number; className?: string };

/** A lit room in the brick frame. */
export default function Room({ name, inspectorAt, className = "" }: Props) {
  return (
    <div className={`room ${className}`}>
      <Art svg={room(name, false, inspectorAt)} />
    </div>
  );
}
