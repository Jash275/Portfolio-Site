import Link from "next/link";
import Room from "@/components/art/Room";
import type { PortfolioProject } from "@/data/projects";
import { roomOf } from "@/data/rooms";

type Props = { project: PortfolioProject; heading?: "h2" | "h3" };

export default function ProjectCard({ project, heading: Heading = "h3" }: Props) {
  return (
    <Link href={`/projects/${project.slug}`} className="card">
      <Room name={roomOf(project.slug)} />
      <div className="text">
        <Heading>{project.name}</Heading>
        <p>{project.summary}</p>
      </div>
    </Link>
  );
}
