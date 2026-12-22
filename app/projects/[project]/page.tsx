import Img from "@/components/shared/Img";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Room from "@/components/art/Room";
import TryJob from "@/components/night/TryJob";
import AccountGrid from "@/components/projects/AccountGrid";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectShape from "@/components/projects/ProjectShape";
import CodeBlock from "@/components/shared/CodeBlock";
import Section from "@/components/shared/Section";
import { projects } from "@/data/projects";
import { roomOf } from "@/data/rooms";
import { ROOMS, STAND } from "@/lib/art";

type Props = { params: Promise<{ project: string }> };
// Unknown projects get the 404 page straight from the server.
export const dynamicParams = false;
export function generateStaticParams() { return projects.map(({ slug }) => ({ project: slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project: slug } = await params;
  const project = projects.find(({ slug: projectSlug }) => projectSlug === slug);
  if (!project) return { title: "Jash Jivani | Projects" };
  const title = `Jash Jivani | ${project.name}`;
  return { title, description: project.description, alternates: { canonical: `https://jashjivani.dev/projects/${project.slug}` }, openGraph: { title, url: `https://jashjivani.dev/projects/${project.slug}`, description: project.description, images: "/opengraph-image.png" }, twitter: { card: "summary_large_image", title, description: project.description, images: ["/opengraph-image.png"] } };
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default async function Project({ params }: Props) {
  const { project: slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const setup = project.sections.find(({ title }) => title === "Getting Started");

  const room = roomOf(slug);
  const [wall, floor] = ROOMS[room];
  const wideFirst = (project.gallery?.length ?? 0) % 2 === 1;

  return (
    <main id="content" className="page" style={{ "--wall": wall, "--floor": floor } as React.CSSProperties}>
      <Link href="/projects" className="mt-3 inline-flex min-h-[44px] items-center">All projects</Link>
      <h1 className="mt-3 max-w-[18em]">{project.name}</h1>
      <p className="lead measure mt-4">{project.description}</p>
      <div className="row mb-9 mt-6">
        <TryJob job={room} />
        <a href={project.repository} target="_blank" rel="noreferrer noopener" className="btn">View code on GitHub</a>
      </div>
      <Room name={room} inspectorAt={STAND[room]} className="case-room" />

      <Section title="Key results">
        <Bullets items={project.highlights} />
      </Section>

      {room === "audit" ? (
        <Section title="Check every account yourself" split>
          <p className="measure mb-6">
            Each square is one account. The red ones broke an access rule. The data is synthetic and anonymised.
          </p>
          <AccountGrid />
        </Section>
      ) : (
        <Section title="The data" split>
          <figure>
            <div className="chart"><ProjectShape slug={project.slug} color={project.chartColor!} /></div>
            <figcaption>{project.coverCaption}</figcaption>
          </figure>
        </Section>
      )}

      {project.gallery && (
        <Section title="Screenshots">
          <div className="shots">
            {project.gallery.map(({ src, alt, width, height }, i) => (
              <figure key={src}>
                <a href={src} target="_blank" className="shot">
                  <Img
                    src={src}
                    alt={`${alt}, open full size`}
                    width={width}
                    height={height}
                    sizes={wideFirst && i === 0 ? "(min-width: 1240px) 1120px, 92vw" : "(min-width: 900px) 46vw, 92vw"}
                  />
                </a>
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {project.sections.filter((section) => section !== setup).map(({ title, paragraphs, bullets }) => (
        <Section key={title} title={title} split>
          {paragraphs?.map((paragraph) => <p key={paragraph} className="measure">{paragraph}</p>)}
          {bullets && <Bullets items={bullets} />}
        </Section>
      ))}

      <Section title="Built with" split>
        <p className="measure">{project.tags.join(", ")}.</p>
      </Section>

      {setup && (
        <Section title="Run it yourself" split>
          {setup.paragraphs?.map((paragraph) => <p key={paragraph} className="measure">{paragraph}</p>)}
          {setup.code && <CodeBlock code={setup.code} />}
          {project.structure && (
            <>
              <h3 className="mb-4 mt-9">Project structure</h3>
              <Bullets items={project.structure} />
            </>
          )}
        </Section>
      )}

      <Section title="Next room" split>
        <ProjectCard project={next} />
      </Section>
    </main>
  );
}
