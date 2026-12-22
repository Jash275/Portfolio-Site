import type { Metadata } from "next";
import Link from "next/link";
import PageHeading from "@/components/shared/PageHeading";
import { skillGroups } from "@/data/skills";

const title = "Jash Jivani | Skills";
const description = "Tools and methods Jash Jivani uses, with links to the projects that show them.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://jashjivani.dev/skills" },
  openGraph: { title, description, url: "https://jashjivani.dev/skills", images: "/opengraph-image.png" },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.png"] },
};

export default function Skills() {
  return (
    <main id="content" className="page">
      <PageHeading title="Skills" description="What I use, and the projects where you can see it." />
      {skillGroups.map(({ name, items, projects, usedIn }) => (
        <section key={name} className="grid gap-x-5 gap-y-4 border-t border-rule py-8 last:border-b desk:grid-cols-12">
          <h2 className="text-title desk:col-span-4">{name}</h2>
          <div className="desk:col-span-8">
            <p className="max-w-[34em]">{items.join(", ")}.</p>
            {usedIn && <p className="mt-3 text-muted">Used in: {usedIn}</p>}
            {projects && (
              <div className="mt-1 flex flex-wrap items-center gap-x-5 text-muted">
                <span>Used in:</span>
                {projects.map((project) => (
                  <Link key={project.slug} href={`/projects/${project.slug}`} className="link inline-flex min-h-[44px] items-center">
                    {project.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      ))}
    </main>
  );
}
