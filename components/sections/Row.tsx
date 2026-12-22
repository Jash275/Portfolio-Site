import Image from "next/image";

type Props = { logo: string; darkTile?: boolean; aside: React.ReactNode; children: React.ReactNode };

/** One entry in Experience or Education: logo and name on the left, details on the right. */
export default function Row({ logo, darkTile, aside, children }: Props) {
  return (
    <li className="grid gap-x-5 gap-y-4 border-t border-brick-dark py-8 last:border-b desk:grid-cols-12">
      <div className="flex gap-4 desk:col-span-4">
        <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-[4px] ${darkTile ? "bg-panel" : "bg-white"}`}>
          <Image src={logo} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
        </span>
        <div className="min-w-0">{aside}</div>
      </div>
      <div className="desk:col-span-8">{children}</div>
    </li>
  );
}
