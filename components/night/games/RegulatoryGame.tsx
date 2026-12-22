import CardGame, { type GameProps } from "./CardGame";

// Exposures EXP_00819, EXP_00007, EXP_00629 and EXP_00477, rounded: amount, risk weight, reported figure, mismatch.
const exposures: [string, string, string, boolean][] = [
  ["118,976", "1.0", "118,976", false],
  ["125,586", "1.0", "128,086", true],
  ["83,000", "0.5", "41,500", false],
  ["156,855", "1.0", "151,855", true],
];

const questions = exposures.map(([amount, weight, reported, bad]) => ({
  title: `${amount} × ${weight}`,
  lines: [`Reported: ${reported}`],
  bad,
}));

export default function RegulatoryGame({ onFinish }: GameProps) {
  return <CardGame no="It adds up" yes="It is wrong" questions={questions} onFinish={onFinish} />;
}
