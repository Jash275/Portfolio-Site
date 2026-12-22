import Link from "next/link";
import type { PortfolioProject } from "@/data/projects";
import ProjectShape from "./ProjectShape";

export default function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      style={{ backgroundColor: project.colors.field }}
      className="group block h-full rounded-[6px] p-[22px] desk:p-7"
    >
      <ProjectShape slug={project.slug} color={project.colors.shape} className="h-auto w-full desk:h-[230px]" />
      <h3 className="mt-6 text-title decoration-2 underline-offset-4 group-hover:underline group-focus-visible:underline">
        {project.name}
      </h3>
      <p className="mt-2 max-w-[34em]">{project.summary}</p>
    </Link>
  );
}
