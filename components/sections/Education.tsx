import { educationData } from "@/data/education";
import Section from "@/components/shared/Section";
import Entry from "./Entry";

export default function Education() {
  return (
    <Section title="Education">
      <ul>
        {educationData.map(({ id, institution, degree, duration, score, logo }) => (
          <Entry key={id} logo={logo} title={institution} when={duration}>
            <p>{degree}</p>
            <p className="muted">{score}</p>
          </Entry>
        ))}
      </ul>
    </Section>
  );
}
