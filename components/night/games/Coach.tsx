import { INSPECTOR } from "@/lib/art";
import Art from "@/components/art/Art";

const FACE = INSPECTOR.replace('viewBox="0 0 60 100"', 'viewBox="8 2 44 44"');

/** The inspector explains what to do and why. The only live region in a game. */
export default function Coach({ children }: { children: React.ReactNode }) {
  return (
    <div className="coach">
      <Art svg={FACE} className="face" />
      <p aria-live="polite">{children}</p>
    </div>
  );
}
