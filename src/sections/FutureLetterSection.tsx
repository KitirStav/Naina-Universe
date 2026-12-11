import React from 'react';
import { motion } from 'motion/react';
import { Feather } from 'lucide-react';
import { futureRitikLetter } from '../data/storyContent';

export const FutureLetterSection: React.FC = () => {
  return (
    <section
      id="future-letter"
      className="relative z-10 mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <motion.article
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[2rem] bg-[#f8fbff] p-7 text-slate-900 shadow-[0_24px_80px_rgba(2,8,23,0.75)] sm:p-12"
      >
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-700">
          <Feather className="h-4 w-4" />
          <span>{futureRitikLetter.subtitle}</span>
        </div>

        <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-slate-900 sm:text-4xl lg:text-5xl">
          {futureRitikLetter.title}
        </h2>

        <p className="font-display mt-6 text-2xl font-semibold italic text-blue-900">
          {futureRitikLetter.salutation}
        </p>

        <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700 sm:text-lg">
          {futureRitikLetter.paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div className="mt-8 border-t border-slate-200 pt-5">
          <p className="text-sm text-slate-600">{futureRitikLetter.closing}</p>
          <p className="font-display mt-1 text-2xl font-semibold italic text-blue-800">
            {futureRitikLetter.signature}
          </p>
        </div>
      </motion.article>
    </section>
  );
};
