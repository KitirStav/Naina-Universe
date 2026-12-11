import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw } from 'lucide-react';

const escapeMessages = [
  'Areyyy pakad ke dikhao! 😂',
  'Nahi Babu, galat button par jaa rahi ho!',
  'Itni jaldi haar maan logi, Kuchupuchu?',
  'YES wala button kitna cute hai dekho na! 💙',
  'NO button chutti par gaya hai aaj! 😜',
  'Meri Lal Tamatar, seedha YES dabao!',
];

export const DoYouLoveMeGame: React.FC = () => {
  const arenaRef = useRef<HTMLDivElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);
  const [noOffset, setNoOffset] = useState<{ x: number; y: number } | null>(null);
  const [escapeCount, setEscapeCount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const moveNoButtonSafely = () => {
    const arena = arenaRef.current;
    const btn = noBtnRef.current;
    if (!arena || !btn) return;

    const arenaRect = arena.getBoundingClientRect();
    const btnWidth = btn.offsetWidth || 110;
    const btnHeight = btn.offsetHeight || 46;

    const padding = 14;
    const maxX = Math.max(padding, arenaRect.width - btnWidth - padding);
    const maxY = Math.max(padding, arenaRect.height - btnHeight - padding);

    const nextX = Math.floor(padding + Math.random() * (maxX - padding));
    const nextY = Math.floor(padding + Math.random() * (maxY - padding));

    setNoOffset({ x: nextX, y: nextY });
    setEscapeCount((prev) => prev + 1);
  };

  const currentHint =
    escapeCount > 0 ? escapeMessages[(escapeCount - 1) % escapeMessages.length] : null;

  return (
    <div className="rounded-3xl border border-sky-200/20 bg-gradient-to-br from-[#0b1838]/90 via-[#102454]/85 to-[#09142e]/90 p-6 shadow-xl sm:p-10">
      {!accepted ? (
        <div className="text-center">
          <p className="text-xs font-medium tracking-wider text-sky-300">
            Playful Mini-Game · Ek Chhota Sa Sawaal
          </p>
          <h3 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl">
            Naina, Do You Love Me? ❤️
          </h3>
          <p className="mt-2 min-h-[24px] text-sm text-sky-200/85">
            {currentHint ?? 'Sach sach batana, aur NO try karke bhi dekh sakti ho! 😂'}
          </p>

          {/* Bounded Safe Arena */}
          <div
            ref={arenaRef}
            className="relative mx-auto mt-6 flex min-h-[210px] w-full max-w-lg flex-wrap items-center justify-center gap-5 overflow-hidden rounded-2xl border border-sky-200/15 bg-[#060f24]/75 p-6"
          >
            <button
              type="button"
              onClick={() => setAccepted(true)}
              className="z-10 inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-sky-500 to-indigo-500 px-8 py-3 text-base font-semibold text-white shadow-[0_0_28px_rgba(56,189,248,0.45)] transition-transform duration-200 hover:scale-105 active:scale-95 whitespace-nowrap"
            >
              YES ❤️
            </button>

            <button
              ref={noBtnRef}
              type="button"
              onMouseEnter={moveNoButtonSafely}
              onTouchStart={(e) => {
                e.preventDefault();
                moveNoButtonSafely();
              }}
              onClick={moveNoButtonSafely}
              style={
                noOffset
                  ? {
                      position: 'absolute',
                      left: `${noOffset.x}px`,
                      top: `${noOffset.y}px`,
                      transition: 'left 180ms ease-out, top 180ms ease-out',
                    }
                  : undefined
              }
              className="z-10 inline-flex min-h-[46px] items-center justify-center rounded-full border border-sky-200/25 bg-slate-800/90 px-7 py-2.5 text-base font-semibold text-sky-100 shadow-md whitespace-nowrap"
            >
              NO 😂
            </button>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden py-8 text-center"
        >
          {/* Celebration Confetti & Floating Hearts */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 18 }, (_, i) => (
              <span
                key={i}
                className="animate-float-heart absolute bottom-0 text-lg"
                style={
                  {
                    left: `${5 + ((i * 11) % 90)}%`,
                    animationDelay: `${(i % 5) * 0.25}s`,
                    '--float-duration': `${2.4 + (i % 3) * 0.6}s`,
                  } as React.CSSProperties
                }
              >
                {i % 3 === 0 ? '💙' : i % 3 === 1 ? '❤️' : '✨'}
              </span>
            ))}
          </div>

          <h3 className="font-display relative z-10 text-4xl font-semibold text-white sm:text-5xl">
            MUJHE PATA THA! 😂❤️
          </h3>
          <p className="relative z-10 mx-auto mt-3 max-w-md text-base text-sky-100/90">
            {escapeCount > 0
              ? `Dekha? ${escapeCount} baar NO bhaagne ke baad bhi akhir mein YES hi jeeta! Love you Kuchupuchu! 💙`
              : 'Bina soche seedha YES! Best girlfriend award goes to meri Naina! 💙'}
          </p>

          <button
            type="button"
            onClick={() => {
              setAccepted(false);
              setNoOffset(null);
              setEscapeCount(0);
            }}
            className="relative z-10 mt-6 inline-flex items-center gap-2 rounded-full border border-sky-300/30 bg-slate-900/70 px-5 py-2 text-xs font-semibold text-sky-200 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Phir Se Khelo</span>
          </button>
        </motion.div>
      )}
    </div>
  );
};
