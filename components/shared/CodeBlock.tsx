import CopyButton from "./CopyButton";

export default function CodeBlock({ code }: { code: string }) {
  return (
    <div className="mt-5 rounded-[4px] bg-street">
      <div className="copy-row flex justify-end px-2 pt-2">
        <CopyButton text={code} />
      </div>
      <noscript>
        <style>{".copy-row{display:none}"}</style>
      </noscript>
      {/* Focusable, so the keyboard can scroll long lines. */}
      <pre tabIndex={0} role="region" aria-label="Commands" className="!mt-0 !pt-2">
        <code>{code}</code>
      </pre>
    </div>
  );
}
