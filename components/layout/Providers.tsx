"use client";

import { useEffect } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const frame = requestAnimationFrame(() => document.documentElement.classList.add("motion-ready"));
    return () => cancelAnimationFrame(frame);
  }, []);

  return children;
}
