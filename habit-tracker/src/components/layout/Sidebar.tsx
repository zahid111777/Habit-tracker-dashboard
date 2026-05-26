import { useState, useRef } from "react";
import { Plus, Trash2, GripVertical, Check, X, Edit2 } from "lucide-react";
import { useHabitContext, HABIT_COLORS } from "../../context/HabitContext";
import type { Habit } from "../../types";

export function Sidebar() {
  const { habits, addHabit, updateHabit, deleteHabit, reorderHabits } = useHabitContext();

  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState(HABIT_COLORS[0]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const dragOverId = useRef<string | null>(null);

  const handleAddSave = () => {
    const trimmed = newName.trim();
    if (!trimmed || habits.length >= 15) return;
    const colorIndex = habits.length % HABIT_COLORS.length;
    addHabit(trimmed, newColor || HABIT_COLORS[colorIndex]);
    setNewName("");
    setNewColor(HABIT_COLORS[(habits.length + 1) % HABIT_COLORS.length]);
    setIsAdding(false);
  };

  const handleAddKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleAddSave();
    if (e.key === "Escape") { setIsAdding(false); setNewName(""); }
  };

  const startEdit = (habit: Habit) => {
    setEditingId(habit.id);
    setEditName(habit.name);
  };

  const saveEdit = (id: string) => {
    const trimmed = editName.trim();
    if (trimmed) updateHabit(id, { name: trimmed });
    setEditingId(null);
  };

  const handleEditKeyDown = (e: React.KeyboardEvent, id: string) => {
    if (e.key === "Enter") saveEdit(id);
    if (e.key === "Escape") setEditingId(null);
  };

  // Drag-and-drop reorder
  const handleDragStart = (id: string) => setDraggingId(id);
  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    dragOverId.current = id;
  };
  const handleDrop = () => {
    if (!draggingId || !dragOverId.current || draggingId === dragOverId.current) {
      setDraggingId(null);
      return;
    }
    const fromIdx = habits.findIndex((h) => h.id === draggingId);
    const toIdx = habits.findIndex((h) => h.id === dragOverId.current);
    if (fromIdx === -1 || toIdx === -1) { setDraggingId(null); return; }
    const newOrder = [...habits];
    const [moved] = newOrder.splice(fromIdx, 1);
    newOrder.splice(toIdx, 0, moved);
    reorderHabits(newOrder);
    setDraggingId(null);
    dragOverId.current = null;
  };

  return (
    <aside className="w-72 min-h-screen flex flex-col border-r border-slate-200" style={{ background: "linear-gradient(180deg, #f0fdfa 0%, #ffffff 120px)" }}>
      {/* Sidebar header */}
      <div className="px-4 py-4 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-slate-700">My Habits</h2>
            <p className="text-xs text-slate-400 mt-0.5">{habits.length} of 15 tracked</p>
          </div>
          {/* Mini progress ring */}
          <div className="relative w-9 h-9">
            <svg className="w-9 h-9 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="14" fill="none" stroke="#e2e8f0" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="14" fill="none"
                stroke="#0d9488" strokeWidth="3" strokeLinecap="round"
                strokeDasharray={`${(habits.length / 15) * 87.96} 87.96`}
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-teal-600">
              {habits.length}/15
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {habits.length === 0 && !isAdding && (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center mb-4">
              <Plus className="w-7 h-7 text-teal-500" />
            </div>
            <p className="text-sm font-medium text-slate-600 mb-1">No habits yet</p>
            <p className="text-xs text-slate-400">Add your first habit to get started</p>
          </div>
        )}

        {habits.map((habit) => (
          <div
            key={habit.id}
            draggable
            onDragStart={() => handleDragStart(habit.id)}
            onDragOver={(e) => handleDragOver(e, habit.id)}
            onDrop={handleDrop}
            className={`group flex items-center gap-2 mx-2 px-2 py-2 rounded-xl hover:bg-white hover:shadow-sm transition-all duration-150 ${
              draggingId === habit.id ? "opacity-40 scale-95" : ""
            }`}
          >
            {/* Drag handle */}
            <GripVertical className="w-4 h-4 text-slate-300 group-hover:text-slate-400 cursor-grab flex-shrink-0" />

            {/* Color swatch */}
            <div
              className="w-3 h-3 rounded-full flex-shrink-0 shadow-sm"
              style={{ backgroundColor: habit.color }}
            />

            {/* Name or edit input */}
            {editingId === habit.id ? (
              <input
                autoFocus
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                onKeyDown={(e) => handleEditKeyDown(e, habit.id)}
                onBlur={() => saveEdit(habit.id)}
                className="flex-1 text-sm border border-teal-400 rounded px-2 py-0.5 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            ) : (
              <span
                className="flex-1 text-sm text-slate-700 truncate"
                title={habit.name}
              >
                {habit.name}
              </span>
            )}

            {/* Action buttons */}
            {editingId === habit.id ? (
              <button
                onClick={() => saveEdit(habit.id)}
                className="text-teal-600 hover:text-teal-700 flex-shrink-0"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            ) : deleteConfirmId === habit.id ? (
              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  onClick={() => { deleteHabit(habit.id); setDeleteConfirmId(null); }}
                  className="text-xs text-red-600 font-medium hover:text-red-700"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                <button
                  onClick={() => startEdit(habit)}
                  className="text-slate-400 hover:text-slate-600"
                  title="Rename"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setDeleteConfirmId(habit.id)}
                  className="text-slate-400 hover:text-red-500"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}

        {/* Inline add form */}
        {isAdding && (
          <div className="mx-2 my-1 rounded-xl bg-white shadow-md border border-teal-100 p-3 flex flex-col gap-2">
            {/* Color picker */}
            <div className="flex gap-1.5 flex-wrap">
              {HABIT_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => setNewColor(c)}
                  className={`w-5 h-5 rounded-full transition-all duration-150 ${
                    newColor === c ? "ring-2 ring-offset-1 ring-teal-600 scale-110 shadow-sm" : "hover:scale-110"
                  }`}
                  style={{ backgroundColor: c }}
                  title={c}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                autoFocus
                placeholder="Habit name…"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={handleAddKeyDown}
                maxLength={50}
                className="flex-1 text-sm border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-teal-400 bg-slate-50"
              />
              <button
                onClick={handleAddSave}
                disabled={!newName.trim()}
                className="w-7 h-7 rounded-lg bg-teal-500 flex items-center justify-center text-white hover:bg-teal-600 disabled:opacity-40 transition-colors"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => { setIsAdding(false); setNewName(""); }}
                className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-200 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add habit button */}
      {!isAdding && habits.length < 15 && (
        <div className="px-3 py-4 border-t border-slate-100">
          <button
            onClick={() => setIsAdding(true)}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white rounded-xl transition-all duration-200 hover:opacity-90 hover:shadow-md active:scale-95"
            style={{ background: "linear-gradient(90deg, #0d9488, #7c3aed)" }}
          >
            <Plus className="w-4 h-4" />
            Add Habit
          </button>
        </div>
      )}
      {habits.length >= 15 && (
        <div className="px-4 py-3 border-t border-slate-100">
          <p className="text-xs text-slate-400 text-center">Maximum 15 habits reached</p>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
