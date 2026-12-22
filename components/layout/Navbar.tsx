"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import MobileMenu from "./MobileMenu";
import Logo from "../shared/Logo";

export default function Navbar() {
  const pathname = usePathname();
  const data = [
    {
      title: "About",
      href: "/",
    },
    {
      title: "Projects",
      href: "/projects",
    },
    {
      title: "Skills",
      href: "/skills",
    },
    {
      title: "Resume",
      href: "/resume",
    },
  ];

  return (
      <header className="site-header text-sm py-4 md:py-6 md:px-16 px-4 sm:px-6 border-b border-zinc-800 z-30 md:mb-20 mb-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/">
            <Logo className="h-[35px] w-[35px] text-primary-color" />
          </Link>

          <nav className="md:block hidden">
            <ul className="flex items-center gap-x-8">
              {data.map((link, id) => (
                <li key={id}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`)) ? "page" : undefined}
                    className={`light-active-nav min-h-11 flex items-center font-incognito text-white hover:text-primary-color duration-300 text-base focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-color`}
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex min-h-[40px] min-w-[40px] items-center justify-end gap-x-4">
            <MobileMenu />
          </div>
        </div>
      </header>
  );
}
