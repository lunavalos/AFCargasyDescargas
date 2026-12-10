"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Dictionary, CONTACT_INFO } from "@/lib/dictionary";

interface InfrastructureProps {
  dict: Dictionary;
}

export function InfrastructureVideo({ dict }: InfrastructureProps) {
  return (
    <section className="relative py-28 sm:py-36 overflow-hidden bg-[#01233e]">
      {/* Local HD Looping Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/gallery/10.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      >
        <source src="/videos/full.mp4" type="video/mp4" />
      </video>

      {/* Deep Brand Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#01233e]/95 via-[#01233e]/80 to-[#01233e]/65" />

      <div className="relative z-10 max-w-[1380px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6"
          >
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.94] text-white">
              {dict.infrastructure.title}
            </h2>

            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
              {dict.infrastructure.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contacto"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#fea01e] hover:bg-[#ffb54d] text-[#01233e] font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_10px_30px_rgba(254,160,30,0.3)]"
              >
                <span>{dict.infrastructure.quoteCta}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/25 text-white font-semibold text-sm uppercase tracking-wider transition-all duration-300"
              >
                <MessageCircle className="w-4 h-4 text-[#fea01e]" />
                <span>{dict.infrastructure.whatsappCta}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Highlight Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {dict.infrastructure.highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="p-6 rounded-2xl bg-[#001527]/75 backdrop-blur-xl border border-white/15 flex items-center justify-between gap-4"
              >
                <span className="font-display text-4xl sm:text-5xl font-bold text-[#fea01e] tracking-tight">
                  {item.value}
                </span>
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-200 text-right">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
