"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";

const links = [
  { title: "Projects", href: "/projects" },
  { title: "Skills", href: "/skills" },
  { title: "Resume", href: "/resume" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="page flex h-[72px] items-center justify-between gap-6">
      <Link href="/" className="inline-flex min-h-[44px] items-center text-[19px] font-semibold">
        Jash Jivani
      </Link>
      <nav aria-label="Main" className="site-nav hidden desk:block">
        <ul className="flex gap-8">
          {links.map(({ title, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
                className="inline-flex min-h-[44px] items-center decoration-2 underline-offset-[6px] hover:underline aria-[current=page]:underline"
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <MobileMenu pathname={pathname} links={[{ title: "Home", href: "/" }, ...links]} />
      {/* The menu button needs JavaScript, so without it the plain links are shown at every width. */}
      <noscript>
        <style>{".site-nav{display:block}.menu-button{display:none}.site-nav ul{gap:16px}"}</style>
      </noscript>
    </header>
  );
}
