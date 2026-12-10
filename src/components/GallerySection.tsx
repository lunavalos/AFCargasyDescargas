"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Dictionary, GALLERY_IMAGES } from "@/lib/dictionary";

interface GalleryProps {
  dict: Dictionary;
}

export function GallerySection({ dict }: GalleryProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handlePrev = useCallback(() => {
    setSelectedIdx((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIdx((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
    );
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx, handlePrev, handleNext]);

  return (
    <section
      id="galeria"
      className="relative py-24 sm:py-32 bg-white text-[#01233e]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mb-14"
        >
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.94] text-[#01233e]">
            {dict.gallery.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600">
            {dict.gallery.subtitle}
          </p>
        </motion.div>

        {/* Responsive 12-Image Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.button
              key={img.id}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
              onClick={() => setSelectedIdx(idx)}
              className="group relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#01233e]/10 hover:border-[#fea01e] bg-slate-100 shadow-sm hover:shadow-xl cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#fea01e]"
            >
              <img
                src={img.thumb}
                alt={`AF Cargas y Descargas ${img.id}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[#01233e]/0 group-hover:bg-[#01233e]/45 transition-colors duration-300 flex items-center justify-center">
                <span className="w-11 h-11 rounded-full bg-[#fea01e] text-[#01233e] flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 shadow-lg">
                  <Expand className="w-5 h-5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label={dict.gallery.closeLabel}
              className="absolute top-5 right-5 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-[#fea01e] text-white hover:text-[#01233e] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label={dict.gallery.prevLabel}
              className="absolute left-3 sm:left-6 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-[#fea01e] text-white hover:text-[#01233e] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={GALLERY_IMAGES[selectedIdx].id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center"
            >
              <img
                src={GALLERY_IMAGES[selectedIdx].full}
                alt={`AF Cargas y Descargas ${GALLERY_IMAGES[selectedIdx].id}`}
                className="max-h-[82vh] w-auto rounded-2xl border border-white/15 shadow-2xl object-contain"
              />
              <span className="mt-4 text-xs font-semibold tracking-[0.25em] text-white/70">
                {selectedIdx + 1} / {GALLERY_IMAGES.length}
              </span>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label={dict.gallery.nextLabel}
              className="absolute right-3 sm:right-6 z-20 w-12 h-12 rounded-full bg-white/10 hover:bg-[#fea01e] text-white hover:text-[#01233e] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
