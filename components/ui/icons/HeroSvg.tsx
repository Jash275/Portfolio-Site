import Link from "next/link";
import { BiCheckCircle, BiGitBranch } from "react-icons/bi";

export default function HeroSvg() {
  return (
    <div className="hero-feature-card w-full rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 sm:p-6 shadow-sm shadow-zinc-950/40 relative overflow-hidden backdrop-blur-sm transition-all duration-300 hover:shadow-md">
      {/* Subtle top accent gradient */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600" />

      {/* Header badge */}
      <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-zinc-800/80">
        <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-400">
          <BiGitBranch className="h-4 w-4 text-emerald-500" />
          <span>Research Publication</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-emerald-950/80 text-emerald-300 border border-emerald-800/70">
          <BiCheckCircle className="h-3.5 w-3.5 text-emerald-500" />
          ISICVA 2026 Accepted
        </span>
      </div>

      {/* Featured Research Title & Summary */}
      <div>
        <h3 className="font-incognito font-semibold text-lg text-zinc-100 mb-2 leading-snug">
          Hybrid Legal Summarization &amp; RAG Q&amp;A
        </h3>
        <p className="text-xs text-zinc-400 leading-relaxed mb-4">
          Peer-reviewed research paper on legal text summarization and retrieval-augmented verification accepted at the International Symposium on Intelligent Systems (ISICVA 2026).
        </p>

        {/* Clean bottom citation & link */}
        <div className="pt-3 border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <span className=" text-zinc-400">DJSCE Mumbai · Dept. of IT</span>
          <Link
            href="/projects"
            className="font-medium text-emerald-400 hover:underline inline-flex items-center gap-0.5"
          >
            All Projects &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
