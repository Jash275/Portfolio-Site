import { educationData } from "@/data/education";
import Section from "@/components/shared/Section";
import Row from "./Row";

export default function Education() {
  return (
    <Section title="Education">
      <ul>
        {educationData.map((item, i) => (
          <Row
            key={item.id}
            logo={item.logo}
            aside={<h3 className={`font-semibold ${i === 0 ? "text-lead" : "text-body"}`}>{item.institution}</h3>}
          >
            <p className={i === 0 ? "text-lead" : ""}>{item.degree}</p>
            <p className="mt-1 text-muted">{item.duration}</p>
            <p className="mt-1 text-muted">{item.score}</p>
          </Row>
        ))}
      </ul>
    </Section>
  );
}
