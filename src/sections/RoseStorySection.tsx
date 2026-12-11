import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { personalDetails } from '../data/personalDetails';
import { roseStory } from '../data/storyContent';

export const RoseStorySection: React.FC = () => {
  const petals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, idx) => ({
        id: idx,
        left: `${6 + ((idx * 17) % 88)}%`,
        delay: `${(idx % 6) * 1.1}s`,
        duration: `${7 + (idx % 4) * 1.8}s`,
        size: 10 + (idx % 3) * 4,
      })),
    []
  );

  return (
    <section
      id="story"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-sky-200/15 bg-gradient-to-br from-[#0b1736]/95 via-[#0f204a]/90 to-[#09132c]/95 p-6 shadow-[0_24px_80px_rgba(2,8,23,0.75)] sm:p-10 lg:p-14">
        {/* Subtle Falling Rose Petals */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {petals.map((petal) => (
            <span
              key={petal.id}
              className="animate-petal-fall absolute -top-6 rounded-tl-full rounded-br-full bg-rose-400/35 blur-[0.3px]"
              style={
                {
                  left: petal.left,
                  width: `${petal.size}px`,
                  height: `${petal.size * 1.3}px`,
                  animationDelay: petal.delay,
                  '--petal-duration': petal.duration,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Rose Photo Reveal (Ritik's Actual Photograph) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-3xl border border-sky-200/20 bg-slate-950/80 p-3 shadow-[0_20px_60px_rgba(225,29,72,0.16)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                <img
                  src={personalDetails.photos.firstRose}
                  alt="Woh pehla rose jo Naina ne Ritik ko diya tha"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-1000 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#060d1f]/85 via-transparent to-transparent"
                />
                <p className="absolute right-4 bottom-4 left-4 text-xs leading-relaxed text-sky-100/90">
                  {roseStory.caption}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Emotional Hinglish Storytelling */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
              {roseStory.subtitle}
            </p>
            <h2 className="font-display text-balance mt-2 text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              {roseStory.title}
            </h2>

            <div className="mt-6 space-y-3.5 text-base leading-relaxed text-sky-100/85 sm:text-lg">
              {roseStory.paragraphs.map((line, index) => (
                <p
                  key={index}
                  className={
                    index === roseStory.paragraphs.length - 1
                      ? 'pt-2 font-medium text-sky-200'
                      : ''
                  }
                >
                  {line}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
