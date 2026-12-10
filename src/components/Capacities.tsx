"use client";

import React from "react";
import { motion } from "framer-motion";
import { Dictionary } from "@/lib/dictionary";

interface CapacitiesProps {
  dict: Dictionary;
}

export function Capacities({ dict }: CapacitiesProps) {
  return (
    <section
      id="capacidades"
      className="relative py-24 sm:py-32 bg-[#0b3b66] text-white overflow-hidden"
    >
      {/* Local HD Looping Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/gallery/07.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      >
        <source src="/videos/full (1).mp4" type="video/mp4" />
      </video>

      {/* Lighter steel-blue overlay: distinct from the header navy, video more visible */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b3b66]/88 via-[#0b3b66]/72 to-[#0b3b66]/58" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Title + Real Narrative Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 space-y-6"
          >
            <div>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.94] text-white">
                {dict.capacities.title}
              </h2>
              <div className="mt-5 h-1.5 w-20 bg-[#fea01e]" />
            </div>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {dict.capacities.subtitle}
            </p>

            <p className="text-base text-slate-300 leading-relaxed">
              {dict.about.body}
            </p>
          </motion.div>

          {/* Right Column: Clean Typographic Railcar Specifications Panel (no icon clutter) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 rounded-2xl bg-[#01233e]/80 backdrop-blur-md border border-white/15 p-6 sm:p-8 md:p-10"
          >
            <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-[#fea01e] mb-6">
              {dict.capacities.railcarsTitle}
            </h3>

            <div className="divide-y divide-white/15">
              {dict.capacities.railcars.map((car, idx) => (
                <motion.div
                  key={car.name}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="py-4 sm:py-5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 group"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#fea01e] tracking-wide min-w-[96px]">
                      {car.code}
                    </span>
                    <h4 className="text-lg sm:text-xl font-semibold text-white group-hover:text-[#fea01e] transition-colors">
                      {car.name}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-300 sm:text-right">
                    {car.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Clean Typographic Commodities List (zero icons) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mt-14 pt-10 border-t border-white/15"
        >
          <h3 className="text-xs font-bold uppercase tracking-[0.24em] text-[#fea01e] mb-6">
            {dict.capacities.commoditiesTitle}
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-3.5">
            {dict.capacities.commodities.map((commodity) => (
              <div
                key={commodity}
                className="flex items-center gap-3 py-2 border-b border-white/10 text-sm sm:text-base text-slate-100 font-medium"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#fea01e] shrink-0" />
                <span>{commodity}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
