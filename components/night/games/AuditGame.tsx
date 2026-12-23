import CardGame, { type GameProps, type Question } from "./CardGame";
import Gate from "./Gate";

// Six records from the synthetic audit data. The first one is the example.
const badge = (title: string, status: string, left: string, login: string, look: number, bad: boolean, why: string): Question => ({
  title: `Badge ${title}`,
  lines: [["Account", status], ["Left the company", left], ["Last login", login]],
  look,
  bad,
  why,
});

const questions = [
  badge("U003", "Inactive", "16 Nov 2025", "16 Dec 2025", 1, true, "This person left on 16 Nov 2025, but logged in a month later."),
  badge("U001", "Active", "no", "07 Feb 2026", 2, false, "Still works here, and logged in during 2026."),
  badge("U002", "Active", "no", "never", 2, true, "Nobody has ever used this account, so it should not stay open."),
  badge("U005", "Active", "20 Sep 2025", "24 Sep 2025", 1, true, "This person left on 20 Sep 2025, but the account is still active."),
  badge("U023", "Active", "no", "04 Feb 2026", 2, false, "Still works here, and logged in during 2026."),
  badge("U006", "Active", "no", "13 Oct 2025", 2, true, "The last login was on 13 Oct 2025. That is before 2026."),
];

export default function AuditGame({ onFinish }: GameProps) {
  return (
    <CardGame
      no="Let in"
      yes="Stop"
      item="Badge"
      questions={questions}
      hint="They left on 16 Nov 2025. Press Stop."
      scene={(index, choice) => <Gate person={index} choice={choice} />}
      onFinish={onFinish}
    />
  );
}
