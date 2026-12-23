import CardGame, { type GameProps, type Question } from "./CardGame";

// Sample rows, for the game only: product, quantity, price, customer, deciding line, invalid, reason.
// The first one is the example.
const rows: [string, string, string, string, number, boolean, string][] = [
  ["Cream coat hanger", "8", "2.75", "missing", 2, true, "Without a customer number, nobody knows who bought it."],
  ["White metal lantern", "6", "3.39", "17850", 2, false, "Customer, quantity and price are all there."],
  ["Heart T-light holder", "-6", "2.55", "17850", 0, true, "Nobody can buy minus six of something."],
  ["Heart T-light holder", "6", "2.55", "17850", 0, false, "Customer, quantity and price are all there."],
  ["Metal lantern", "2", "0.00", "17850", 1, true, "A price of zero is not a real sale."],
];

const questions: Question[] = rows.map(([title, quantity, price, customer, look, bad, why]) => ({
  title,
  lines: [["Quantity", quantity], ["Price", price], ["Customer number", customer]],
  look,
  bad,
  why,
}));

export default function QualityGame({ onFinish }: GameProps) {
  return (
    <CardGame no="Keep" yes="Drop" item="Row" questions={questions} hint="The customer number is missing. Press Drop." onFinish={onFinish} />
  );
}
