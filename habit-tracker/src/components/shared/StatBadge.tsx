type StatBadgeProps = {
  value: number;    // 0–100
  label?: string;
  size?: "sm" | "md" | "lg";
};

export function StatBadge({ value, label, size = "md" }: StatBadgeProps) {
  const colorClass =
    value >= 75
      ? "bg-green-100 text-green-700"
      : value >= 50
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  const sizeClass =
    size === "sm"
      ? "text-xs px-2 py-0.5"
      : size === "lg"
      ? "text-base px-3 py-1 font-bold"
      : "text-sm px-2.5 py-0.5 font-semibold";

  return (
    <span className={`inline-flex items-center rounded-full font-semibold ${colorClass} ${sizeClass}`}>
      {label && <span className="mr-1">{label}</span>}
      {value.toFixed(1)}%
    </span>
  );
}

export default StatBadge;
