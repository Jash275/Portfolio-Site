import CardGame, { type GameProps, type Question } from "./CardGame";

// Real rows of the synthetic data, rounded: exposure, amount, risk weight, correct figure, reported figure.
// The first one is the example.
const exposures: [string, string, string, string, string][] = [
  ["EXP_00629", "83,000", "0.5", "41,500", "41,500"],
  ["EXP_00819", "118,976", "1.0", "118,976", "118,976"],
  ["EXP_00104", "1,022,056", "0.5", "511,028", "516,028"],
  ["EXP_00007", "125,586", "1.0", "125,586", "128,086"],
  ["EXP_00477", "156,855", "1.0", "156,855", "151,855"],
];

const questions: Question[] = exposures.map(([id, amount, weight, correct, reported]) => ({
  title: `${amount} × ${weight}`,
  lines: [["Record", id], ["Weight means", weight === "1.0" ? "all of it counts" : "half of it counts"], ["Bank reported", reported]],
  look: 2,
  bad: correct !== reported,
  why: `${amount} × ${weight} is ${correct}. The bank reported ${correct === reported ? "the same" : reported}.`,
}));

export default function RegulatoryGame({ onFinish }: GameProps) {
  return (
    <CardGame
      no="It adds up"
      yes="It is wrong"
      item="Figure"
      questions={questions}
      hint="A weight of 0.5 means half. Half of 83,000 is 41,500, and the bank reported 41,500. Press It adds up."
      onFinish={onFinish}
    />
  );
}
