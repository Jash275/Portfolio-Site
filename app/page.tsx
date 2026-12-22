import Img from "@/components/shared/Img";
import Link from "next/link";
import Room from "@/components/art/Room";
import Building from "@/components/night/Building";
import Education from "@/components/sections/Education";
import Job from "@/components/sections/Job";
import Section from "@/components/shared/Section";
import Social from "@/components/shared/Social";
import { projects } from "@/data/projects";
import { rooms } from "@/data/rooms";
import { ROOMS } from "@/lib/art";

export default function Home() {
  return (
    <main id="content">
      <Building />
      <div className="page">
        <Section title="The six projects">
          <ul className="board">
            {rooms.map(({ key, slug }) => {
              const project = projects.find((item) => item.slug === slug)!;
              return (
                <li key={key}>
                  <Link href={`/projects/${slug}`}>
                    <span className="lit-pane" style={{ "--wall": ROOMS[key][0] } as React.CSSProperties} />
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>

        <section className="section split">
          <Room name="library" />
          <div>
            <h2>Research</h2>
            <p className="measure mt-5">
              I co-authored a paper on hybrid legal summarization and retrieval-augmented question answering. It was accepted at ISICVA 2026.
            </p>
            <a
              href="https://github.com/Jash275/legal-AI-summariser-and-citation"
              target="_blank"
              rel="noreferrer noopener"
              className="mt-2 inline-flex min-h-[44px] items-center"
            >
              See the related code
            </a>
          </div>
        </section>

        <Job />
        <Education />

        <Section title="About">
          <div className="about">
            <div className="badge">
              <Img src="/images/profile.webp" alt="Jash Jivani" width={200} height={200} />
              <b>Jash Jivani</b>
              <span>IT, DJSCE Mumbai</span>
            </div>
            <div>
              <p className="measure">
                I&apos;m studying for a B.Tech in Information Technology with Honors in DevOps, graduating in 2027. My GPA is 8.99 out of 10. I&apos;m open to internships, research and technical roles.
              </p>
              <Social className="mt-4" />
            </div>
          </div>
        </Section>
      </div>
    </main>
  );
}
