export default function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-[72px] desk:mt-28">
      <h2 className="mb-7 text-section">{title}</h2>
      {children}
    </section>
  );
}
