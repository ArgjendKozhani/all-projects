export default function Header({ query, onQueryChange, total, filtered }) {
  return (
    <header className="relative overflow-hidden bg-[#0d0d12] border-b border-white/5">
      <div className="absolute inset-0 bg-linear-to-br from-violet-900/20 via-transparent to-cyan-900/20 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-px bg-linear-to-r from-transparent via-violet-500/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6 pt-16 pb-12">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white/80 transition-colors mb-10 group"
        >
          <svg
            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Portfolio
        </a>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-400 bg-violet-500/10 border border-violet-500/20 px-3 py-1 rounded-full">
                All Projects
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-none">
              Things I&apos;ve{" "}
              <span className="bg-linear-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Built
              </span>
            </h1>
            <p className="mt-4 text-lg text-white/50 max-w-xl leading-relaxed">
              A complete collection of my work — from full-stack applications to
              open-source tools. Each project reflects a problem solved.
            </p>
          </div>

          <div className="relative w-full lg:w-80 shrink-0">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <svg
                className="w-4 h-4 text-white/30"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search projects or tech stack..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              className="w-full bg-white/5 border border-white/10 text-white placeholder-white/30 rounded-xl pl-11 pr-4 py-3 text-sm focus:outline-none focus:border-violet-500/60 focus:bg-white/8 transition-all"
            />
            {query && (
              <span className="absolute inset-y-0 right-4 flex items-center text-xs text-white/30">
                {filtered}/{total}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
