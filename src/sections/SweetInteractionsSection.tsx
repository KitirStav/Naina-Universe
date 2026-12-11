import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { complimentsList } from '../data/storyContent';

export const SweetInteractionsSection: React.FC = () => {
  const [hugCount, setHugCount] = useState(0);
  const [showHugBurst, setShowHugBurst] = useState(false);
  const [complimentIdx, setComplimentIdx] = useState<number | null>(null);

  const handleHug = () => {
    setHugCount((prev) => prev + 1);
    setShowHugBurst(true);
    window.setTimeout(() => setShowHugBurst(false), 3200);
  };

  const handleCompliment = () => {
    setComplimentIdx((prev) => {
      if (prev === null) return 0;
      return (prev + 1) % complimentsList.length;
    });
  };

  return (
    <section className="relative z-10 mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-2">
        {/* Virtual Hug Card */}
        <div className="relative overflow-hidden rounded-[2rem] border border-sky-200/20 bg-gradient-to-br from-[#0b183a]/95 to-[#102350]/90 p-7 text-center shadow-xl sm:p-10">
          {showHugBurst && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              {Array.from({ length: 14 }, (_, i) => (
                <span
                  key={i}
                  className="animate-float-heart absolute bottom-6 text-xl"
                  style={
                    {
                      left: `${8 + ((i * 13) % 84)}%`,
                      animationDelay: `${(i % 4) * 0.2}s`,
                      '--float-duration': `${2.4 + (i % 3) * 0.4}s`,
                    } as React.CSSProperties
                  }
                >
                  {i % 2 === 0 ? '🫂' : '💙'}
                </span>
              ))}
            </div>
          )}

          <p className="text-xs font-medium tracking-wider text-sky-300">
            Virtual Hug Machine 🫂
          </p>
          <h3 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Jab Bhi Gale Lagne Ka Mann Kare
          </h3>

          <div className="my-6 flex justify-center">
            <motion.div
              animate={showHugBurst ? { scale: [1, 1.15, 1] } : { scale: 1 }}
              transition={{ duration: 0.7 }}
              className="flex h-24 w-24 items-center justify-center rounded-full border border-sky-300/30 bg-sky-500/15 text-4xl shadow-[0_0_40px_rgba(56,189,248,0.28)]"
            >
              🫂
            </motion.div>
          </div>

          <button
            type="button"
            onClick={handleHug}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_0_30px_rgba(56,189,248,0.4)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Tap here for a hug from Ritik.
          </button>

          <AnimatePresence>
            {hugCount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-sky-100/90 sm:text-base"
              >
                <p>
                  Door ho sakta hoon, lekin tumhare liye ek virtual hug toh bhej hi sakta hoon. 🫂
                </p>
                <div className="mt-2 flex items-center justify-center gap-3 text-xs text-sky-300">
                  <span>Hugs received today: {hugCount}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setHugCount(0);
                      setShowHugBurst(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-full border border-sky-300/25 px-2.5 py-0.5 text-[11px] font-medium text-sky-200 transition-colors hover:border-sky-300/60 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Compliment Machine Card */}
        <div className="flex flex-col justify-between rounded-[2rem] border border-sky-200/20 bg-slate-900/65 p-7 text-center backdrop-blur-xl sm:p-10">
          <div>
            <p className="text-xs font-medium tracking-wider text-sky-300">
              Compliment Machine ✨
            </p>
            <h3 className="font-display mt-2 text-3xl font-semibold text-white sm:text-4xl">
              Thoda Pyaar Aur Tareef Sunogi?
            </h3>
          </div>

          <div className="my-6 flex min-h-[112px] items-center justify-center rounded-2xl border border-sky-200/15 bg-[#07122c]/85 p-5">
            <AnimatePresence mode="wait">
              {complimentIdx !== null ? (
                <motion.p
                  key={complimentIdx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="font-display text-2xl font-semibold text-sky-100 sm:text-3xl"
                >
                  &ldquo;{complimentsList[complimentIdx]}&rdquo;
                </motion.p>
              ) : (
                <p className="flex items-center gap-2 text-sm text-sky-200/70">
                  <Sparkles className="h-4 w-4 text-sky-300" />
                  <span>Neeche wale button par tap karo, Naina!</span>
                </p>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCompliment}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-sky-300/35 bg-sky-500/20 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-sky-500/30 active:scale-[0.98]"
            >
              <Heart className="h-4 w-4 text-sky-300" />
              <span>Tell me something sweet, Ritik!</span>
            </button>
            {complimentIdx !== null && (
              <button
                type="button"
                onClick={() => setComplimentIdx(null)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sky-200/20 px-4 py-2 text-xs font-medium text-sky-200/80 transition-colors hover:border-sky-300/50 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
