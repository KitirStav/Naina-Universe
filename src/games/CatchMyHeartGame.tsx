import React, { useEffect, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';

interface TargetHeart {
  id: number;
  x: number;
  y: number;
  symbol: string;
}

const BEST_SCORE_KEY = 'naina_catch_heart_best_v1';

export const CatchMyHeartGame: React.FC = () => {
  const [playing, setPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(BEST_SCORE_KEY);
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [hearts, setHearts] = useState<TargetHeart[]>([]);

  useEffect(() => {
    if (!playing) return;

    const countdown = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPlaying(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const spawner = window.setInterval(() => {
      const id = Date.now() + Math.random();
      const newHeart: TargetHeart = {
        id,
        x: 12 + Math.random() * 76,
        y: 15 + Math.random() * 70,
        symbol: Math.random() > 0.25 ? '💙' : '❤️',
      };
      setHearts((prev) => [...prev.slice(-4), newHeart]);
    }, 650);

    return () => {
      window.clearInterval(countdown);
      window.clearInterval(spawner);
    };
  }, [playing]);

  useEffect(() => {
    if (!playing && score > bestScore) {
      setBestScore(score);
      try {
        localStorage.setItem(BEST_SCORE_KEY, String(score));
      } catch {
        // Ignore storage errors
      }
    }
  }, [playing, score, bestScore]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(20);
    setHearts([
      { id: 1, x: 35, y: 40, symbol: '💙' },
      { id: 2, x: 65, y: 60, symbol: '❤️' },
    ]);
    setPlaying(true);
  };

  const catchHeart = (id: number, symbol: string) => {
    if (!playing) return;
    setHearts((prev) => prev.filter((h) => h.id !== id));
    setScore((prev) => prev + (symbol === '❤️' ? 2 : 1));
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4 text-sm">
          <span className="font-mono-tabular text-sky-200">
            Score: <strong className="text-white">{score}</strong>
          </span>
          <span className="font-mono-tabular text-sky-300">
            Time: <strong>{timeLeft}s</strong>
          </span>
          <span className="font-mono-tabular text-sky-200/75">
            Best: <strong>{bestScore}</strong>
          </span>
        </div>

        <div className="flex items-center gap-2">
          {bestScore > 0 && !playing && (
            <button
              type="button"
              onClick={() => {
                setBestScore(0);
                setScore(0);
                setTimeLeft(20);
                try {
                  localStorage.removeItem(BEST_SCORE_KEY);
                } catch {
                  // Ignore storage errors
                }
              }}
              className="inline-flex items-center gap-1 rounded-full border border-sky-200/20 px-3.5 py-2 text-xs font-medium text-sky-200 hover:border-sky-300/50 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Best</span>
            </button>
          )}
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-400"
          >
            {playing ? <RotateCcw className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{playing ? 'Restart' : 'Start Game'}</span>
          </button>
        </div>
      </div>

      <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-sky-200/15 bg-gradient-to-b from-[#060f24] to-[#0b1b40]">
        {!playing && timeLeft === 20 && (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <p className="font-display text-2xl font-semibold text-white">
              Catch My Heart 💙
            </p>
            <p className="mt-1.5 text-xs text-sky-100/75 sm:text-sm">
              20 seconds mein jitne ho sake utne hearts par tap karo! (❤️ = +2 points, 💙 = +1)
            </p>
          </div>
        )}

        {!playing && timeLeft === 0 && (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center">
            <p className="font-display text-3xl font-semibold text-white">
              Time&apos;s Up! Score: {score} 💙
            </p>
            <p className="mt-2 text-sm text-sky-200/85">
              Waise mera dil toh tumne pehle hi catch kar rakha hai, Naina! 🥹
            </p>
          </div>
        )}

        {playing &&
          hearts.map((heart) => (
            <button
              key={heart.id}
              type="button"
              onClick={() => catchHeart(heart.id, heart.symbol)}
              style={{ left: `${heart.x}%`, top: `${heart.y}%` }}
              aria-label="Catch heart"
              className="absolute -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-sky-400/15 text-2xl transition-transform hover:scale-125 active:scale-90"
            >
              {heart.symbol}
            </button>
          ))}
      </div>
    </div>
  );
};
