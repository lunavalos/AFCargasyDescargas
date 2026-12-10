"use client";

import React from "react";
import { motion } from "framer-motion";
import { Navigation, Truck } from "lucide-react";
import { Dictionary, CONTACT_INFO } from "@/lib/dictionary";

interface LocationProps {
  dict: Dictionary;
}

export function LocationSection({ dict }: LocationProps) {
  return (
    <section
      id="ubicacion"
      className="relative py-24 sm:py-32 bg-white text-[#01233e] overflow-hidden"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info & Industrial Parks */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 space-y-8"
          >
            <div>
              <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.94] text-[#01233e]">
                {dict.location.title}
              </h2>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
                {dict.location.description}
              </p>
            </div>

            {/* Nearby Cities Pills */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#01233e]/70 mb-3">
                {dict.location.nearbyTitle}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {dict.location.nearbyCities.map((city) => (
                  <span
                    key={city}
                    className="px-4 py-2 rounded-full bg-[#01233e] text-sm font-medium text-white"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Map + Merchandise Entry Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#01233e]/15 shadow-xl h-[420px] sm:h-[480px] bg-slate-100">
              <iframe
                src={CONTACT_INFO.mapsEmbedUrl}
                title="AF Cargas y Descargas Saltillo Map"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-6 rounded-2xl bg-[#01233e] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-5 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#fea01e]/15 border border-[#fea01e]/35 flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-[#fea01e]" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#fea01e]">
                    {dict.location.entryTitle}
                  </p>
                  <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                    {dict.location.entryDescription}
                  </p>
                </div>
              </div>

              <a
                href={CONTACT_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#fea01e] hover:bg-white text-[#01233e] font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{dict.location.directionsCta}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
