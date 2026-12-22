import type { Metadata } from "next";
import PageHead from "@/components/shared/PageHead";
import { EXTRA } from "@/lib/art";

const pdf = "/resume/jash-jivani-resume.pdf";
const title = "Jash Jivani | Resume";
const description = "Read or download the one-page resume of Jash Jivani.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://jashjivani.dev/resume" },
  openGraph: { title, description, url: "https://jashjivani.dev/resume", images: "/opengraph-image.png" },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image.png"] },
};

export default function Resume() {
  return (
    <main id="content" className="page">
      <PageHead title="Resume" lead="One page, PDF." room="desk">
        <div className="row mt-6">
          <a href={pdf} target="_blank" rel="noreferrer noopener" className="btn primary">Open resume</a>
          <a href={pdf} download="Jash_Jivani_Resume.pdf" className="btn">Download resume</a>
        </div>
      </PageHead>
      <div className="shot mt-14 hidden desk:block" style={{ "--wall": EXTRA.desk[0] } as React.CSSProperties}>
        <iframe title="Resume of Jash Jivani" src={pdf} loading="lazy" className="block h-[80dvh] min-h-[600px] w-full" />
      </div>
    </main>
  );
}
