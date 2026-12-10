"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Dictionary } from "@/lib/dictionary";

interface AboutProps {
  dict: Dictionary;
}

function AnimatedNumber({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(target === 1990 ? 1990 : 0);

  useEffect(() => {
    if (!isInView) return;
    const startVal = target === 1990 ? 1960 : 0;
    const duration = 1200;
    const startTime = performance.now();

    let rafId: number;
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      setDisplay(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {target === 1990 ? display : display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function AboutAndMetrics({ dict }: AboutProps) {
  return (
    <section
      id="nosotros"
      className="relative py-24 sm:py-32 bg-white text-[#01233e] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Clean 2-Column Split: Left Title + Normal Text + Button | Right Warehouse Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="w-full">
              <h2 className="font-display text-5xl sm:text-6xl md:text-[4.25rem] xl:text-[4.75rem] font-bold uppercase tracking-tight leading-[0.94] text-[#01233e] w-full">
                {dict.about.title}
              </h2>
              <div className="mt-5 h-1.5 w-20 bg-[#fea01e]" />
            </div>

            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
              {dict.about.lead}
            </p>

            <div className="pt-2">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center px-8 py-4 rounded-[4px] bg-[#fea01e] hover:bg-[#01233e] text-[#01233e] hover:text-white text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] transition-all duration-300 shadow-[0_8px_24px_rgba(254,160,30,0.28)]"
              >
                {dict.about.cta}
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clean Warehouse & 25-Ton Bridge Crane Image (no text overlay) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden min-h-[280px] sm:min-h-[380px] group bg-[#01233e] shadow-xl"
          >
            <img
              src="/images/gallery/05.jpg"
              alt={dict.services.warehousingTitle}
              className="w-full h-full min-h-[280px] sm:min-h-[380px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>

        {/* Bottom Architectural Horizontal Metrics Strip */}
        <div className="mt-16 border-y border-[#01233e]/15 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y md:divide-y-0 md:divide-x divide-[#01233e]/10">
          {dict.about.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="py-7 px-4 sm:px-5 flex flex-col justify-between group hover:bg-slate-50 transition-colors"
            >
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#fea01e] tracking-tight leading-none">
                {metric.numeric !== undefined ? (
                  <AnimatedNumber
                    target={metric.numeric}
                    suffix={metric.suffix || ""}
                  />
                ) : (
                  metric.value
                )}
              </div>
              <div className="mt-3">
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#01233e]">
                  {metric.label}
                </div>
                <div className="mt-1 text-xs text-slate-500 leading-snug">
                  {metric.detail}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
