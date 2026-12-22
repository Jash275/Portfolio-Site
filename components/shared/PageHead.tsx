import Room from "@/components/art/Room";
import type { ExtraKey } from "@/lib/art";

type Props = { title: string; lead: string; room: ExtraKey; inspectorAt?: number; children?: React.ReactNode };

/** The top of a page: heading and text on the left, the room of this page on the right. */
export default function PageHead({ title, lead, room, inspectorAt, children }: Props) {
  return (
    <div className="page-head">
      <div>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        {children}
      </div>
      <Room name={room} inspectorAt={inspectorAt} />
    </div>
  );
}
