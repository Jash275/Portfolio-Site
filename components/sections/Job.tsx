import { experienceData } from "@/data/experience";
import Section from "@/components/shared/Section";
import Row from "./Row";

export default function Job() {
  return (
    <Section title="Experience">
      <ul>
        {experienceData.map((job) => (
          <Row
            key={job.id}
            logo={job.logo}
            darkTile={job.darkLogoTile}
            aside={
              <>
                <h3 className="text-title">{job.company}</h3>
                <p className="mt-2">{job.role}</p>
                <p className="mt-1 text-small text-muted">{job.duration} | {job.workplaceType}</p>
              </>
            }
          >
            <ul className="max-w-[34em] list-disc space-y-3 pl-5 marker:text-line">
              {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
            </ul>
          </Row>
        ))}
      </ul>
    </Section>
  );
}
