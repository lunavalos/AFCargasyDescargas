"use client";

import React from "react";
import { motion } from "framer-motion";
import { Dictionary, CLIENT_LOGOS } from "@/lib/dictionary";

interface ClientsProps {
  dict: Dictionary;
}

export function ClientsMarquee({ dict }: ClientsProps) {
  return (
    <section className="relative py-20 sm:py-28 bg-[#01233e] overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-4 md:px-8">
        {/* Centered Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-tight leading-[0.95] text-white">
            {dict.clients.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 max-w-2xl mx-auto">
            {dict.clients.subtitle}
          </p>
        </motion.div>

        {/* Static Logo Grid */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {CLIENT_LOGOS.map((logo, idx) => (
            <motion.div
              key={logo.src}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (idx % 4) * 0.06 }}
              className="aspect-[16/9] rounded-xl bg-white flex items-center justify-center p-4 sm:p-5 border border-white/10 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
