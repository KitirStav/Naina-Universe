import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Music, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayCakeContent } from '../data/storyContent';

function playGentleBirthdayChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    // Simple gentle "Happy Birthday" first 2 phrases in soft sine bell notes
    const notes: { freq: number; start: number; dur: number }[] = [
      { freq: 261.63, start: 0.0, dur: 0.25 },
      { freq: 261.63, start: 0.3, dur: 0.2 },
      { freq: 293.66, start: 0.55, dur: 0.45 },
      { freq: 261.63, start: 1.05, dur: 0.45 },
      { freq: 349.23, start: 1.55, dur: 0.45 },
      { freq: 329.63, start: 2.05, dur: 0.85 },

      { freq: 261.63, start: 3.1, dur: 0.25 },
      { freq: 261.63, start: 3.4, dur: 0.2 },
      { freq: 293.66, start: 3.65, dur: 0.45 },
      { freq: 261.63, start: 4.15, dur: 0.45 },
      { freq: 392.0, start: 4.65, dur: 0.45 },
      { freq: 349.23, start: 5.15, dur: 0.9 },
    ];

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = n.freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + n.start);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + n.start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + n.start);
      osc.stop(ctx.currentTime + n.start + n.dur + 0.05);
    });
  } catch {
    // Ignore audio context errors if blocked
  }
}

export const BirthdayCakeSection: React.FC = () => {
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [celebrating, setCelebrating] = useState(false);

  const allBlownOut = candlesLit.every((lit) => !lit);

  const toggleCandle = (idx: number) => {
    setCandlesLit((prev) => {
      const next = [...prev];
      next[idx] = false;
      if (next.every((lit) => !lit)) {
        setCelebrating(true);
      }
      return next;
    });
  };

  const blowAllCandles = () => {
    setCandlesLit([false, false, false]);
    setCelebrating(true);
  };

  const relightCandles = () => {
    setCandlesLit([true, true, true]);
    setCelebrating(false);
  };

  return (
    <section
      id="cake"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-sky-300/25 bg-gradient-to-br from-[#0a1738]/95 via-[#0e2252]/90 to-[#07112b]/95 p-6 shadow-[0_24px_80px_rgba(2,8,23,0.8)] sm:p-10 lg:p-14">
        {/* Celebration Confetti & Floating Balloons */}
        <AnimatePresence>
          {celebrating && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden"
            >
              {Array.from({ length: 20 }, (_, i) => (
                <span
                  key={i}
                  className="animate-float-heart absolute bottom-0 text-xl"
                  style={
                    {
                      left: `${4 + ((i * 11) % 92)}%`,
                      animationDelay: `${(i % 6) * 0.25}s`,
                      '--float-duration': `${2.6 + (i % 4) * 0.5}s`,
                    } as React.CSSProperties
                  }
                >
                  {i % 4 === 0 ? '🎈' : i % 4 === 1 ? '💙' : i % 4 === 2 ? '✨' : '🎉'}
                </span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Animated Birthday Cake */}
          <div className="flex flex-col items-center justify-center lg:col-span-5">
            <div className="relative flex flex-col items-center pt-10">
              {/* 3 Interactive Candles */}
              <div className="mb-1 flex items-end justify-center gap-7">
                {candlesLit.map((isLit, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => toggleCandle(idx)}
                    aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
                    className="group relative flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
                  >
                    {/* Flame or wisp */}
                    <div className="mb-1 flex h-8 items-end justify-center">
                      {isLit ? (
                        <div className="animate-candle-flame relative h-6 w-4 rounded-full bg-gradient-to-t from-amber-500 via-yellow-300 to-white shadow-[0_0_20px_rgba(251,191,36,0.9)]" />
                      ) : (
                        <span className="text-xs text-sky-200/70">💨</span>
                      )}
                    </div>
                    {/* Candle Body */}
                    <div className="h-12 w-3.5 rounded-t-md bg-gradient-to-b from-sky-200 to-blue-400 shadow-sm" />
                  </button>
                ))}
              </div>

              {/* Cake Top Frosting Layer */}
              <div className="h-12 w-48 rounded-t-2xl border-b-4 border-sky-200/60 bg-gradient-to-b from-sky-100 to-sky-300 shadow-inner" />
              {/* Cake Middle Layer */}
              <div className="relative flex h-16 w-60 items-center justify-center rounded-t-xl border-b-4 border-blue-900/40 bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-600 shadow-lg">
                <span className="font-display text-lg font-semibold italic text-white">
                  Naina 💙
                </span>
              </div>
              {/* Cake Base Plate */}
              <div className="h-3.5 w-72 rounded-full bg-gradient-to-r from-slate-300 via-white to-slate-300 shadow-xl" />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {!allBlownOut ? (
                <button
                  type="button"
                  onClick={blowAllCandles}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(56,189,248,0.4)] transition-transform hover:scale-[1.03]"
                >
                  <Flame className="h-4 w-4" />
                  <span>Wish Maango &amp; Blow Candles 🎂</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={relightCandles}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sky-300/35 bg-slate-900/70 px-5 py-2 text-xs font-semibold text-sky-200 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Candles Phir Se Jalao</span>
                </button>
              )}

              <button
                type="button"
                onClick={playGentleBirthdayChime}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sky-200/20 bg-slate-900/60 px-5 py-2 text-xs font-semibold text-sky-200 transition-colors hover:border-sky-300/50 hover:text-white"
              >
                <Music className="h-3.5 w-3.5" />
                <span>Play Birthday Tune 🎵</span>
              </button>
            </div>
          </div>

          {/* Birthday Message */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-medium tracking-wider text-sky-300">
              <Sparkles className="h-4 w-4" />
              <span>25 December · Celebration</span>
            </div>

            <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
              {birthdayCakeContent.heading}
            </h2>

            <div className="mt-5 space-y-3.5 text-base leading-relaxed text-sky-100/85 sm:text-lg">
              {birthdayCakeContent.paragraphs.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            {celebrating && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border border-sky-300/35 bg-sky-500/15 p-4 text-sm font-medium text-sky-100"
              >
                Yayyy! Candles blow ho gayi! Bhagwan kare tumhari har wish jaldi poori ho, meri
                Kuchupuchu! 🎉💙
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
