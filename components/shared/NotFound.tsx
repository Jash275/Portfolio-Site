import Link from "next/link";
import { STAND } from "@/lib/art";
import PageHead from "./PageHead";

export default function NotFoundComponent() {
  return (
    <main id="content" className="page">
      <PageHead title="Nobody works in this room." lead="The address may be old or mistyped." room="vacant" inspectorAt={STAND.vacant}>
        <div className="row mt-6">
          <Link href="/" className="btn primary">Go to home</Link>
          <Link href="/projects" className="btn">See projects</Link>
        </div>
      </PageHead>
    </main>
  );
}
