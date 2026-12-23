import type { RoomKey } from "@/lib/art";
import AnomalyGame from "./AnomalyGame";
import AuditGame from "./AuditGame";
import type { GameProps } from "./CardGame";
import LoanGame from "./LoanGame";
import QualityGame from "./QualityGame";
import RackGame from "./RackGame";
import RegulatoryGame from "./RegulatoryGame";

type Job = {
  title: string;
  story: string;
  /** What the points are about, for example "Stop the badge if the person:". */
  rule?: string;
  points: string[];
  note?: string;
  result: string;
  Game: (props: GameProps) => React.ReactNode;
};

export const jobs: Record<RoomKey, Job> = {
  audit: {
    title: "Who should still get in?",
    story: "You are at the office gate. Check each badge before you let the person in.",
    rule: "Stop the badge if the person:",
    points: ["has left the company", "has never logged in", "last logged in before 2026"],
    result: "My audit checked all 2,398 accounts and found 1,065 exceptions. The data is synthetic.",
    Game: AuditGame,
  },
  regulatory: {
    title: "Does the number add up?",
    story: "A bank reports how much of the money it lends is at risk. Check its sums.",
    points: ["Amount × weight = the figure the bank should report", "The weight says how much of the amount counts"],
    result: "My SQL tests found 77 reported figures that did not match. The banking data is synthetic.",
    Game: RegulatoryGame,
  },
  anomaly: {
    title: "Spot the odd ones",
    story: "Each dot is one payment. A bigger dot is a bigger amount.",
    points: ["Tap the three payments that are far bigger than the rest"],
    note: "Sample amounts, for the game only.",
    result: "My checks flagged 4,345 of 217,441 transactions for review.",
    Game: AnomalyGame,
  },
  quality: {
    title: "Keep it or drop it?",
    story: "A shop wants a clean sales list. Look at each row before it goes in.",
    rule: "Drop the row if:",
    points: ["the customer number is missing", "the quantity is zero or less", "the price is zero"],
    note: "Sample rows, for the game only.",
    result: "My pipeline read 541,909 rows and kept 397,884.",
    Game: QualityGame,
  },
  mes: {
    title: "Find the bad batch",
    story: "A supplier sent one bad batch of brake calipers. They are already packed in these 50 racks.",
    points: ["Find all 14 racks with bad parts", "Racks are in build order, so the bad ones sit side by side"],
    result: "My simulated line ran 600 units and traced one supplier lot to 148 of them.",
    Game: RackGame,
  },
  loan: {
    title: "Call it early",
    story: "These borrowers stopped paying in the end. How early can you see it?",
    points: [
      "Dotted line: similar borrowers who kept paying",
      "Purple line: how the credit score of this group changed",
      "Raise the flag when the purple line drops",
    ],
    result: "In my study the median gap reached 3 points three months before default. The loan data is synthetic.",
    Game: LoanGame,
  },
};
