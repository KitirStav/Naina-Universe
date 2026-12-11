import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';
import { finalSurpriseContent } from '../data/storyContent';

export const FinalSurpriseSection: React.FC = () => {
  const [revealed, setRevealed] = useState(false);

  return (
    <section
      id="surprise"
      className={`relative z-10 transition-colors duration-1000 ${
        revealed ? 'bg-[#030816]/90 py-24 sm:py-32' : 'py-16 sm:py-24'
      }`}
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        {!revealed ? (
          <div className="rounded-[2rem] border border-sky-200/20 bg-gradient-to-b from-slate-900/75 to-[#08132f]/90 p-8 shadow-2xl backdrop-blur-xl sm:p-14">
            <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
              Final Surprise · Dil Ki Aakhiri Baat
            </p>
            <h2 className="font-display text-balance mt-3 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
              Jaane Se Pehle Ek Aakhiri Pal
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-sky-100/75 sm:text-base">
              Yahan tak aayi ho, toh bas ek aakhiri button aur dabao, meri Naina.
            </p>

            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-500 px-8 py-3.5 text-base font-semibold text-white shadow-[0_0_40px_rgba(56,189,248,0.45)] transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98]"
            >
              <Sparkles className="h-5 w-5" />
              <span>{finalSurpriseContent.buttonText}</span>
            </button>
          </div>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[2rem] border border-sky-300/25 bg-gradient-to-b from-[#050c20] via-[#081638] to-[#040917] p-8 text-left shadow-[0_30px_100px_rgba(56,189,248,0.18)] sm:p-14"
            >
              {/* Floating Stars & Hearts */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                {Array.from({ length: 16 }, (_, i) => (
                  <span
                    key={i}
                    className="animate-float-heart absolute bottom-2 text-sm opacity-75"
                    style={
                      {
                        left: `${6 + ((i * 13) % 88)}%`,
                        animationDelay: `${(i % 5) * 0.45}s`,
                        '--float-duration': `${3.2 + (i % 3) * 0.6}s`,
                      } as React.CSSProperties
                    }
                  >
                    {i % 2 === 0 ? '💙' : '✨'}
                  </span>
                ))}
              </div>

              <div className="relative z-10 mx-auto max-w-2xl">
                <div className="mb-6 flex items-center gap-2 text-xs font-medium tracking-wider text-sky-300">
                  <Heart className="h-4 w-4 fill-sky-400 text-sky-400" />
                  <span>From Ritik, With Infinite Love</span>
                </div>

                <div className="space-y-4 text-lg leading-relaxed text-sky-50/95 sm:text-xl">
                  {finalSurpriseContent.paragraphs.map((line, idx) => (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, delay: 0.25 + idx * 0.22 }}
                      className={idx === 0 ? 'font-display text-3xl font-semibold text-sky-300' : ''}
                    >
                      {line}
                    </motion.p>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, delay: 1.9 }}
                  className="mt-9 border-t border-sky-200/15 pt-6"
                >
                  <p className="text-base text-sky-200/80">{finalSurpriseContent.closing}</p>
                  <p className="font-display mt-1 text-3xl font-semibold italic text-sky-300 sm:text-4xl">
                    {finalSurpriseContent.signature}
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
};
