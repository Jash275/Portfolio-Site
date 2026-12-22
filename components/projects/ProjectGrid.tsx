import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

// Column spans on a 12-column grid, in project order.
const spans = ["desk:col-span-7", "desk:col-span-5", "desk:col-span-5", "desk:col-span-7", "desk:col-span-7", "desk:col-span-5"];

export default function ProjectGrid({ heading }: { heading?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-5 desk:grid-cols-12">
      {projects.map((project, i) => (
        <li key={project.slug} className={spans[i % spans.length]}>
          <ProjectCard project={project} heading={heading} />
        </li>
      ))}
    </ul>
  );
}
