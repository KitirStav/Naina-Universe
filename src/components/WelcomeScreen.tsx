import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { personalDetails } from '../data/personalDetails';

interface WelcomeScreenProps {
  onEnter: () => void;
  onReplayEyes: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onEnter, onReplayEyes }) => {
  return (
    <section
      aria-label="Welcome screen for Naina"
      className="relative z-20 flex min-h-screen flex-col items-center justify-center px-6 py-12 text-center"
    >
      {/* Dreamy glowing blue orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-sky-500/15 blur-[100px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-2xl rounded-3xl border border-sky-200/15 bg-slate-900/55 p-8 shadow-[0_24px_80px_rgba(2,8,23,0.75)] backdrop-blur-xl sm:p-12"
      >
        <div className="mb-5 flex items-center justify-center gap-2 text-xs font-medium tracking-widest text-sky-300/90">
          <Sparkles className="h-3.5 w-3.5" />
          <span>Made with love by {personalDetails.creatorName}</span>
          <span aria-hidden="true">·</span>
          <span>{personalDetails.birthdayDisplayDate}</span>
        </div>

        <h1 className="font-display text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
          {personalDetails.welcome.heading}
        </h1>

        <div className="mx-auto mt-6 max-w-lg space-y-3 text-base leading-relaxed text-sky-100/85 sm:text-lg">
          <p>{personalDetails.welcome.line1}</p>
          <p>{personalDetails.welcome.line2}</p>
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button
            type="button"
            onClick={onEnter}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-500 px-8 py-3.5 text-base font-semibold text-white shadow-[0_0_36px_rgba(56,189,248,0.45)] transition-all duration-200 hover:scale-[1.03] hover:shadow-[0_0_48px_rgba(56,189,248,0.65)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap"
          >
            {personalDetails.welcome.buttonText}
          </button>

          <button
            type="button"
            onClick={onReplayEyes}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-sky-300/25 bg-slate-900/60 px-6 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:border-sky-300/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 whitespace-nowrap"
          >
            Phir Se Dekho 👀
          </button>
        </div>
      </motion.div>
    </section>
  );
};
