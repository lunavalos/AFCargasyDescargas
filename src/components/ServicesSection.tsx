"use client";

import React from "react";
import { motion } from "framer-motion";
import { Warehouse, ArrowUpRight } from "lucide-react";
import { Dictionary } from "@/lib/dictionary";

interface ServicesProps {
  dict: Dictionary;
}

export function ServicesSection({ dict }: ServicesProps) {
  return (
    <section
      id="servicios"
      className="relative py-24 sm:py-32 bg-white text-[#01233e]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-3xl">
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.94] text-[#01233e]">
              {dict.services.title}
            </h2>
          </div>
          <p className="text-base sm:text-lg text-slate-600 max-w-md lg:text-right">
            {dict.services.subtitle}
          </p>
        </motion.div>

        {/* 6 Real Service Cards with Real Photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dict.services.items.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: idx * 0.07 }}
              className="group relative h-[340px] sm:h-[370px] rounded-3xl overflow-hidden border border-[#01233e]/10 hover:border-[#fea01e] transition-all duration-500 bg-[#01233e] shadow-lg"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#01233e] via-[#01233e]/50 to-transparent" />

              <div className="relative z-10 h-full p-7 flex flex-col justify-between">
                <div className="flex items-center justify-end">
                  <span className="font-display text-2xl font-bold text-white/45 group-hover:text-[#fea01e] transition-colors">
                    0{idx + 1}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight leading-[1.05] text-white group-hover:text-[#fea01e] transition-colors">
                    {service.title}
                  </h3>
                  <div className="mt-4 h-0.5 w-12 bg-[#fea01e] group-hover:w-24 transition-all duration-500" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Warehousing Feature Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mt-10 p-8 sm:p-10 rounded-3xl bg-[#01233e] text-white border border-[#01233e] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl"
        >
          <div className="flex items-start gap-5">
            <div className="w-14 h-14 rounded-2xl bg-[#fea01e]/15 border border-[#fea01e]/40 flex items-center justify-center shrink-0">
              <Warehouse className="w-7 h-7 text-[#fea01e]" />
            </div>
            <div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white tracking-tight">
                {dict.services.warehousingTitle}
              </h3>
              <p className="mt-2 text-base text-slate-300 max-w-2xl leading-relaxed">
                {dict.services.warehousingDescription}
              </p>
            </div>
          </div>

          <a
            href="#contacto"
            className="shrink-0 group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#fea01e] hover:bg-white text-[#01233e] font-bold text-sm uppercase tracking-wider transition-all"
          >
            <span>{dict.nav.quote}</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
