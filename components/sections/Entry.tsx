import Img from "@/components/shared/Img";

type Props = { logo: string; darkTile?: boolean; title: string; when: string; children: React.ReactNode };

/** One row in Experience or Education: logo, details, date. */
export default function Entry({ logo, darkTile, title, when, children }: Props) {
  return (
    <li className="entry">
      <span className={darkTile ? "logo dark" : "logo"}>
        <Img src={logo} alt="" width={44} height={44} />
      </span>
      <div>
        <h3>{title}</h3>
        {children}
      </div>
      <p className="when muted">{when}</p>
    </li>
  );
}
