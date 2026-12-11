import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CalendarHeart, Eye, Heart } from 'lucide-react';
import { personalDetails } from '../data/personalDetails';

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isBirthdayArrived: boolean;
}

function getISTCountdown(targetISO: string): CountdownState {
  const targetMs = new Date(targetISO).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isBirthdayArrived: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: Math.max(0, days),
    hours: Math.max(0, hours),
    minutes: Math.max(0, minutes),
    seconds: Math.max(0, seconds),
    isBirthdayArrived: false,
  };
}

interface HeroCountdownSectionProps {
  onReplayIntro: () => void;
}

export const HeroCountdownSection: React.FC<HeroCountdownSectionProps> = ({ onReplayIntro }) => {
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() =>
    getISTCountdown(personalDetails.birthdayTargetISO)
  );
  const [nicknameIndex, setNicknameIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getISTCountdown(personalDetails.birthdayTargetISO));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const currentNickname = personalDetails.nicknames[nicknameIndex];

  const handleNextNickname = () => {
    setNicknameIndex((prev) => (prev + 1) % personalDetails.nicknames.length);
  };

  return (
    <section
      id="top"
      className="relative z-10 mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24"
    >
      <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Hero Title, Hinglish Intro & Nickname Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <p className="mb-3 text-xs font-medium tracking-wider text-sky-300/90 sm:text-sm">
            {personalDetails.herRealName} · {personalDetails.dateOfBirth} · Made by{' '}
            {personalDetails.creatorName}
          </p>

          <h1 className="font-display text-balance text-4xl font-semibold leading-[1.12] text-white sm:text-5xl lg:text-6xl">
            A Little Universe For{' '}
            <span className="italic text-sky-300">{personalDetails.favouriteNickname}</span> 💙
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-sky-100/80 sm:text-lg">
            Sach bataun {personalDetails.favouriteNickname}? Is chhoti si website ka har corner
            sirf tumhare liye hai — tumhari muskaan, tumhari aankhein, aur hamari woh saari pyaari
            yaadein jo dil ke sabse kareeb hain.
          </p>

          {/* Interactive Nickname Tribute */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleNextNickname}
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-sky-300/30 bg-slate-900/70 px-5 py-2.5 text-sm font-medium text-sky-100 shadow-sm transition-all duration-200 hover:border-sky-300/60 hover:bg-slate-800/80 active:scale-[0.98] whitespace-nowrap"
            >
              <Heart className="h-4 w-4 text-sky-400" />
              <span>Meri pyaari: {currentNickname}</span>
              <span className="text-xs text-sky-300/75">(Tap karo)</span>
            </button>

            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sky-200/15 bg-transparent px-4 py-2.5 text-sm font-medium text-sky-200/80 transition-colors hover:border-sky-300/40 hover:text-white whitespace-nowrap"
            >
              <Eye className="h-4 w-4" />
              <span>Eyes Intro Phir Dekho</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Naina's Royal Blue Portrait Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative h-full min-h-[340px] overflow-hidden rounded-3xl border border-sky-200/15 bg-slate-900/60 p-3 shadow-[0_24px_70px_rgba(3,10,28,0.7)] backdrop-blur-md">
            <div className="relative h-full min-h-[316px] w-full overflow-hidden rounded-2xl bg-slate-950">
              <img
                src={personalDetails.photos.nainaBlueDress}
                alt="Naina royal blue dress mein"
                referrerPolicy="no-referrer"
                className="h-full max-h-[440px] w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#060d1f] via-[#060d1f]/20 to-transparent"
              />
              <div className="absolute right-4 bottom-4 left-4">
                <p className="font-display text-xl font-semibold text-white">
                  Blue Colour &amp; Tum
                </p>
                <p className="mt-0.5 text-xs text-sky-200/90">
                  Tumhara favourite colour aur meri sabse favourite insaan.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-width Birthday Countdown Row below the Split */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 rounded-3xl border border-sky-300/20 bg-gradient-to-br from-slate-900/80 via-[#0d1d42]/80 to-slate-900/80 p-6 shadow-[0_20px_60px_rgba(3,10,28,0.65)] backdrop-blur-xl sm:p-8"
      >
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
              <CalendarHeart className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                {timeLeft.isBirthdayArrived
                  ? personalDetails.countdown.arrivedTitle
                  : 'Naina Ka Birthday Countdown 🎂'}
              </h2>
              <p className="text-xs text-sky-200/80 sm:text-sm">
                {timeLeft.isBirthdayArrived
                  ? personalDetails.countdown.arrivedSubtitle
                  : `${personalDetails.countdown.waitingTitle} (${personalDetails.birthdayDisplayDate} · IST)`}
              </p>
            </div>
          </div>
        </div>

        {timeLeft.isBirthdayArrived ? (
          <div className="mt-6 rounded-2xl border border-sky-300/30 bg-sky-500/15 p-6 text-center">
            <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
              {personalDetails.countdown.arrivedTitle}
            </p>
            <p className="mt-2 text-sm text-sky-100/90 sm:text-base">
              Aaj 25 December hai — chalo neeche chal ke candles blow karein aur cake kaatein! 💙
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds },
            ].map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center justify-center rounded-2xl border border-sky-200/15 bg-[#08132e]/85 px-4 py-5"
              >
                <span className="font-mono-tabular text-3xl font-medium text-sky-300 sm:text-4xl md:text-5xl">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="mt-1.5 text-xs font-medium tracking-wide text-sky-100/70">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
};
