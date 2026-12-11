import React, { useState } from 'react';

interface ThoughtQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  reaction: string;
}

const thoughtQuestions: ThoughtQuestion[] = [
  {
    id: 't1',
    question: 'Is waqt Ritik ke dimag mein kya chal raha hoga?',
    options: [
      'Aaj cricket match mein kaun jeetega',
      'Naina website dekh kar smile kar rahi hogi ya nahi 💙',
      'Dinner mein kya khana hai',
    ],
    answerIndex: 1,
    reaction: '100% sahi! Poora time bas yahi soch raha tha ki tumhe yeh pasand aayega ya nahi!',
  },
  {
    id: 't2',
    question: 'Agar Naina thoda sa rooth jaaye, toh Ritik sabse pehle kya karega?',
    options: [
      'Chup chaap baith jaayega',
      'Cute nicknames bolkar manane ki poori koshish karega',
      'Phone silent par daal dega',
    ],
    answerIndex: 1,
    reaction: 'Bilkul! "Kuchupuchu, Betu, Lal Tamatar" bol bol kar mana hi leta hai na! 😂',
  },
  {
    id: 't3',
    question: 'Ritik ko tumhari kaunsi cheez sabse zyada yaad aati hai?',
    options: [
      'Tumhari aankhein aur tumhari hasi',
      'Sirf tumhare notes',
      'Kuch nahi',
    ],
    answerIndex: 0,
    reaction: 'Always tumhari aankhein aur woh pyaari si hasi! ❤️',
  },
];

export const GuessRitikThinkingGame: React.FC = () => {
  const [selected, setSelected] = useState<Record<string, number>>({});

  return (
    <div className="space-y-4">
      {thoughtQuestions.map((q) => {
        const chosenIdx = selected[q.id];
        const hasAnswered = chosenIdx !== undefined;
        return (
          <div
            key={q.id}
            className="rounded-2xl border border-sky-200/15 bg-[#07122c]/85 p-5"
          >
            <h4 className="font-display text-xl font-semibold text-white">{q.question}</h4>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {q.options.map((opt, idx) => {
                const isThis = chosenIdx === idx;
                const isRight = idx === q.answerIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelected((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${
                      hasAnswered && isRight
                        ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100'
                        : hasAnswered && isThis && !isRight
                        ? 'border-rose-400/50 bg-rose-500/15 text-rose-100'
                        : 'border-sky-200/15 bg-slate-900/70 text-sky-100 hover:border-sky-300/40'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {hasAnswered && (
              <p className="mt-3 text-xs font-medium text-sky-300 sm:text-sm">
                {q.reaction}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};
