import CopyButton from "./CopyButton";

export default function CodeBlock({ code }: { code: string }) {
  return (
    <div className="mt-6 bg-panel">
      <div className="copy-row flex justify-end px-2 pt-2">
        <CopyButton text={code} />
      </div>
      <noscript>
        <style>{".copy-row{display:none}"}</style>
      </noscript>
      {/* Focusable, so the keyboard can scroll long lines. */}
      <pre tabIndex={0} role="region" aria-label="Commands" className="overflow-x-auto p-5 pt-2 font-mono text-[16px]">
        <code className="font-mono">{code}</code>
      </pre>
    </div>
  );
}
