import type { Metadata } from "next";
import PageHeading from "@/components/shared/PageHeading";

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
      <PageHeading title="Resume" description="One page, PDF." />
      <div className="flex flex-wrap gap-3">
        <a href={pdf} target="_blank" rel="noreferrer noopener" className="btn btn-primary">Open resume</a>
        <a href={pdf} download="Jash_Jivani_Resume.pdf" className="btn btn-secondary">Download resume</a>
      </div>
      <div className="mt-10 hidden rounded-[6px] bg-raised p-2 desk:block">
        <iframe title="Resume of Jash Jivani" src={pdf} loading="lazy" className="block h-[80dvh] min-h-[600px] w-full" />
      </div>
    </main>
  );
}
