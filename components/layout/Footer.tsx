import Social from "@/components/shared/Social";

export default function Footer() {
  return (
    <footer className="page mt-[72px] desk:mt-28">
      <div className="border-t border-rule py-12">
        <div className="flex flex-col gap-x-12 gap-y-4 desk:flex-row desk:items-center desk:justify-between">
          <p className="max-w-[34em]">
            Have a role or project in mind? Email me at{" "}
            <a href="mailto:jashjivani999@gmail.com" className="link py-3">jashjivani999@gmail.com</a>.
          </p>
          <Social names={["GitHub", "LinkedIn"]} />
        </div>
        <p className="mt-6 text-small text-muted">&copy; {new Date().getFullYear()} Jash Jivani</p>
      </div>
    </footer>
  );
}
