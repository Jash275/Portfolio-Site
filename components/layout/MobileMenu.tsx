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
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="menu-button btn btn-secondary desk:hidden"
      >
        Menu
      </button>
      <dialog
        ref={dialog}
        aria-label="Menu"
        className="m-0 h-[100dvh] max-h-none w-full max-w-none overflow-y-auto bg-raised p-0 text-ink"
      >
        <div className="page pb-12">
          <div className="flex h-[72px] items-center justify-end">
            <button type="button" onClick={close} className="btn btn-secondary">
              Close
            </button>
          </div>
          <nav aria-label="Menu">
            <ul className="mt-6 border-t border-rule">
              {links.map(({ title, href }) => (
                <li key={href} className="border-b border-rule">
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={pathname === href || (href !== "/" && pathname.startsWith(`${href}/`)) ? "page" : undefined}
                    className="flex h-16 items-center text-[32px] font-semibold tracking-[-0.015em] decoration-2 underline-offset-[6px] aria-[current=page]:underline"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <Social className="mt-6" />
        </div>
      </dialog>
    </>
  );
}
