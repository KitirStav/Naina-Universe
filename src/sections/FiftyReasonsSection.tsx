import React, { useEffect, useState } from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { fiftyReasons } from '../data/reasons';

const STORAGE_KEY = 'naina_flipped_reasons_v1';

export const FiftyReasonsSection: React.FC = () => {
  const [flippedNumbers, setFlippedNumbers] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });
  const [activeGroup, setActiveGroup] = useState<number | 'all'>(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(flippedNumbers));
    } catch {
      // Ignore storage errors
    }
  }, [flippedNumbers]);

  const toggleCard = (num: number) => {
    setFlippedNumbers((prev) =>
      prev.includes(num) ? prev.filter((item) => item !== num) : [...prev, num]
    );
  };

  const revealCurrentBatch = () => {
    const visibleNums = visibleReasons.map((r) => r.number);
    setFlippedNumbers((prev) => Array.from(new Set([...prev, ...visibleNums])));
  };

  const resetAll = () => {
    setFlippedNumbers([]);
  };

  const groups = [
    { label: '1 – 10', start: 0, end: 10 },
    { label: '11 – 20', start: 10, end: 20 },
    { label: '21 – 30', start: 20, end: 30 },
    { label: '31 – 40', start: 30, end: 40 },
    { label: '41 – 50', start: 40, end: 50 },
  ];

  const visibleReasons =
    activeGroup === 'all'
      ? fiftyReasons
      : fiftyReasons.slice(groups[activeGroup].start, groups[activeGroup].end);

  return (
    <section
      id="reasons"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
            Har Ek Card Mein Ek Sachai · Click To Flip
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
            50 Reasons Why I Love You ❤️
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono-tabular text-xs text-sky-200/80 sm:text-sm">
            {flippedNumbers.length}/50 revealed
          </span>
          <button
            type="button"
            onClick={revealCurrentBatch}
            className="rounded-full border border-sky-300/30 bg-sky-500/15 px-4 py-2 text-xs font-semibold text-sky-200 transition-colors hover:bg-sky-500/25 whitespace-nowrap"
          >
            Sab Flip Karo
          </button>
          {flippedNumbers.length > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/15 px-3.5 py-2 text-xs font-medium text-sky-200/75 hover:border-sky-300/40 hover:text-white whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Group Filter Tabs */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {groups.map((grp, idx) => (
          <button
            key={grp.label}
            type="button"
            onClick={() => setActiveGroup(idx)}
            className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              activeGroup === idx
                ? 'bg-sky-500 text-white shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                : 'border border-sky-200/15 bg-slate-900/60 text-sky-100/80 hover:border-sky-300/40 hover:text-white'
            }`}
          >
            {grp.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setActiveGroup('all')}
          className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
            activeGroup === 'all'
              ? 'bg-sky-500 text-white shadow-[0_0_20px_rgba(56,189,248,0.35)]'
              : 'border border-sky-200/15 bg-slate-900/60 text-sky-100/80 hover:border-sky-300/40 hover:text-white'
          }`}
        >
          Saare 50 Ek Saath
        </button>
      </div>

      {/* 3D Flip Card Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {visibleReasons.map((reason) => {
          const isFlipped = flippedNumbers.includes(reason.number);
          return (
            <button
              key={reason.number}
              type="button"
              onClick={() => toggleCard(reason.number)}
              aria-pressed={isFlipped}
              className="perspective-1000 group h-44 w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              <div
                className={`transform-style-3d relative h-full w-full transition-transform duration-500 ${
                  isFlipped ? 'rotate-y-180' : 'group-hover:-translate-y-1'
                }`}
              >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-sky-300/20 bg-gradient-to-br from-[#0e1e46] to-[#08132d] p-4 text-center shadow-md">
                  <span className="font-mono-tabular text-xs font-medium text-sky-300/80">
                    Reason #{String(reason.number).padStart(2, '0')}
                  </span>
                  <div className="my-3 flex h-10 w-10 items-center justify-center rounded-full bg-sky-400/15 text-sky-300">
                    <Heart className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium text-sky-100/75">
                    Tap to reveal 💙
                  </span>
                </div>

                {/* Back Face */}
                <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-sky-200/40 bg-[#f4f8ff] p-4 text-slate-900 shadow-lg">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-blue-700">
                    <span>#{String(reason.number).padStart(2, '0')}</span>
                    <Heart className="h-3.5 w-3.5 fill-blue-600 text-blue-600" />
                  </div>
                  <p className="text-sm leading-snug font-medium text-slate-800">
                    {reason.text}
                  </p>
                  <span className="text-[10px] font-medium text-slate-400">
                    For Naina 💙
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
