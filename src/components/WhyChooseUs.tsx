"use client";

import React from "react";
import { motion } from "framer-motion";
import { Dictionary } from "@/lib/dictionary";

interface WhyChooseUsProps {
  dict: Dictionary;
}

export function WhyChooseUs({ dict }: WhyChooseUsProps) {
  return (
    <section
      id="por-que"
      className="relative py-24 sm:py-32 bg-[#0b3b66] text-white overflow-hidden"
    >
      {/* Local HD Looping Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/gallery/10.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-50"
      >
        <source src="/videos/full (2).mp4" type="video/mp4" />
      </video>

      {/* Steel-blue overlay (same treatment as the previous blue section) */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0b3b66]/88 via-[#0b3b66]/72 to-[#0b3b66]/58" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="max-w-4xl"
        >
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.94] text-white">
            {dict.whyUs.title}
          </h2>
          <div className="mt-5 h-1.5 w-20 bg-[#fea01e]" />
          <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
            {dict.whyUs.subtitle}
          </p>
        </motion.div>

        {/* Reasons grid — text only, no icons */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {dict.whyUs.items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className="border-t border-white/25 pt-6"
            >
              <span className="font-display text-2xl font-bold text-[#fea01e] tracking-wide">
                0{idx + 1}
              </span>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase leading-[1.05] text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5 }}
          className="mt-14"
        >
          <a
            href="#contacto"
            className="inline-flex items-center justify-center px-8 py-4 rounded-[4px] bg-[#fea01e] hover:bg-white text-[#01233e] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
          >
            {dict.whyUs.cta}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
