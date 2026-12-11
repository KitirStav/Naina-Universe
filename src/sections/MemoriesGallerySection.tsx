import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import { memoriesGallery, MemoryPhoto } from '../data/memories';

export const MemoriesGallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedPhoto: MemoryPhoto | null =
    selectedIndex !== null ? memoriesGallery[selectedIndex] : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % memoriesGallery.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + memoriesGallery.length) % memoriesGallery.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="memories"
      className="relative z-10 mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium tracking-wider text-sky-300 sm:text-sm">
            Hamara Digital Scrapbook · Polaroids
          </p>
          <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
            Memories Gallery 📸
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-sky-100/75">
          Kuch real photos jo dil ke sabse kareeb hain, aur kuch khaali Polaroid frames jo hamare
          aane wale moments ka intezaar kar rahe hain. Click karke bada view dekho!
        </p>
      </div>

      {/* Polaroid Grid */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {memoriesGallery.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
            className={`group text-left transition-transform duration-300 hover:z-10 hover:scale-[1.02] hover:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 ${item.rotationClass}`}
          >
            {/* Physical Polaroid Card Surface */}
            <div className="rounded-2xl bg-[#f4f8ff] p-3.5 pb-6 text-slate-900 shadow-[0_20px_50px_rgba(2,8,23,0.65)]">
              <div className="relative aspect-[4/4] w-full overflow-hidden rounded-xl bg-slate-200">
                {item.src && !item.isPlaceholder ? (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-100 via-blue-50 to-indigo-100 p-6 text-center text-slate-600">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/80 text-blue-600 shadow-sm">
                      <ImagePlus className="h-6 w-6" />
                    </div>
                    <p className="font-display text-lg font-semibold text-slate-800">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Nayi photo yahan add hogi
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 px-1">
                <p className="text-[11px] font-medium text-blue-700/80">{item.dateLabel}</p>
                <h3 className="font-display mt-1 text-xl font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {item.caption}
                </p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030712]/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-sky-200/20 bg-[#0b1736] p-4 shadow-2xl sm:p-6"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close photo viewer"
                className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-white transition-colors hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-950">
                {selectedPhoto.src && !selectedPhoto.isPlaceholder ? (
                  <img
                    src={selectedPhoto.src}
                    alt={selectedPhoto.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-[#0e204b] to-indigo-950 p-8 text-center">
                    <Camera className="mb-3 h-10 w-10 text-sky-300" />
                    <p className="font-display text-2xl font-semibold text-white">
                      {selectedPhoto.title}
                    </p>
                    <p className="mt-2 max-w-md text-sm text-sky-100/80">
                      {selectedPhoto.caption}
                    </p>
                    <p className="mt-4 text-xs text-sky-300/80">
                      Tip for Ritik: Photo add karne ke liye src/data/memories.ts update karo.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-sky-300">{selectedPhoto.dateLabel}</p>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    {selectedPhoto.title}
                  </h3>
                  <p className="mt-1 text-sm text-sky-100/80">{selectedPhoto.caption}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + memoriesGallery.length) % memoriesGallery.length
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-200/20 bg-slate-900/80 text-sky-100 hover:border-sky-300/50"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % memoriesGallery.length)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-200/20 bg-slate-900/80 text-sky-100 hover:border-sky-300/50"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
