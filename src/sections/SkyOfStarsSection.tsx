import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Star } from 'lucide-react';
import { fourSpecialMessages, SpecialStarMessage } from '../data/storyContent';

interface StarCoord {
  id: string;
  x: number; // percentage
  y: number; // percentage
}

const starCoords: StarCoord[] = [
  { id: 'adore', x: 20, y: 30 },
  { id: 'forget', x: 43, y: 62 },
  { id: 'wish', x: 66, y: 26 },
  { id: 'promise', x: 82, y: 58 },
];

export const SkyOfStarsSection: React.FC = () => {
  const [selectedMessage, setSelectedMessage] = useState<SpecialStarMessage>(
    fourSpecialMessages[0]
  );

  return (
    <section
      id="stars"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10">
        <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
          Four Special Love Messages · Interactive Starlight
        </p>
        <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
          Open A Sky Full Of Stars ✨
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100/75 sm:text-base">
          Is neele aasmaan mein chaar chamakte sitaare hain. Kisi bhi star par click karo aur
          dekho Ritik ne tumhare liye kya likha hai.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Interactive Midnight Sky Constellation Canvas */}
        <div className="relative min-h-[300px] overflow-hidden rounded-3xl border border-sky-200/20 bg-gradient-to-b from-[#040a1a] via-[#09173a] to-[#0f2454] p-6 shadow-[0_24px_70px_rgba(2,8,23,0.75)] lg:col-span-6">
          {/* Constellation SVG connecting lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          >
            <polyline
              points="20,30 43,62 66,26 82,58"
              fill="none"
              stroke="url(#constellationGrad)"
              strokeWidth="0.45"
              strokeDasharray="1.5 1.5"
            />
            <defs>
              <linearGradient id="constellationGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7dd3fc" />
                <stop offset="50%" stopColor="#a5b4fc" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </svg>

          {/* Background ambient tiny stars */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {[12, 28, 52, 74, 88, 16, 60, 91].map((left, i) => (
              <span
                key={i}
                className="animate-twinkle absolute h-1 w-1 rounded-full bg-sky-200/60"
                style={{
                  left: `${left}%`,
                  top: `${((i * 23 + 15) % 80) + 10}%`,
                  animationDelay: `${i * 0.5}s`,
                }}
              />
            ))}
          </div>

          {/* 4 Clickable Constellation Stars */}
          {fourSpecialMessages.map((msg, idx) => {
            const coord = starCoords[idx];
            const isSelected = selectedMessage.id === msg.id;
            return (
              <button
                key={msg.id}
                type="button"
                onClick={() => setSelectedMessage(msg)}
                style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
                aria-label={`Reveal star ${msg.key}: ${msg.category}`}
              >
                <span
                  className={`relative flex h-12 w-12 items-center justify-center rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'scale-110 bg-sky-400/30 shadow-[0_0_32px_rgba(125,211,252,0.75)]'
                      : 'bg-sky-400/10 hover:scale-110 hover:bg-sky-400/20'
                  }`}
                >
                  <Star
                    className={`h-6 w-6 transition-colors ${
                      isSelected
                        ? 'fill-sky-300 text-white'
                        : 'fill-sky-200/70 text-sky-200'
                    }`}
                  />
                </span>
                <span className="mt-1.5 block rounded-full bg-[#060d1f]/80 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200 whitespace-nowrap">
                  Star {msg.key}
                </span>
              </button>
            );
          })}

          <div className="pointer-events-none absolute right-5 bottom-4 left-5 flex items-center justify-between text-xs text-sky-200/65">
            <span>Tap any glowing star</span>
            <span>Naina&apos;s Constellation</span>
          </div>
        </div>

        {/* Right Side: Revealed Special Love Message + Direct Selector */}
        <div className="flex flex-col justify-between gap-5 lg:col-span-6">
          {/* Quick Selector Buttons for A, B, C, D */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {fourSpecialMessages.map((msg) => {
              const active = selectedMessage.id === msg.id;
              return (
                <button
                  key={msg.id}
                  type="button"
                  onClick={() => setSelectedMessage(msg)}
                  className={`min-h-[44px] rounded-xl px-3 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-sky-500 text-white shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                      : 'border border-sky-200/15 bg-slate-900/65 text-sky-100/80 hover:border-sky-300/40 hover:text-white'
                  }`}
                >
                  {msg.key}. {msg.id === 'adore' ? 'Adore' : msg.id === 'forget' ? 'Memory' : msg.id === 'wish' ? 'Wish' : 'Promise'}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedMessage.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-1 flex-col justify-between rounded-3xl border border-sky-200/20 bg-slate-900/65 p-6 backdrop-blur-xl sm:p-8"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-sky-300">
                  <Sparkles className="h-4 w-4" />
                  <span>
                    {selectedMessage.key}. {selectedMessage.category}
                  </span>
                </div>
                <h3 className="font-display text-balance mt-3 text-2xl font-semibold text-white sm:text-3xl">
                  {selectedMessage.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-sky-100/85 sm:text-lg">
                  {selectedMessage.message}
                </p>
              </div>

              <p className="font-display mt-6 text-xl font-semibold italic text-sky-300">
                {selectedMessage.signature}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
