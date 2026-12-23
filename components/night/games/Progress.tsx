/** One small window per question: lit with a tick, or red with a cross. */
export default function Progress({ results, total }: { results: boolean[]; total: number }) {
  return (
    <div className="progress">
      <ul aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <li key={i} className={results[i] === undefined ? undefined : results[i] ? "right" : "wrong"}>
            {results[i] !== undefined && (
              <svg viewBox="0 0 16 16"><path d={results[i] ? "M3 9L7 12L13 4" : "M4 4L12 12M12 4L4 12"} /></svg>
            )}
          </li>
        ))}
      </ul>
      <span className="sr-only">{results.filter(Boolean).length} right so far, {total - results.length} left</span>
    </div>
  );
}
