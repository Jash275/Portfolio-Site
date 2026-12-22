"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import Social from "@/components/shared/Social";

type Props = { pathname: string; links: { title: string; href: string }[] };

export default function MobileMenu({ pathname, links }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 900px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()} className="btn menu-btn">
        Menu
      </button>
      <dialog ref={dialog} aria-label="Menu" className="menu">
        <div className="flex justify-end">
          <button type="button" onClick={close} className="btn">Close</button>
        </div>
        <nav aria-label="Menu" className="mt-4">
          {links.map(({ title, href }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined}
            >
              <span className="pane" />
              {title}
            </Link>
          ))}
        </nav>
        <Social className="mt-4" />
      </dialog>
    </>
  );
}
