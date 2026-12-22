"use client";

import { useEffect, useRef, useState } from "react";

export default function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setLabel("Copied");
      timer.current = window.setTimeout(() => setLabel("Copy"), 1500);
    } catch {
      setLabel("Select the text to copy it");
    }
  }

  return (
    <button type="button" onClick={copy} className="btn btn-secondary">
      <span aria-live="polite">{label}</span>
    </button>
  );
}
