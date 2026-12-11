import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MailOpen, RotateCcw, X } from 'lucide-react';
import { openWhenLetters, OpenWhenLetter } from '../data/letters';

const STORAGE_KEY = 'naina_opened_letters_v1';

export const OpenWhenLettersSection: React.FC = () => {
  const [activeLetter, setActiveLetter] = useState<OpenWhenLetter | null>(null);
  const [openedIds, setOpenedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(openedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [openedIds]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLetter(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpen = (letter: OpenWhenLetter) => {
    setActiveLetter(letter);
    if (!openedIds.includes(letter.id)) {
      setOpenedIds((prev) => [...prev, letter.id]);
    }
  };

  return (
    <section
      id="letters"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
            Open When... Secret Love Letters 💌
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
            Jab Bhi Dil Chahe, Ek Envelope Khol Lena
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <p className="text-sm text-sky-200/75">
            {openedIds.length} of {openWhenLetters.length} letters padhe ja chuke hain
          </p>
          {openedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setOpenedIds([])}
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/15 px-3.5 py-1.5 text-xs font-medium text-sky-200/80 transition-colors hover:border-sky-300/45 hover:text-white whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* 6 Interactive Envelopes */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {openWhenLetters.map((letter) => {
          const isOpened = openedIds.includes(letter.id);
          return (
            <button
              key={letter.id}
              type="button"
              onClick={() => handleOpen(letter)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-sky-200/15 bg-gradient-to-br from-slate-900/80 via-[#0e1f47]/80 to-slate-900/90 p-6 text-left shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-sky-300/45 hover:shadow-[0_18px_40px_rgba(56,189,248,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              {/* Decorative envelope top flap illusion */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-500/60 via-sky-400/70 to-indigo-400/60 opacity-75 transition-opacity group-hover:opacity-100"
              />

              <div className="flex items-start justify-between gap-3">
                <span className="font-mono-tabular text-xs font-medium text-sky-300/80">
                  Letter {letter.number} · {isOpened ? 'Opened' : 'Sealed'}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300 transition-transform duration-300 group-hover:scale-110">
                  {isOpened ? <MailOpen className="h-5 w-5" /> : <Mail className="h-5 w-5" />}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="font-display text-2xl font-semibold text-white">
                  {letter.label}
                </h3>
                <p className="mt-1.5 text-sm text-sky-100/70">{letter.shortPrompt}</p>
              </div>

              <div className="mt-6 text-xs font-semibold text-sky-300 transition-transform duration-200 group-hover:translate-x-1">
                {isOpened ? 'Phir Se Padho →' : 'Envelope Kholo →'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Opened Letter Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={activeLetter.label}
          >
            <motion.article
              initial={{ opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-[#f8fbff] p-6 text-slate-900 shadow-[0_30px_90px_rgba(2,8,23,0.8)] sm:p-10"
            >
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close letter"
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-slate-200/80 text-slate-700 transition-colors hover:bg-slate-300"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="text-xs font-semibold tracking-wider text-blue-700">
                Letter {activeLetter.number} · {activeLetter.label}
              </p>

              <h3 className="font-display mt-3 text-3xl font-semibold text-slate-900">
                {activeLetter.salutation}
              </h3>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700">
                {activeLetter.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-slate-200 pt-5">
                <p className="font-display text-2xl font-semibold italic text-blue-900">
                  {activeLetter.closing}
                </p>
                <p className="mt-2 text-xs font-medium text-slate-500">{activeLetter.ps}</p>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveLetter(null)}
                  className="rounded-full bg-blue-700 px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-800"
                >
                  Band Karo &amp; Sambhal Rakho 💙
                </button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
