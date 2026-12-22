export default function PageHeading({ title, description }: { title: string; description: string }) {
  return (
    <header className="mb-12 pt-6 desk:pt-10">
      <h1 className="text-page">{title}</h1>
      <p className="mt-5 max-w-[34em] text-lead">{description}</p>
    </header>
  );
}
