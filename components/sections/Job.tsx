import { experienceData } from "@/data/experience";
import Section from "@/components/shared/Section";
import Entry from "./Entry";

export default function Job() {
  return (
    <Section title="Experience">
      <ul>
        {experienceData.map(({ id, company, role, workplaceType, duration, logo, darkLogoTile, bullets }) => (
          <Entry key={id} logo={logo} darkTile={darkLogoTile} title={company} when={duration}>
            <p>{role}</p>
            <p className="muted">{workplaceType}</p>
            <ul className="list mt-3">
              {bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </Entry>
        ))}
      </ul>
    </Section>
  );
}
