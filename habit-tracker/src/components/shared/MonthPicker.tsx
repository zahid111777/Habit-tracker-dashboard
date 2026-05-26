import { useHabitContext } from "../../context/HabitContext";

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const YEARS = Array.from({ length: 11 }, (_, i) => 2020 + i);

export function MonthPicker() {
  const { activeYear, activeMonth, setActiveMonth } = useHabitContext();

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setActiveMonth(activeYear, Number(e.target.value));
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setActiveMonth(Number(e.target.value), activeMonth);
  };

  const selectClass = "text-sm font-semibold border-0 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer" +
    " text-white" ;

  return (
    <div className="flex items-center gap-2">
      <select
        value={activeYear}
        onChange={handleYearChange}
        className={selectClass}
        style={{ background: "rgba(255,255,255,0.15)" }}
        aria-label="Select year"
      >
        {YEARS.map((y) => (
          <option key={y} value={y} style={{ background: "#0f766e", color: "#fff" }}>{y}</option>
        ))}
      </select>
      <select
        value={activeMonth}
        onChange={handleMonthChange}
        className={selectClass}
        style={{ background: "rgba(255,255,255,0.15)" }}
        aria-label="Select month"
      >
        {MONTHS.map((name, idx) => (
          <option key={name} value={idx + 1} style={{ background: "#0f766e", color: "#fff" }}>{name}</option>
        ))}
      </select>
    </div>
  );
}

export default MonthPicker;
