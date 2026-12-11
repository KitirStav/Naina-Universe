import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { companyStory } from '../data/storyContent';

export const CompanyStorySection: React.FC = () => {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[2rem] border border-sky-200/15 bg-slate-900/55 p-6 backdrop-blur-xl sm:p-10 lg:p-12"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
              {companyStory.subtitle}
            </p>
            <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl">
              {companyStory.title}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-sky-100/85 sm:text-lg">
              {companyStory.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <p className="font-display pt-2 text-4xl font-semibold italic text-sky-300 sm:text-5xl">
                {companyStory.highlight}
              </p>
            </div>
          </div>

          {/* Minimal Personal Timeline */}
          <div className="space-y-4 lg:col-span-6">
            {companyStory.timeline.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-sky-200/10 bg-[#07122c]/80 p-5 transition-colors hover:border-sky-300/25"
              >
                <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wide text-sky-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{item.step}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.label}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-sky-100/80 sm:text-base">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
