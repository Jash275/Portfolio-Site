import type { RoomKey } from "@/lib/art";
import AnomalyGame from "./AnomalyGame";
import AuditGame from "./AuditGame";
import BoltGame from "./BoltGame";
import type { GameProps } from "./CardGame";
import LoanGame from "./LoanGame";
import QualityGame from "./QualityGame";
import RegulatoryGame from "./RegulatoryGame";

type Job = { title: string; rule: string; note?: string; result: string; Game: (props: GameProps) => React.ReactNode };

export const jobs: Record<RoomKey, Job> = {
  audit: {
    title: "Who should still get in?",
    rule: "Flag a badge if the person has left, has never logged in, or last logged in before 2026.",
    result: "My audit checked all 2,398 accounts and found 1,065 exceptions. The data is synthetic.",
    Game: AuditGame,
  },
  regulatory: {
    title: "Does the number add up?",
    rule: "Amount times weight should equal the reported figure.",
    result: "My SQL tests found 77 reported figures that did not match. The banking data is synthetic.",
    Game: RegulatoryGame,
  },
  anomaly: {
    title: "Spot the odd ones",
    rule: "Tap the three amounts that do not fit the crowd.",
    note: "Sample amounts, for the game only.",
    result: "My checks flagged 4,345 of 217,441 transactions for review.",
    Game: AnomalyGame,
  },
  quality: {
    title: "Keep it or drop it?",
    rule: "Drop rows with a missing customer, a quantity of zero or less, or a price of zero.",
    note: "Sample rows, for the game only.",
    result: "My pipeline read 541,909 rows and kept 397,884.",
    Game: QualityGame,
  },
  mes: {
    title: "Tighten the bolt",
    rule: "Stop the needle between 112 and 128 Nm. Three bolts.",
    result: "My simulated line ran 600 units and traced one supplier lot to 148 of them.",
    Game: BoltGame,
  },
  loan: {
    title: "Call it early",
    rule: "Step through the months. Raise the flag as soon as the borrower drifts from healthy peers.",
    result: "In my study the median gap reached 3 points three months before default. The loan data is synthetic.",
    Game: LoanGame,
  },
};
