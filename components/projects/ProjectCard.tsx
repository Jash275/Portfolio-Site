import Link from "next/link";
import type { PortfolioProject } from "@/data/projects";
import ProjectShape from "./ProjectShape";

type Props = { project: PortfolioProject; heading?: "h2" | "h3" };

export default function ProjectCard({ project, heading: Heading = "h3" }: Props) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      style={{ backgroundColor: project.colors.field }}
      className="group block h-full rounded-[6px] p-[22px] desk:p-7"
    >
      <ProjectShape slug={project.slug} color={project.colors.shape} className="h-auto w-full desk:h-[230px]" />
      <Heading className="mt-6 text-title decoration-2 underline-offset-4 group-hover:underline group-focus-visible:underline">
        {project.name}
      </Heading>
      <p className="mt-2 max-w-[34em]">{project.summary}</p>
    </Link>
  );
}
