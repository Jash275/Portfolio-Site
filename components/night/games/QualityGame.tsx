import CardGame, { type GameProps } from "./CardGame";

// Sample rows, for the game only: product, quantity, price, customer, invalid.
const rows: [string, string, string, string, boolean][] = [
  ["White metal lantern", "6", "3.39", "17850", false],
  ["Cream coat hanger", "8", "2.75", "missing", true],
  ["Heart T-light holder", "-6", "2.55", "17850", true],
  ["Heart T-light holder", "6", "2.55", "17850", false],
  ["Metal lantern", "2", "0.00", "17850", true],
];

const questions = rows.map(([title, quantity, price, customer, bad]) => ({
  title,
  lines: [`Quantity: ${quantity}`, `Price: ${price}`, `Customer: ${customer}`],
  bad,
}));

export default function QualityGame({ onFinish }: GameProps) {
  return <CardGame no="Keep" yes="Drop" questions={questions} onFinish={onFinish} />;
}
