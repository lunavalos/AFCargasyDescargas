"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, ExternalLink } from "lucide-react";
import { Dictionary, CONTACT_INFO } from "@/lib/dictionary";

interface VideoShowcaseProps {
  dict: Dictionary;
}

export function VideoShowcase({ dict }: VideoShowcaseProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeClip = dict.videos.clips[activeIdx];

  return (
    <section className="relative py-24 sm:py-32 bg-[#01233e] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.94] text-white">
              {dict.videos.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-300">
              {dict.videos.subtitle}
            </p>
          </motion.div>

          <a
            href={CONTACT_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 hover:bg-[#fea01e] text-white hover:text-[#01233e] border border-white/15 hover:border-[#fea01e] font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 self-start lg:self-end"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>{dict.videos.youtubeCta}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Video Player */}
          <motion.div
            key={activeClip.id}
            initial={{ opacity: 0.4, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-8 relative rounded-3xl overflow-hidden border border-white/15 bg-black aspect-video shadow-2xl"
          >
            <video
              key={activeClip.src}
              autoPlay
              muted
              loop
              playsInline
              controls
              poster={activeClip.poster}
              className="w-full h-full object-cover"
            >
              <source src={activeClip.src} type="video/mp4" />
            </video>
          </motion.div>

          {/* Clip Selector */}
          <div className="lg:col-span-4 flex flex-col gap-4 justify-between">
            {dict.videos.clips.map((clip, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`group text-left p-5 rounded-2xl border transition-all duration-300 flex items-center gap-4 cursor-pointer flex-1 ${
                    isActive
                      ? "bg-[#01233e] border-[#fea01e] shadow-[0_10px_30px_rgba(254,160,30,0.15)]"
                      : "bg-white/[0.03] border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <div className="relative w-24 h-16 rounded-xl overflow-hidden shrink-0 border border-white/10">
                    <img
                      src={clip.poster}
                      alt={clip.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div
                      className={`absolute inset-0 flex items-center justify-center transition-colors ${
                        isActive ? "bg-[#fea01e]/30" : "bg-black/40"
                      }`}
                    >
                      <Play
                        className={`w-4 h-4 fill-current ${
                          isActive ? "text-[#fea01e]" : "text-white"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#fea01e]">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-xl font-bold uppercase text-white leading-tight mt-0.5">
                      {clip.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {clip.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
