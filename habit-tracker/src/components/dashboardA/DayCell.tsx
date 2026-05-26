type DayCellProps = {
  day: number;
  isChecked: boolean;
  isDisabled: boolean;
  isToday: boolean;
  isWeekend: boolean;
  color: string;
  rowBg?: string;
  onToggle: () => void;
};

export function DayCell({ day, isChecked, isDisabled, isToday, isWeekend, color, rowBg = "#ffffff", onToggle }: DayCellProps) {
  if (isDisabled) {
    return (
      <td
        className="w-8 h-8 cursor-not-allowed border border-teal-100 text-center select-none"
        style={{ backgroundColor: "#e2e8f0" }}
      />
    );
  }

  let bg = rowBg;
  if (isChecked) bg = `${color}40`;
  else if (isToday) bg = "#fef9c3";
  else if (isWeekend) bg = rowBg === "#ffffff" ? "#f0fdfa" : "#ccfbf1";

  return (
    <td
      onClick={onToggle}
      style={{ backgroundColor: bg }}
      className={`w-8 h-8 text-center border border-teal-100 cursor-pointer select-none transition-all duration-150 hover:opacity-80 ${
        isToday ? "ring-1 ring-inset ring-amber-400" : ""
      } ${isChecked ? "shadow-inner" : ""}`}
      title={`Day ${day}`}
    >
      {isChecked && (
        <span className="font-black text-sm leading-none" style={{ color }}>
          ?
        </span>
      )}
    </td>
  );
}

export default DayCell;
