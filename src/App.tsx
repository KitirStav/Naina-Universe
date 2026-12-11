import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { StarryBackground } from './components/StarryBackground';
import { OpeningEyesSequence } from './components/OpeningEyesSequence';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Navbar } from './components/Navbar';
import { HeroCountdownSection } from './sections/HeroCountdownSection';
import { RoseStorySection } from './sections/RoseStorySection';
import { CompanyStorySection } from './sections/CompanyStorySection';
import { MemoriesGallerySection } from './sections/MemoriesGallerySection';
import { OpenWhenLettersSection } from './sections/OpenWhenLettersSection';
import { FiftyReasonsSection } from './sections/FiftyReasonsSection';
import { SkyOfStarsSection } from './sections/SkyOfStarsSection';
import { QuizSection } from './sections/QuizSection';
import { MiniGamesHub } from './sections/MiniGamesHub';
import { MusicCornerSection } from './sections/MusicCornerSection';
import { SweetInteractionsSection } from './sections/SweetInteractionsSection';
import { BucketListSection } from './sections/BucketListSection';
import { BirthdayCakeSection } from './sections/BirthdayCakeSection';
import { FutureLetterSection } from './sections/FutureLetterSection';
import { FinalSurpriseSection } from './sections/FinalSurpriseSection';
import { personalDetails } from './data/personalDetails';

type AppViewPhase = 'eyes' | 'welcome' | 'universe';

const SAVED_STORAGE_KEYS = [
  'naina_opened_letters_v1',
  'naina_flipped_reasons_v1',
  'naina_bucket_list_v1',
  'naina_this_or_that_v1',
  'naina_catch_heart_best_v1',
  'naina_redeemed_coupons_v1',
];

export default function App() {
  const [phase, setPhase] = useState<AppViewPhase>('eyes');
  const [resetSeed, setResetSeed] = useState(0);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setPhase('eyes');
  };

  const handleResetAllProgress = () => {
    try {
      SAVED_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    } catch {
      // Ignore storage errors
    }
    setResetSeed((prev) => prev + 1);
    setConfirmingReset(false);
    setPhase('eyes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#060d1f] text-slate-100">
      <StarryBackground />

      {phase === 'eyes' && (
        <OpeningEyesSequence onComplete={() => setPhase('welcome')} />
      )}

      {phase === 'welcome' && (
        <WelcomeScreen
          onEnter={() => {
            setPhase('universe');
            window.scrollTo({ top: 0 });
          }}
          onReplayEyes={() => setPhase('eyes')}
        />
      )}

      {phase === 'universe' && (
        <>
          <Navbar onReplayIntro={handleReplayIntro} />
          <main key={resetSeed}>
            <HeroCountdownSection onReplayIntro={handleReplayIntro} />
            <RoseStorySection />
            <CompanyStorySection />
            <MemoriesGallerySection />
            <OpenWhenLettersSection />
            <FiftyReasonsSection />
            <SkyOfStarsSection />
            <QuizSection />
            <MiniGamesHub />
            <MusicCornerSection />
            <SweetInteractionsSection />
            <BucketListSection />
            <BirthdayCakeSection />
            <FutureLetterSection />
            <FinalSurpriseSection />
          </main>

          <footer className="relative z-10 border-t border-sky-200/10 bg-[#040917]/80 px-5 py-8 text-center">
            <p className="font-display text-lg font-medium text-sky-200">
              A Little Universe For {personalDetails.favouriteNickname} 💙
            </p>
            <p className="mt-1 text-xs text-sky-100/60">
              Made with infinite love by {personalDetails.creatorName} ·{' '}
              {personalDetails.birthdayDisplayDate}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {!confirmingReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmingReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-sky-200/15 bg-slate-900/60 px-4 py-1.5 text-xs font-medium text-sky-200/75 transition-colors hover:border-sky-300/45 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset All Trial Progress</span>
                </button>
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-sky-300/25 bg-slate-900/85 px-4 py-1.5">
                  <span className="text-xs text-sky-100">
                    Saara trial data fresh start karein?
                  </span>
                  <button
                    type="button"
                    onClick={handleResetAllProgress}
                    className="rounded-full bg-sky-500 px-3 py-1 text-xs font-semibold text-white hover:bg-sky-400"
                  >
                    Haan, Reset Karo
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="rounded-full px-2.5 py-1 text-xs text-sky-200/80 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          </footer>
        </>
      )}
    </div>
  );
}
