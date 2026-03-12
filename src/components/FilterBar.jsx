export default function FilterBar({ categories, active, onChange, counts }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
            active === cat
              ? "bg-violet-500 text-white shadow-lg shadow-violet-500/25"
              : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white/80 border border-white/8"
          }`}
        >
          {cat}
          <span
            className={`ml-2 text-xs px-1.5 py-0.5 rounded-md ${
              active === cat
                ? "bg-white/20 text-white"
                : "bg-white/8 text-white/40"
            }`}
          >
            {counts[cat] ?? 0}
          </span>
        </button>
      ))}
    </div>
  );
}
