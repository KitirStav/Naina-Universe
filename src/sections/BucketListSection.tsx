import React, { useEffect, useState } from 'react';
import { CheckSquare, Plus, RotateCcw, Square, Trash2 } from 'lucide-react';
import { BucketListItem, defaultBucketList } from '../data/storyContent';

const STORAGE_KEY = 'naina_bucket_list_v1';

export const BucketListSection: React.FC = () => {
  const [items, setItems] = useState<BucketListItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BucketListItem[]) : defaultBucketList;
    } catch {
      return defaultBucketList;
    }
  });
  const [newTask, setNewTask] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTask.trim();
    if (!trimmed) return;
    setItems((prev) => [
      ...prev,
      { id: `custom-${Date.now()}`, text: trimmed, completed: false, isDefault: false },
    ]);
    setNewTask('');
  };

  const deleteCustomItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const completedCount = items.filter((item) => item.completed).length;

  return (
    <section
      id="bucket-list"
      className="relative z-10 mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
            Our Future Bucket List 🌍 · Saved Automatically
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
            Saath Mein Poore Karne Wale Dreams
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-xs font-medium text-sky-200/80 sm:text-sm">
            {completedCount}/{items.length} done
          </span>
          {(completedCount > 0 || items.length !== defaultBucketList.length) && (
            <button
              type="button"
              onClick={() => setItems(defaultBucketList)}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/15 px-3.5 py-1.5 text-xs font-medium text-sky-200/80 transition-colors hover:border-sky-300/45 hover:text-white whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="rounded-[2rem] border border-sky-200/20 bg-slate-900/65 p-6 backdrop-blur-xl sm:p-8">
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-sky-200/10 bg-[#07122c]/80 px-4 py-3.5 transition-colors hover:border-sky-300/30"
            >
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className="flex flex-1 items-center gap-3 text-left"
              >
                {item.completed ? (
                  <CheckSquare className="h-5 w-5 shrink-0 text-sky-400" />
                ) : (
                  <Square className="h-5 w-5 shrink-0 text-sky-200/50" />
                )}
                <span
                  className={`text-sm sm:text-base ${
                    item.completed
                      ? 'text-sky-200/60 line-through'
                      : 'text-sky-50'
                  }`}
                >
                  {item.text}
                </span>
              </button>

              {!item.isDefault && (
                <button
                  type="button"
                  onClick={() => deleteCustomItem(item.id)}
                  aria-label={`Remove ${item.text}`}
                  className="rounded-lg p-2 text-sky-200/60 transition-colors hover:bg-rose-500/15 hover:text-rose-300"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </li>
          ))}
        </ul>

        <form onSubmit={handleAdd} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Koi aur dream add karo, Naina..."
            aria-label="Add a new bucket list activity"
            className="min-h-[46px] flex-1 rounded-xl border border-sky-200/20 bg-slate-950/80 px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-sky-500 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-400 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>Add Activity</span>
          </button>
        </form>
      </div>
    </section>
  );
};
