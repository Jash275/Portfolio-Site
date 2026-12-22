import type { Metadata } from "next";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";

const title = "Jash Jivani | Projects";
const description = "Six projects by Jash Jivani in IT audit, regulatory risk, anomaly detection, data quality, manufacturing traceability and loan risk.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://jashjivani.dev/projects" },
  openGraph: { title, description, url: "https://jashjivani.dev/projects", images: "/opengraph-image.png" },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.png"] },
};

export default function ProjectsPage() {
  return (
    <main id="content" className="page">
      <h1 className="mt-7">Projects</h1>
      <p className="lead mb-10 mt-4">Six rooms, six jobs. Open one to see how it was done.</p>
      <ul className="cards">
        {projects.map((project) => <li key={project.slug}><ProjectCard project={project} heading="h2" /></li>)}
      </ul>
    </main>
  );
}
