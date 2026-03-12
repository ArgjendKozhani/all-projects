export default function StatsBar({ stats }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stats.map(({ label, value }) => (
        <div
          key={label}
          className="bg-white/3 border border-white/6 rounded-xl px-5 py-4 text-center"
        >
          <div className="text-2xl font-bold text-white">{value}</div>
          <div className="text-xs text-white/40 mt-1 uppercase tracking-wide">{label}</div>
        </div>
      ))}
    </div>
  );
}
