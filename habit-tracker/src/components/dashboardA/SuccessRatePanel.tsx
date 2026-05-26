type SuccessRatePanelProps = {
  rate: number;
};

function getMotivation(rate: number): { message: string; emoji: string } {
  if (rate >= 90) return { message: "AMAZING!",   emoji: "??????" };
  if (rate >= 75) return { message: "GOOD JOB",   emoji: "????" };
  if (rate >= 50) return { message: "KEEP GOING", emoji: "??" };
  return           { message: "NEEDS WORK",        emoji: "??" };
}

function getBorderColor(rate: number): string {
  if (rate >= 75) return "#22c55e";
  if (rate >= 50) return "#eab308";
  return "#ef4444";
}

function getTextColor(rate: number): string {
  if (rate >= 75) return "#15803d";
  if (rate >= 50) return "#a16207";
  return "#dc2626";
}

export function SuccessRatePanel({ rate }: SuccessRatePanelProps) {
  const { message, emoji } = getMotivation(rate);
  const border = getBorderColor(rate);
  const textColor = getTextColor(rate);

  return (
    <div
      className="flex flex-col items-center justify-center px-6 py-4 rounded-xl bg-white shadow-sm min-w-[170px]"
      style={{ border: `2px solid ${border}` }}
    >
      <p className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: textColor }}>
        SUCCESS RATE
      </p>
      <p className="text-5xl font-black leading-none" style={{ color: textColor }}>
        {rate.toFixed(1)}%
      </p>
      <p className="text-xl mt-1.5">{emoji}</p>
      <p className="text-sm font-extrabold tracking-wide mt-0.5" style={{ color: textColor }}>
        {message}
      </p>
    </div>
  );
}

export default SuccessRatePanel;
