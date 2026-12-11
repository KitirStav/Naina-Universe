import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';

interface HeartCard {
  uid: number;
  symbol: string;
  label: string;
}

const pairsData = [
  { symbol: '💙', label: 'Blue Heart' },
  { symbol: '🌹', label: 'First Rose' },
  { symbol: '✨', label: 'Starlight' },
  { symbol: '🫂', label: 'Warm Hug' },
  { symbol: '🌙', label: 'Midnight' },
  { symbol: '🎂', label: '25 Dec' },
];

function createShuffledDeck(): HeartCard[] {
  const doubled = [...pairsData, ...pairsData].map((item, idx) => ({
    uid: idx,
    symbol: item.symbol,
    label: item.label,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export const MatchingHeartsGame: React.FC = () => {
  const [cards, setCards] = useState<HeartCard[]>(() => createShuffledDeck());
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedSymbols, setMatchedSymbols] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const isWon = matchedSymbols.length === pairsData.length;

  useEffect(() => {
    if (flippedIndices.length !== 2) return;
    setLocked(true);
    const [firstIdx, secondIdx] = flippedIndices;
    const firstCard = cards[firstIdx];
    const secondCard = cards[secondIdx];

    if (firstCard.symbol === secondCard.symbol) {
      setMatchedSymbols((prev) => [...prev, firstCard.symbol]);
      setFlippedIndices([]);
      setLocked(false);
    } else {
      const timer = window.setTimeout(() => {
        setFlippedIndices([]);
        setLocked(false);
      }, 750);
      return () => window.clearTimeout(timer);
    }
  }, [flippedIndices, cards]);

  const handleCardClick = (index: number) => {
    if (locked) return;
    if (flippedIndices.includes(index)) return;
    if (matchedSymbols.includes(cards[index].symbol)) return;

    const next = [...flippedIndices, index];
    setFlippedIndices(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
    }
  };

  const resetGame = () => {
    setCards(createShuffledDeck());
    setFlippedIndices([]);
    setMatchedSymbols([]);
    setMoves(0);
    setLocked(false);
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-sky-100/80">
          Same cards match karo! Moves:{' '}
          <span className="font-mono-tabular font-semibold text-sky-300">{moves}</span>
        </p>
        <button
          type="button"
          onClick={resetGame}
          className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/20 px-4 py-1.5 text-xs font-semibold text-sky-200 hover:border-sky-300/50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>New Game</span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
        {cards.map((card, idx) => {
          const revealed =
            flippedIndices.includes(idx) || matchedSymbols.includes(card.symbol);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(idx)}
              className={`flex h-24 flex-col items-center justify-center rounded-2xl border text-center transition-all duration-200 sm:h-28 ${
                revealed
                  ? 'border-sky-300/60 bg-[#f4f8ff] text-slate-900 shadow-md'
                  : 'border-sky-200/20 bg-[#0b1a3d] text-sky-300 hover:border-sky-300/45 hover:bg-[#102454]'
              }`}
            >
              {revealed ? (
                <>
                  <span className="text-2xl sm:text-3xl">{card.symbol}</span>
                  <span className="mt-1 text-[11px] font-semibold text-slate-600">
                    {card.label}
                  </span>
                </>
              ) : (
                <span className="text-lg opacity-80">💙</span>
              )}
            </button>
          );
        })}
      </div>

      {isWon && (
        <div className="mt-5 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 p-4 text-center text-sm font-medium text-emerald-100">
          Waah Naina! Tumne {moves} moves mein saare pairs match kar liye! 🥹💙
        </div>
      )}
    </div>
  );
};
