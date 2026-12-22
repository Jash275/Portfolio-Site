import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectCard from "@/components/projects/ProjectCard";
import ProjectShape from "@/components/projects/ProjectShape";
import CodeBlock from "@/components/shared/CodeBlock";
import Section from "@/components/shared/Section";
import { projects } from "@/data/projects";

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
    <ul className="max-w-[34em] list-disc space-y-3 pl-5 marker:text-line">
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

  return (
    <main id="content" className="page">
      <Link href="/projects" className="link inline-flex min-h-[44px] items-center">All projects</Link>
      <h1 className="mt-4 max-w-[18em] text-page">{project.name}</h1>
      <p className="mt-5 max-w-[34em] text-lead">{project.description}</p>
      <a href={project.repository} target="_blank" rel="noreferrer noopener" className="btn btn-primary mt-8">
        View code on GitHub
      </a>

      <figure className="mt-12 rounded-[6px] p-[22px] desk:p-12" style={{ backgroundColor: project.colors.field }}>
        <ProjectShape slug={project.slug} color={project.colors.shape} className="h-auto max-h-[320px] w-full" />
        <figcaption className="mt-6 max-w-[34em] text-small">{project.coverCaption}</figcaption>
      </figure>

      <Section title="Key results">
        <Bullets items={project.highlights} />
      </Section>

      {project.gallery && (
        <Section title="Screenshots">
          <div className="grid gap-5 desk:grid-cols-2">
            {project.gallery.map(({ src, alt, width, height }, i) => (
              <figure key={src} className={`min-w-0 ${i === 0 ? "desk:col-span-2" : ""}`}>
                <a href={src} target="_blank" className="block rounded-[6px] bg-raised p-2">
                  <Image
                    src={src}
                    alt={`${alt}, open full size`}
                    width={width}
                    height={height}
                    sizes={i === 0 ? "(min-width: 1240px) 1128px, 95vw" : "(min-width: 900px) 46vw, 95vw"}
                    className="h-auto w-full"
                  />
                </a>
                <figcaption className="mt-3 text-small text-muted">{alt}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {project.sections.filter((section) => section !== setup).map(({ title, paragraphs, bullets }) => (
        <Section key={title} title={title}>
          {paragraphs?.map((paragraph) => <p key={paragraph} className="max-w-[34em]">{paragraph}</p>)}
          {bullets && <Bullets items={bullets} />}
        </Section>
      ))}

      <Section title="Built with">
        <p className="max-w-[34em]">{project.tags.join(", ")}.</p>
      </Section>

      {setup && (
        <Section title="Run it yourself">
          <div className="max-w-[34em]">
            {setup.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {setup.code && <CodeBlock code={setup.code} />}
          </div>
          {project.structure && (
            <>
              <h3 className="mb-5 mt-10 text-title">Project structure</h3>
              <Bullets items={project.structure} />
            </>
          )}
        </Section>
      )}

      <Section title="Next project">
        <ProjectCard project={next} />
      </Section>
    </main>
  );
}
