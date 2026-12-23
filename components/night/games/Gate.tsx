// Skin, hair and shirt of the people at the gate. All colours are from the artwork.
const PEOPLE = [
  ["#b9774f", "#2a1520", "#5646a3"],
  ["#8c5a3c", "#2a1520", "#ffc46b"],
  ["#b9774f", "#6d432c", "#22579a"],
  ["#8c5a3c", "#2a1520", "#e0562f"],
  ["#b9774f", "#2a1520", "#84e3d3"],
  ["#8c5a3c", "#6d432c", "#f3a9d6"],
];

/** The gate of the audit room. It follows the visitor's choice: let in (false) or stop (true). */
export default function Gate({ person, choice }: { person: number; choice: boolean | null }) {
  const [skin, hair, shirt] = PEOPLE[person % PEOPLE.length];
  const state = choice === null ? "" : choice ? "gate-shut" : "gate-open";
  return (
    <svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" className={`gate ${state}`} aria-hidden="true">
      <rect width="400" height="120" fill="#1f6350" />
      <rect y="104" width="400" height="16" fill="#123c31" />
      <g key={person} className="person">
        <path d="M100 78V102M112 78V102" stroke="#2a1520" strokeWidth="8" strokeLinecap="round" />
        <rect x="92" y="48" width="28" height="34" rx="8" fill={shirt} />
        <circle cx="106" cy="36" r="13" fill={skin} />
        <path d="M92 34Q92 20 106 20Q120 20 120 34Q106 26 92 34Z" fill={hair} />
        <rect x="110" y="56" width="9" height="12" rx="1" fill="#fff1df" />
      </g>
      <rect x="196" y="36" width="14" height="70" rx="3" fill="#c8d2c4" />
      <circle className="light" cx="203" cy="28" r="8" fill="#ffd27a" />
      <path className="arm" d="M203 70H290" stroke="#fff1df" strokeWidth="8" strokeLinecap="round" />
      <rect x="290" y="56" width="12" height="50" rx="3" fill="#c8d2c4" />
    </svg>
  );
}
