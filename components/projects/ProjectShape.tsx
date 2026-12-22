import { AUDIT_FLAGS } from "@/data/auditFlags";

const CELL = 12;
const SQUARE = 9.36;

/** Every square faintly, then the marked ones at full colour. Dashed lines keep the markup small. */
function Squares({ columns, rows, marked }: { columns: number; rows: number; marked: (index: number) => boolean }) {
  const middle = (row: number) => row * CELL + SQUARE / 2;
  const all = Array.from({ length: rows }, (_, row) => `M0 ${middle(row)}h${columns * CELL}`).join("");
  const bright = Array.from({ length: columns * rows }, (_, i) =>
    marked(i) ? `M${(i % columns) * CELL} ${middle(Math.floor(i / columns))}h${SQUARE}` : "",
  ).join("");
  return (
    <g fill="none" stroke="currentColor" strokeWidth={SQUARE}>
      <path d={all} strokeDasharray={`${SQUARE} ${CELL - SQUARE}`} opacity="0.26" />
      <path d={bright} />
    </g>
  );
}

const FINDINGS = [81, 77, 61, 42, 29, 28, 23, 21, 7, 6, 3, 3, 3, 2];
const SCORE_GAP = [0, 0, 0, 0, 0, 0, -1, -1, -3, -3, -3, -3];

const shapes: Record<string, { width: number; drawing: React.ReactNode }> = {
  "it-audit-user-access-control-analysis": {
    width: 480,
    drawing: <Squares columns={40} rows={15} marked={(i) => AUDIT_FLAGS[i] !== "0"} />,
  },
  "regulatory-risk-audit-analytics": {
    width: 336,
    drawing: FINDINGS.map((value, i) => (
      <rect key={i} x={i * 24} y={180 - value * 2.15} width="18" height={value * 2.15} opacity={i < 3 ? 1 : 0.45} />
    )),
  },
  "financial-anomaly-detection-audit-dashboard": {
    width: 336,
    // Shows a share of about 2%, not real positions.
    drawing: <Squares columns={28} rows={15} marked={(i) => i % 50 === 17} />,
  },
  "data-quality-kpi-automation-pipeline": {
    width: 480,
    drawing: (
      <>
        <rect y="20" width="480" height="60" opacity="0.32" />
        <rect y="100" width="352.4" height="60" />
      </>
    ),
  },
  "automotive-mes-traceability-analytics": {
    width: 480,
    drawing: <Squares columns={40} rows={15} marked={(i) => i >= 300 && i < 450 && i !== 310 && i !== 341} />,
  },
  "loan-portfolio-risk-collection-analytics": {
    width: 336,
    drawing: (
      <g fill="none" stroke="currentColor">
        <path d="M0 40h336" strokeWidth="3" opacity="0.4" />
        <polyline points={SCORE_GAP.map((gap, i) => `${3 + 30 * i},${40 - 40 * gap}`).join(" ")} strokeWidth="6" />
      </g>
    ),
  },
};

export default function ProjectShape({ slug, color, className }: { slug: string; color: string; className?: string }) {
  const { width, drawing } = shapes[slug];
  return (
    <svg
      viewBox={`0 0 ${width} 180`}
      preserveAspectRatio="xMinYMid meet"
      fill="currentColor"
      style={{ color }}
      className={className}
      aria-hidden="true"
    >
      {drawing}
    </svg>
  );
}
