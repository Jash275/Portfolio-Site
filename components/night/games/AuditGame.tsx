import CardGame, { type GameProps } from "./CardGame";

// Six records from the synthetic audit data: account, status, leaving date, last login, exception.
const accounts: [string, string, string, string, boolean][] = [
  ["U001", "Active", "no", "07 Feb 2026", false],
  ["U003", "Inactive", "16 Nov 2025", "16 Dec 2025", true],
  ["U023", "Active", "no", "04 Feb 2026", false],
  ["U002", "Active", "no", "never", true],
  ["U005", "Active", "20 Sep 2025", "24 Sep 2025", true],
  ["U006", "Active", "no", "13 Oct 2025", true],
];

const questions = accounts.map(([title, status, left, login, bad]) => ({
  title,
  lines: [`Status: ${status}`, `Left the company: ${left}`, `Last login: ${login}`],
  bad,
}));

export default function AuditGame({ onFinish }: GameProps) {
  return <CardGame no="Let in" yes="Flag" questions={questions} onFinish={onFinish} />;
}
