import type { Metadata } from "next";
import Link from "next/link";
import Art from "@/components/art/Art";
import PageHead from "@/components/shared/PageHead";
import { roomOf } from "@/data/rooms";
import { skillGroups } from "@/data/skills";
import { room } from "@/lib/art";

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
      <PageHead title="Skills" lead="What I use, and the projects where you can see it." room="store" />
      <div className="mt-14">
        {skillGroups.map(({ name, items, projects, usedIn, link }) => (
          <section key={name} className="skill">
            <h2 className="!text-[25px]">{name}</h2>
            <div>
              <p className="measure">{items.join(", ")}.</p>
              {usedIn && <p className="muted mt-3">Used in: {usedIn}</p>}
              {link && (
                <a href={link.url} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-[44px] items-center">
                  {link.name}
                </a>
              )}
              {projects && (
                <>
                  <p className="muted mt-3">Used in:</p>
                  <ul className="used !mt-2">
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <Link href={`/projects/${project.slug}`}>
                          <Art svg={room(roomOf(project.slug), false)} />
                          <span>{project.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
