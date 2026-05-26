type LegendPanelProps = {
  completeDaysCount: number;
};

export function LegendPanel({ completeDaysCount }: LegendPanelProps) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[9px] font-bold uppercase tracking-widest text-teal-500 mb-1">Legend</p>
      <div className="flex flex-col gap-1.5 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: "#22c55e" }} />
          <span>All habits completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full flex-shrink-0 border border-yellow-400"
            style={{ background: "linear-gradient(to right, #facc15 50%, #fef9c3 50%)" }}
          />
          <span>Some habits completed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full flex-shrink-0 border border-slate-300 bg-white" />
          <span>No habits completed</span>
        </div>
      </div>
      <div
        className="flex items-center gap-2 mt-3 px-3 py-2 rounded-lg border"
        style={{ background: "#fff1f2", borderColor: "#fecaca" }}
      >
        <span className="text-base leading-none">&#x1F534;</span>
        <span className="text-[10px] font-bold uppercase tracking-wide text-red-700 flex-1">
          Days with all habits completed
        </span>
        <span
          className="text-sm font-black rounded-full w-7 h-7 flex items-center justify-center flex-shrink-0"
          style={{ background: "#ef4444", color: "#ffffff" }}
        >
          {completeDaysCount}
        </span>
      </div>
    </div>
  );
}

export default LegendPanel;