import type { RoomKey } from "@/lib/art";

/** The six rooms of the building, in floor order. The fact is shown when the light is on. */
export const rooms: { key: RoomKey; label: string; fact: string; slug: string }[] = [
  { key: "audit", label: "IT access audit", fact: "1,065 exceptions found", slug: "it-audit-user-access-control-analysis" },
  { key: "regulatory", label: "Regulatory risk", fact: "14 rated findings", slug: "regulatory-risk-audit-analytics" },
  { key: "anomaly", label: "Anomaly detection", fact: "4,345 flagged for review", slug: "financial-anomaly-detection-audit-dashboard" },
  { key: "quality", label: "Data quality", fact: "397,884 valid rows kept", slug: "data-quality-kpi-automation-pipeline" },
  { key: "mes", label: "Assembly line", fact: "148 units traced", slug: "automotive-mes-traceability-analytics" },
  { key: "loan", label: "Loan risk", fact: "Gap seen 3 months early", slug: "loan-portfolio-risk-collection-analytics" },
];

/** The safe number of a room is the last digit of its fact. The safe opens with all six. */
export const digitOf = (fact: string) => fact.match(/\d(?!.*\d)/)![0];

export const roomOf = (slug: string) => rooms.find((item) => item.slug === slug)!.key;
