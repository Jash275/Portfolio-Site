"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";

const links = [
  { title: "Projects", href: "/projects" },
  { title: "Skills", href: "/skills" },
  { title: "Resume", href: "/resume" },
];

/** The logo is drawn on the server, so the artwork stays out of this page script. */
export default function Navbar({ logo }: { logo: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <header className="page top">
      <Link href="/" className="brand">
        {logo}
        Jash Jivani
      </Link>
      <nav aria-label="Main">
        {links.map(({ title, href }) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
          >
            {title}
          </Link>
        ))}
      </nav>
      <MobileMenu pathname={pathname} links={[{ title: "Home", href: "/" }, ...links]} />
      {/* The menu button needs JavaScript, so without it the plain links are shown at every width. */}
      {/* Anything marked needs-js is hidden on every page. */}
      <noscript>
        <style>{".needs-js{display:none!important}@media(max-width:899px){.top,.top>nav{gap:16px}.top>nav{display:flex}.menu-btn{display:none}}"}</style>
      </noscript>
    </header>
  );
}
