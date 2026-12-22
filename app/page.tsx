import Image from "next/image";
import Link from "next/link";
import AccountGrid from "@/components/home/AccountGrid";
import ProjectGrid from "@/components/projects/ProjectGrid";
import Education from "@/components/sections/Education";
import Job from "@/components/sections/Job";
import Section from "@/components/shared/Section";
import Social from "@/components/shared/Social";

export default function Home() {
  return (
    <main id="content" className="page">
      {/* The next section brings a 112px margin; the hero needs 72px. */}
      <section className="grid gap-x-14 gap-y-12 pt-6 desk:-mb-10 desk:grid-cols-[5fr_7fr] desk:items-center">
        <div className="min-w-0">
          <h1 className="text-hero">I check every row, not just a sample.</h1>
          <p className="mt-6 text-lead">
            I&apos;m Jash Jivani, an IT undergraduate at DJSCE, Mumbai. I work on audit analytics, data pipelines and generative AI.
          </p>
          <p className="mt-4 text-muted">
            Each square is one account from my IT audit project. The red ones broke an access rule. The data is synthetic and anonymised.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-primary">See projects</Link>
            <a href="/resume/jash-jivani-resume.pdf" target="_blank" rel="noreferrer noopener" className="btn btn-secondary">
              Open resume
            </a>
          </div>
        </div>
        <div className="min-w-0">
          <AccountGrid />
        </div>
      </section>

      <Section title="Projects">
        <ProjectGrid />
      </Section>

      <Section title="Research">
        <p className="max-w-[34em]">
          I co-authored a paper on hybrid legal summarization and retrieval-augmented question answering. It was accepted at ISICVA 2026.
        </p>
      </Section>

      <Job />
      <Education />

      <Section title="About">
        <div className="flex flex-col gap-6 desk:flex-row desk:gap-10">
          <Image
            src="/images/profile.webp"
            alt="Jash Jivani"
            width={200}
            height={200}
            className="h-[120px] w-[120px] shrink-0 rounded-[6px] object-cover desk:h-[200px] desk:w-[200px]"
          />
          <div>
            <p className="max-w-[34em]">
              I&apos;m studying for a B.Tech in Information Technology with Honors in DevOps, graduating in 2027. My GPA is 8.99 out of 10. I&apos;m open to internships, research and technical roles.
            </p>
            <Social className="mt-4" />
          </div>
        </div>
      </Section>
    </main>
  );
}
