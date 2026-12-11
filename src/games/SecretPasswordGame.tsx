import React, { useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { personalDetails } from '../data/personalDetails';

export const SecretPasswordGame: React.FC = () => {
  const [input, setInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = personalDetails.secretVault.password.trim().toLowerCase();
    const attempt = input.trim().toLowerCase();

    if (!attempt) {
      setErrorMsg('Pehle password toh likho, Kuchupuchu!');
      return;
    }

    if (attempt === expected) {
      setUnlocked(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Galat password, Babuu! Neeche wala hint dekho ek baar.');
    }
  };

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-sky-200/20 bg-[#07122c]/90 p-6 sm:p-8">
      {!unlocked ? (
        <form onSubmit={handleSubmit} className="space-y-4 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sky-500/15 text-sky-300">
            <Lock className="h-6 w-6" />
          </div>
          <h4 className="font-display text-2xl font-semibold text-white">
            Secret Vault 🔐
          </h4>
          <p className="text-sm text-sky-100/80">
            Hint: {personalDetails.secretVault.hint}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                setErrorMsg('');
              }}
              placeholder="Secret password likho..."
              aria-label="Secret password"
              className="min-h-[44px] flex-1 rounded-xl border border-sky-200/20 bg-slate-950/80 px-4 py-2 text-sm text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-sky-500 px-6 py-2 text-sm font-semibold text-white transition-colors hover:bg-sky-400 whitespace-nowrap"
            >
              Unlock 💙
            </button>
          </div>

          {errorMsg && <p className="text-xs font-medium text-rose-300">{errorMsg}</p>}
        </form>
      ) : (
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
            <Unlock className="h-6 w-6" />
          </div>
          <h4 className="font-display text-2xl font-semibold text-white">
            {personalDetails.secretVault.unlockedTitle}
          </h4>
          <p className="text-sm leading-relaxed text-sky-100/90 sm:text-base">
            {personalDetails.secretVault.unlockedMessage}
          </p>
          <button
            type="button"
            onClick={() => {
              setUnlocked(false);
              setInput('');
            }}
            className="rounded-full border border-sky-200/20 px-4 py-1.5 text-xs font-medium text-sky-200 hover:text-white"
          >
            Phir Se Lock Karo
          </button>
        </div>
      )}
    </div>
  );
};
