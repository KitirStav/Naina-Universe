import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { personalDetails } from '../data/personalDetails';

interface OpeningEyesSequenceProps {
  onComplete: () => void;
}

export const OpeningEyesSequence: React.FC<OpeningEyesSequenceProps> = ({ onComplete }) => {
  // Stage progression:
  // 0: Dark midnight screen
  // 1: Eyes slowly reveal & eyelids open
  // 2: First line appears
  // 3: Second line ("Tumhari aankhein. ❤️") appears + continue button
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStage(1), 650);
    const t2 = window.setTimeout(() => setStage(2), 2400);
    const t3 = window.setTimeout(() => setStage(3), 4600);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <section
      aria-label="Opening eyes tribute for Naina"
      className="relative z-20 flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#040917] px-5 py-10 text-center"
    >
      {/* Subtle midnight radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: stage >= 1 ? 0.85 : 0.1,
          background:
            'radial-gradient(circle at 50% 42%, rgba(56, 189, 248, 0.16) 0%, rgba(30, 58, 138, 0.12) 40%, rgba(4, 9, 23, 1) 78%)',
        }}
      />

      {/* Skip intro control for accessibility */}
      <button
        type="button"
        onClick={onComplete}
        className="fixed top-5 right-5 z-30 rounded-full border border-sky-300/20 bg-slate-900/60 px-4 py-2 text-xs font-medium text-sky-200/80 backdrop-blur-md transition-colors hover:border-sky-300/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
      >
        Skip Intro →
      </button>

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        {/* Cinematic Eye Frame preserving Naina's exact photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: stage >= 1 ? 1 : 0, scale: stage >= 1 ? 1 : 0.94 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-10 overflow-hidden rounded-[2.5rem] border border-sky-200/20 bg-[#050b1c] shadow-[0_0_80px_rgba(56,189,248,0.18)]"
        >
          <div className="relative h-[200px] w-[320px] overflow-hidden sm:h-[260px] sm:w-[440px]">
            {/* Rotated original photograph so her eyes sit naturally upright horizontally without altering the source photo */}
            {!imageError ? (
              <div
                className={`absolute inset-0 flex items-center justify-center transition-transform duration-[2600ms] ease-out ${
                  stage >= 2 ? 'animate-gaze-gentle' : ''
                }`}
              >
                <div className="relative flex items-center justify-center -rotate-90">
                  <img
                    src={personalDetails.photos.nainaEyes}
                    alt="Naina ki aankhein"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-[340px] w-[220px] max-w-none object-cover object-center sm:h-[460px] sm:w-[280px]"
                  />
                </div>
              </div>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-slate-900 to-blue-950 text-sky-200">
                <span className="font-display text-2xl italic">Tumhari Aankhein 💙</span>
              </div>
            )}

            {/* Soft vignette blending edges into midnight blue */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                boxShadow: 'inset 0 0 42px 18px #040917',
              }}
            />

            {/* Opening Eyelid Illusion (parting smoothly when stage >= 1) */}
            <motion.div
              aria-hidden="true"
              initial={{ y: '0%' }}
              animate={{ y: stage >= 1 ? '-102%' : '0%' }}
              transition={{ duration: 1.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-b-[45%] bg-[#040917] shadow-[0_8px_24px_rgba(4,9,23,0.95)]"
            />
            <motion.div
              aria-hidden="true"
              initial={{ y: '0%' }}
              animate={{ y: stage >= 1 ? '102%' : '0%' }}
              transition={{ duration: 1.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 rounded-t-[45%] bg-[#040917] shadow-[0_-8px_24px_rgba(4,9,23,0.95)]"
            />

            {/* Subtle periodic blink overlay once opened */}
            {stage >= 2 && (
              <>
                <div
                  aria-hidden="true"
                  className="animate-blink-top pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#040917]/90"
                />
                <div
                  aria-hidden="true"
                  className="animate-blink-bottom pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#040917]/90"
                />
              </>
            )}
          </div>
        </motion.div>

        {/* Emotional Reveal Lines */}
        <div className="min-h-[140px] space-y-4">
          <AnimatePresence>
            {stage >= 2 && (
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-balance text-2xl font-medium tracking-wide text-sky-100 sm:text-3xl"
              >
                {personalDetails.opening.firstLine}
              </motion.p>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {stage >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8"
              >
                <p className="font-display text-3xl font-semibold italic text-sky-300 sm:text-4xl">
                  {personalDetails.opening.secondLine}
                </p>

                <button
                  type="button"
                  onClick={onComplete}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-500 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_0_32px_rgba(56,189,248,0.4)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap"
                >
                  Aage Badhein, Naina 💙
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
