import { useHabitContext } from "../../context/HabitContext";

type GoalInputProps = {
  habitId: string;
  goal: number;
};

export function GoalInput({ habitId, goal }: GoalInputProps) {
  const { updateHabit } = useHabitContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    if (isNaN(val)) {
      updateHabit(habitId, { goal: 0 });
    } else {
      updateHabit(habitId, { goal: Math.min(31, Math.max(0, val)) });
    }
  };

  return (
    <input
      type="number"
      min={0}
      max={31}
      value={goal === 0 ? "" : goal}
      onChange={handleChange}
      placeholder="—"
      className="w-12 text-center text-sm font-medium border border-slate-200 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-teal-500 bg-white text-slate-700"
    />
  );
}

export default GoalInput;
