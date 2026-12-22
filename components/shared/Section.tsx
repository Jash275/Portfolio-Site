/** split puts the heading on the left and the text on the right. */
export default function Section({ title, split, children }: { title: string; split?: boolean; children: React.ReactNode }) {
  return (
    <section className={split ? "section two" : "section"}>
      <h2>{title}</h2>
      {split ? <div>{children}</div> : children}
    </section>
  );
}
