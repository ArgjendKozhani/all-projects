const categoryColors = {
  React: "text-violet-300 bg-violet-500/10 border-violet-500/20",
  "API Integration": "text-cyan-300 bg-cyan-500/10 border-cyan-500/20",
};

export default function ProjectCard({ project }) {
  const { title, description, category, tags, github, live, gradient, featured, image } = project;

  return (
    <div className="group relative flex flex-col bg-[#13131a] border border-white/6 rounded-2xl overflow-hidden hover:border-white/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40">
      <div className="relative h-48 w-full overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={`w-full h-full bg-linear-to-br ${gradient} flex items-center justify-center`}>
            <span className="text-white/20 text-5xl font-black tracking-tighter select-none">
              {title.split(" ").map((w) => w[0]).join("").slice(0, 2)}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-[#13131a] via-transparent to-transparent opacity-60" />
        <div className={`absolute bottom-0 left-0 right-0 h-px bg-linear-to-r ${gradient}`} />
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                categoryColors[category] ?? "text-white/50 bg-white/5 border-white/10"
              }`}
            >
              {category}
            </span>
            {featured && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full text-amber-300 bg-amber-500/10 border border-amber-500/20">
                Featured
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repository"
                className="text-white/30 hover:text-white/80 transition-colors p-1"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
            )}
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live demo"
                className="text-white/30 hover:text-white/80 transition-colors p-1"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>
        </div>

        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-violet-200 transition-colors leading-snug">
          {title}
        </h3>

        <p className="text-sm text-white/50 leading-relaxed flex-1 mb-5">{description}</p>

        <div className="flex flex-wrap gap-1.5 mt-auto">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-white/40 border border-white/6 hover:bg-white/8 hover:text-white/60 transition-colors cursor-default"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 py-4 border-t border-white/5 flex gap-3">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-center text-sm font-medium py-2 rounded-lg bg-white/5 text-white/60 hover:bg-white/10 hover:text-white transition-all"
          >
            View Code
          </a>
        )}
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm font-medium py-2 rounded-lg transition-all ${
              github
                ? "flex-1 text-center bg-linear-to-r from-violet-500 to-cyan-500 text-white hover:opacity-90 hover:shadow-lg hover:shadow-violet-500/20"
                : "w-full text-center bg-linear-to-r from-violet-500 to-cyan-500 text-white hover:opacity-90"
            }`}
          >
            Live Demo
          </a>
        )}
        {!live && (
          <span className="flex-1 text-center text-sm py-2 text-white/20 rounded-lg bg-white/3 border border-white/5">
            No Live Demo
          </span>
        )}
      </div>
    </div>
  );
}
