/** Draws one of the constant strings from lib/art.ts. Never pass other data in here. */
export default function Art({ svg, className = "art" }: { svg: string; className?: string }) {
  return <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}
