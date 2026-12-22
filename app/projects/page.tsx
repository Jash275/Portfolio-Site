import type { Metadata } from "next";
import ProjectGrid from "@/components/projects/ProjectGrid";
import PageHeading from "@/components/shared/PageHeading";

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
      <PageHeading
        title="Projects"
        description="Six projects in audit, risk, data quality and manufacturing. Each cover is drawn from that project's own numbers."
      />
      <ProjectGrid heading="h2" />
    </main>
  );
}
