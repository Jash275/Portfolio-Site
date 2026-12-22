import Link from "next/link";

export default function NotFoundComponent() {
  return (
    <main id="content" className="page pt-6 desk:pt-10">
      <svg viewBox="0 0 284 92" className="w-full max-w-[285px]" aria-hidden="true">
        {Array.from({ length: 48 }, (_, i) => (
          <rect
            key={i}
            x={(i % 12) * 24}
            y={Math.floor(i / 12) * 24}
            width="20"
            height="20"
            className={i === 31 ? "fill-coral" : "fill-rule"}
          />
        ))}
      </svg>
      <h1 className="mt-10 text-page">This page isn&apos;t here.</h1>
      <p className="mt-5 text-lead">The address may be old or mistyped.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">Go to home</Link>
        <Link href="/projects" className="btn btn-secondary">See projects</Link>
      </div>
    </main>
  );
}
