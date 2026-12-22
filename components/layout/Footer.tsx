import Art from "@/components/art/Art";
import Social from "@/components/shared/Social";
import { TAXI } from "@/lib/art";

export default function Footer() {
  return (
    <footer className="foot">
      <Art svg={TAXI} className="taxi" />
      <div className="page">
        <p>
          Shift over? Email me at{" "}
          <a href="mailto:jashjivani999@gmail.com" className="py-3">jashjivani999@gmail.com</a>.
        </p>
        <Social names={["GitHub", "LinkedIn"]} />
        <p className="muted">&copy; {new Date().getFullYear()} Jash Jivani</p>
      </div>
    </footer>
  );
}
