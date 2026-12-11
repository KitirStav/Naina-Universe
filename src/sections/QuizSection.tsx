import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { quizFinalMessage, quizQuestions } from '../data/quiz';

export const QuizSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQuestion = quizQuestions[currentIndex];

  const handleSingleSelect = (option: string) => {
    if (submitted) return;
    setSelectedOptions([option]);
    const correct = currentQuestion.correctAnswers.includes(option);
    setIsCorrect(correct);
    setSubmitted(true);
    if (correct) {
      setScore((prev) => prev + 1);
    }
  };

  const toggleMultiOption = (option: string) => {
    if (submitted) return;
    setSelectedOptions((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const handleMultiSubmit = () => {
    if (submitted || selectedOptions.length === 0) return;
    const expected = [...currentQuestion.correctAnswers].sort();
    const chosen = [...selectedOptions].sort();
    const correct =
      expected.length === chosen.length &&
      expected.every((val, idx) => val === chosen[idx]);
    setIsCorrect(correct);
    setSubmitted(true);
    if (correct) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < quizQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptions([]);
      setSubmitted(false);
      setIsCorrect(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOptions([]);
    setSubmitted(false);
    setIsCorrect(false);
    setScore(0);
    setFinished(false);
  };

  const getFinalHeadline = () => {
    if (score >= 4) return quizFinalMessage.highScoreTitle;
    if (score >= 2) return quizFinalMessage.mediumScoreTitle;
    return quizFinalMessage.lowScoreTitle;
  };

  return (
    <section
      id="quiz"
      className="relative z-10 mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-8 text-center">
        <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
          Chhota Sa Pyaara Test · Score Tracker
        </p>
        <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
          How Well Do You Know Us? 🎮
        </h2>
      </div>

      <div className="rounded-[2rem] border border-sky-200/20 bg-slate-900/65 p-6 shadow-[0_24px_70px_rgba(2,8,23,0.7)] backdrop-blur-xl sm:p-10">
        {!finished ? (
          <div>
            {/* Header Progress */}
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-sky-200/10 pb-4">
              <span className="font-mono-tabular text-xs font-medium text-sky-300 sm:text-sm">
                Question {currentIndex + 1} / {quizQuestions.length}
              </span>
              <span className="font-mono-tabular text-xs font-medium text-sky-100/80 sm:text-sm">
                Score: {score}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.25 }}
              >
                <h3 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                  {currentQuestion.question}
                </h3>

                {currentQuestion.helperNote && (
                  <p className="mt-2 text-xs text-sky-300/90 sm:text-sm">
                    {currentQuestion.helperNote}
                  </p>
                )}

                <div
                  className={`mt-6 grid gap-3 ${
                    currentQuestion.type === 'multi'
                      ? 'grid-cols-2 sm:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {currentQuestion.options.map((option) => {
                    const isSelected = selectedOptions.includes(option);
                    const isOptionCorrect = currentQuestion.correctAnswers.includes(option);

                    let btnClass =
                      'border-sky-200/15 bg-[#08132d]/85 text-sky-100 hover:border-sky-300/50 hover:bg-[#0d1f49]';

                    if (submitted) {
                      if (isOptionCorrect) {
                        btnClass = 'border-emerald-400/60 bg-emerald-500/20 text-emerald-100';
                      } else if (isSelected && !isOptionCorrect) {
                        btnClass = 'border-rose-400/60 bg-rose-500/20 text-rose-100';
                      } else {
                        btnClass = 'border-sky-200/10 bg-[#08132d]/50 text-sky-100/50';
                      }
                    } else if (isSelected) {
                      btnClass =
                        'border-sky-400 bg-sky-500/25 text-white shadow-[0_0_20px_rgba(56,189,248,0.25)]';
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={submitted}
                        onClick={() =>
                          currentQuestion.type === 'single'
                            ? handleSingleSelect(option)
                            : toggleMultiOption(option)
                        }
                        className={`flex min-h-[48px] items-center justify-between gap-2 rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all ${btnClass}`}
                      >
                        <span>{option}</span>
                        {submitted && isOptionCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                        )}
                        {submitted && isSelected && !isOptionCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-rose-300" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {currentQuestion.type === 'multi' && !submitted && (
                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      disabled={selectedOptions.length === 0}
                      onClick={handleMultiSubmit}
                      className="rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-2.5 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      Check Answers ✨
                    </button>
                  </div>
                )}

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-6 rounded-2xl border p-4 ${
                      isCorrect
                        ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-100'
                        : 'border-sky-300/30 bg-sky-500/10 text-sky-100'
                    }`}
                  >
                    <p className="text-sm leading-relaxed font-medium sm:text-base">
                      {isCorrect
                        ? currentQuestion.correctReaction
                        : currentQuestion.wrongReaction}
                    </p>
                    <div className="mt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="rounded-full bg-sky-500 px-6 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-400"
                      >
                        {currentIndex + 1 < quizQuestions.length
                          ? 'Agla Sawaal →'
                          : 'Result Dekho 💙'}
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="py-6 text-center"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sky-500/20 text-sky-300">
              <Sparkles className="h-7 w-7" />
            </div>
            <p className="font-mono-tabular text-sm font-medium text-sky-300">
              Final Score: {score} / {quizQuestions.length}
            </p>
            <h3 className="font-display text-balance mt-3 text-3xl font-semibold text-white sm:text-4xl">
              {getFinalHeadline()}
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-sky-100/80 sm:text-base">
              Score chahe kuch bhi ho, sach toh yeh hai ki tum aur main mil kar hamari kahani ko
              roz aur khoobsurat bana rahe hain. 💙
            </p>

            <button
              type="button"
              onClick={handleRestart}
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-sky-300/35 bg-sky-500/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-500/30"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Phir Se Khelein</span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};
