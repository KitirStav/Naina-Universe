import React, { useState } from 'react';
import { DoYouLoveMeGame } from '../games/DoYouLoveMeGame';
import { ThisOrThatGame } from '../games/ThisOrThatGame';
import { MatchingHeartsGame } from '../games/MatchingHeartsGame';
import { CatchMyHeartGame } from '../games/CatchMyHeartGame';
import { GuessRitikThinkingGame } from '../games/GuessRitikThinkingGame';
import { SecretPasswordGame } from '../games/SecretPasswordGame';
import { LoveCouponsSection } from '../games/LoveCouponsSection';

type GameTabId =
  | 'this-or-that'
  | 'matching'
  | 'catch'
  | 'guess'
  | 'secret'
  | 'coupons';

const gameTabs: { id: GameTabId; label: string }[] = [
  { id: 'this-or-that', label: 'This or That' },
  { id: 'matching', label: 'Matching Hearts' },
  { id: 'catch', label: 'Catch My Heart' },
  { id: 'guess', label: 'Guess Ritik' },
  { id: 'secret', label: 'Secret Password' },
  { id: 'coupons', label: 'Love Coupons' },
];

export const MiniGamesHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<GameTabId>('this-or-that');

  return (
    <section
      id="games"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10">
        <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
          Fun Zone For Naina · Khelo Aur Muskurao
        </p>
        <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
          Pyaare Mini-Games &amp; Love Coupons 💙
        </h2>
      </div>

      {/* Featured: Do You Love Me? Game */}
      <DoYouLoveMeGame />

      {/* Other 6 Mini-Games & Coupons */}
      <div className="mt-10 rounded-[2rem] border border-sky-200/15 bg-slate-900/60 p-5 backdrop-blur-xl sm:p-8">
        <div
          role="tablist"
          aria-label="Mini games selection"
          className="mb-7 flex flex-wrap gap-2"
        >
          {gameTabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] rounded-xl px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap sm:text-sm ${
                  active
                    ? 'bg-sky-500 text-white shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                    : 'border border-sky-200/15 bg-[#08132d]/80 text-sky-100/80 hover:border-sky-300/40 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div>
          {activeTab === 'this-or-that' && <ThisOrThatGame />}
          {activeTab === 'matching' && <MatchingHeartsGame />}
          {activeTab === 'catch' && <CatchMyHeartGame />}
          {activeTab === 'guess' && <GuessRitikThinkingGame />}
          {activeTab === 'secret' && <SecretPasswordGame />}
          {activeTab === 'coupons' && <LoveCouponsSection />}
        </div>
      </div>
    </section>
  );
};
