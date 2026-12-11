import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface ChoicePair {
  id: string;
  prompt: string;
  optionA: string;
  optionB: string;
  replyA: string;
  replyB: string;
}

const pairs: ChoicePair[] = [
  {
    id: 'drive-movie',
    prompt: 'Ek shaam saath bitani ho toh?',
    optionA: 'Long drive',
    optionB: 'Movie night',
    replyA: 'Long drive + tumhare favourite gaane + thandi hawa — done! 🚗💙',
    replyB: 'Cozy movie night + snacks + bina ruke baatein — best plan! 🍿',
  },
  {
    id: 'icecream-choco',
    prompt: 'Meethe mein kya chalega?',
    optionA: 'Ice cream',
    optionB: 'Chocolate',
    replyA: 'Thandi thandi ice cream tumhari smile jitni sweet! 🍦',
    replyB: 'Chocolate matlab mood instant 100% happy! 🍫',
  },
  {
    id: 'cuddles-kisses',
    prompt: 'Pyaar dikhane ka best tareeka?',
    optionA: 'Cuddles',
    optionB: 'Kisses',
    replyA: 'Warm cuddles jismein saari thakaan gayab ho jaaye! 🫂',
    replyB: 'Sweet kisses — dono hi unlimited milenge waise! 😘',
  },
  {
    id: 'mountains-beaches',
    prompt: 'Hamari pehli dream trip kahan hogi?',
    optionA: 'Mountains',
    optionB: 'Beaches',
    replyA: 'Thande pahad, chai aur tum — ekdum dreamy! 🏔️',
    replyB: 'Neela samundar, shaam ka sunset aur haath mein haath! 🌊',
  },
  {
    id: 'calls-messages',
    prompt: 'Din bhar baatein karne ke liye?',
    optionA: 'Calls',
    optionB: 'Long messages',
    replyA: 'Kyunki tumhari awaaz sunna sabse zyada sukoon deta hai! 📞',
    replyB: 'Lambe pyaar bhare messages jo baar baar padhne ka mann kare! 💌',
  },
];

const STORAGE_KEY = 'naina_this_or_that_v1';

export const ThisOrThatGame: React.FC = () => {
  const [picks, setPicks] = useState<Record<string, 'A' | 'B'>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, 'A' | 'B'>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(picks));
    } catch {
      // Ignore storage errors
    }
  }, [picks]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-sky-100/80">
          Apni pasand choose karo, Naina — dekhte hain hamara next plan kya banta hai!
        </p>
        <div className="flex items-center gap-3">
          <span className="font-mono-tabular text-xs text-sky-300">
            {Object.keys(picks).length}/{pairs.length} chosen
          </span>
          {Object.keys(picks).length > 0 && (
            <button
              type="button"
              onClick={() => setPicks({})}
              className="inline-flex items-center gap-1 rounded-full border border-sky-200/20 px-3 py-1 text-xs font-medium text-sky-200 hover:border-sky-300/50 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {pairs.map((item) => {
          const picked = picks[item.id];
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-sky-200/15 bg-[#07122c]/85 p-5"
            >
              <p className="text-sm font-medium text-sky-200">{item.prompt}</p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPicks((prev) => ({ ...prev, [item.id]: 'A' }))}
                  className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    picked === 'A'
                      ? 'border-sky-400 bg-sky-500 text-white'
                      : 'border-sky-200/15 bg-slate-900/70 text-sky-100 hover:border-sky-300/40'
                  }`}
                >
                  {item.optionA}
                </button>
                <button
                  type="button"
                  onClick={() => setPicks((prev) => ({ ...prev, [item.id]: 'B' }))}
                  className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    picked === 'B'
                      ? 'border-sky-400 bg-sky-500 text-white'
                      : 'border-sky-200/15 bg-slate-900/70 text-sky-100 hover:border-sky-300/40'
                  }`}
                >
                  {item.optionB}
                </button>
              </div>
              {picked && (
                <p className="mt-3 text-xs leading-relaxed text-sky-300">
                  {picked === 'A' ? item.replyA : item.replyB}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
