import { useState, useMemo } from "react";
import { projects, categories, stats } from "./data/projects";
import Header from "./components/Header";
import FilterBar from "./components/FilterBar";
import ProjectCard from "./components/ProjectCard";
import StatsBar from "./components/StatsBar";

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "az", label: "A → Z" },
  { value: "za", label: "Z → A" },
  { value: "featured", label: "Featured First" },
];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  const categoryCounts = useMemo(() => {
    const counts = { All: projects.length };
    categories.slice(1).forEach((cat) => {
      counts[cat] = projects.filter((p) => p.category === cat).length;
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    let result = projects;

    if (activeCategory !== "All") {
      result = result.filter((p) => p.category === activeCategory);
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sort === "az") result = [...result].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") result = [...result].sort((a, b) => b.title.localeCompare(a.title));
    if (sort === "featured") result = [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

    return result;
  }, [activeCategory, query, sort]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Header
        query={query}
        onQueryChange={setQuery}
        total={projects.length}
        filtered={filtered.length}
      />

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-8">
        <StatsBar stats={stats} />

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <FilterBar
            categories={categories}
            active={activeCategory}
            onChange={setActiveCategory}
            counts={categoryCounts}
          />
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm text-white/30">Sort:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-white/5 border border-white/10 text-white/70 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-violet-500/60 cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value} className="bg-[#1a1a24]">
                  {o.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length > 0 ? (
          <>
            <div className="text-sm text-white/30">
              Showing{" "}
              <span className="text-white/60 font-medium">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "project" : "projects"}
              {activeCategory !== "All" && (
                <span> in <span className="text-violet-400">{activeCategory}</span></span>
              )}
              {query && (
                <span> matching "<span className="text-cyan-400">{query}</span>"</span>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-white/60 mb-2">No projects found</h3>
            <p className="text-white/30 text-sm mb-6">
              Try a different search term or category filter.
            </p>
            <button
              onClick={() => { setQuery(""); setActiveCategory("All"); }}
              className="px-5 py-2 rounded-lg bg-violet-500/20 text-violet-300 border border-violet-500/30 hover:bg-violet-500/30 transition-colors text-sm"
            >
              Clear filters
            </button>
          </div>
        )}
      </main>

      <footer className="border-t border-white/5 mt-16 py-8 text-center text-sm text-white/20">
        Built with React &amp; Tailwind CSS
      </footer>
    </div>
  );
}

export default App;
