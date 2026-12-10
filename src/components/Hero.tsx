"use client";

import React, { useRef, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Dictionary } from "@/lib/dictionary";

interface HeroProps {
  dict: Dictionary;
}

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero({ dict }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const titleScrollY = useTransform(scrollYProgress, [0, 1], ["0px", "280px"]);
  const titleScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const titleScrollOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const bgScrollScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.12]);

  // Ultra-subtle vertical-only mouse parallax (no horizontal movement)
  const mouseY = useMotionValue(0);
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 28, mass: 1 });

  const bgMouseY = useTransform(smoothY, [-1, 1], [3, -3]);
  const titleMouseY = useTransform(smoothY, [-1, 1], [5, -5]);
  const fgMouseY = useTransform(smoothY, [-1, 1], [-6, 6]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (!rect) return;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      mouseY.set(ny);
    },
    [mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseY.set(0);
  }, [mouseY]);

  const titleWords = dict.hero.displayTitle.split(" ");

  return (
    <section
      id="inicio"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[100svh] min-h-[680px] max-h-[1080px] overflow-hidden bg-[#01233e] select-none"
    >
      {/* LAYER 1: High-res hero-nueva.webp backdrop with subtle vertical mouse & scroll depth */}
      <motion.div
        style={{ scale: bgScrollScale, y: bgMouseY }}
        className="absolute inset-0 z-0 pointer-events-none will-change-transform"
      >
        <img
          src="/images/hero-nueva.webp"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-[center_42%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(1,35,62,0.34) 0%, rgba(1,35,62,0.20) 35%, rgba(1,35,62,0.06) 60%, rgba(1,35,62,0.32) 100%)",
          }}
        />
      </motion.div>

      {/* LAYER 2: 100% Pure White #FFFFFF Headline — 2 clean lines on mobile, single wide line on desktop */}
      <motion.div
        style={{
          y: titleScrollY,
          scale: titleScrollScale,
          opacity: titleScrollOpacity,
        }}
        className="absolute inset-x-0 top-[12.5%] sm:top-[16.5%] md:top-[17%] z-10 px-4 md:px-8 pointer-events-none will-change-transform"
      >
        <motion.div
          style={{ y: titleMouseY }}
          className="max-w-[1440px] mx-auto will-change-transform"
        >
          <h1
            aria-label={dict.hero.displayTitle}
            className="font-display font-bold uppercase text-center tracking-[0.005em] text-[#ffffff] w-full drop-shadow-[0_6px_22px_rgba(1,35,62,0.45)] flex items-center justify-center flex-wrap sm:flex-nowrap gap-x-[0.22em] gap-y-0.5 text-[3.25rem] sm:text-[clamp(2.35rem,8.75vw,9.1rem)] leading-[0.94] sm:leading-[0.96]"
          >
            {titleWords.map((word, wIdx) => (
              <span
                key={`${word}-${wIdx}`}
                style={{ clipPath: "inset(-15% -25% 0% -25%)" }}
                className="inline-flex py-[0.06em]"
              >
                {word.split("").map((char, cIdx) => {
                  const charOrder =
                    titleWords
                      .slice(0, wIdx)
                      .reduce((acc, w) => acc + w.length, 0) + cIdx;
                  return (
                    <motion.span
                      key={`${char}-${cIdx}`}
                      initial={{ y: "115%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      transition={{
                        duration: 0.95,
                        delay: 0.08 + charOrder * 0.026,
                        ease: LUXURY_EASE,
                      }}
                      className="inline-block will-change-transform"
                    >
                      {char}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h1>
        </motion.div>
      </motion.div>

      {/* LAYER 3: Pixel-aligned Foreground Cutout (subtle vertical-only depth shift) */}
      <motion.div
        style={{ scale: bgScrollScale, y: fgMouseY }}
        className="absolute inset-0 z-20 pointer-events-none will-change-transform"
      >
        <img
          src="/images/hero-nueva-foreground.png"
          alt={dict.hero.displayTitle}
          className="w-full h-full object-cover object-[center_42%]"
        />
      </motion.div>

      {/* Bottom-left readability feather strictly on the LOWER half so it NEVER dims the pure white headline above */}
      <div className="absolute inset-x-0 bottom-0 h-[54%] z-[25] pointer-events-none bg-gradient-to-t from-[#01233e]/68 via-[#01233e]/24 to-transparent" />
      <div
        className="absolute inset-x-0 bottom-0 h-[54%] z-[25] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 85% at 15% 85%, rgba(1,35,62,0.45) 0%, rgba(1,35,62,0) 75%)",
        }}
      />

      {/* LAYER 4: Editorial Content Block — centered & full-width on mobile, left-aligned to header on desktop */}
      <div className="relative z-30 h-full px-4 md:px-8 pb-10 sm:pb-16 md:pb-20">
        <div className="h-full max-w-[1440px] mx-auto flex flex-col justify-end">
          <div className="w-full sm:max-w-3xl text-center sm:text-left">
            {/* Masked Slide-Up Heading */}
            <div className="overflow-hidden py-1">
              <motion.h2
                initial={{ y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.9,
                  delay: 0.45,
                  ease: LUXURY_EASE,
                }}
                className="font-display font-bold uppercase tracking-[0.01em] text-white w-full text-[2.65rem] sm:text-5xl md:text-[3.5rem] lg:text-[3.9rem] leading-[0.95] drop-shadow-[0_4px_18px_rgba(0,0,0,0.75)] will-change-transform"
              >
                {dict.hero.taglineLine1}
              </motion.h2>
            </div>

            {/* Masked Editorial Paragraph */}
            <div className="overflow-hidden mt-4">
              <motion.p
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.62,
                  ease: LUXURY_EASE,
                }}
                className="w-full sm:max-w-lg mx-auto sm:mx-0 text-[15px] sm:text-lg md:text-[1.125rem] leading-[1.6] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] will-change-transform"
              >
                <strong className="font-bold text-white">
                  {dict.hero.brandPrefix}
                </strong>{" "}
                {dict.hero.description}
              </motion.p>
            </div>

            {/* Architectural Rectangular Action Buttons — full-width on mobile, inline on desktop */}
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.78,
                ease: LUXURY_EASE,
              }}
              className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto"
            >
              {/* Primary Button: Solid Brand Yellow #fea01e, hover solid navy #01233e + white text */}
              <a
                href="#contacto"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-[17px] sm:py-[18px] rounded-[4px] bg-[#fea01e] hover:bg-[#01233e] text-[#01233e] hover:text-white border-2 border-[#fea01e] hover:border-[#01233e] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] transition-all duration-300 shadow-[0_10px_28px_rgba(0,0,0,0.35)]"
              >
                {dict.hero.quoteNow}
              </a>

              {/* Secondary Button: Solid Navy, no border, white text, yellow hover */}
              <a
                href="#servicios"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-[17px] sm:py-[18px] rounded-[4px] bg-[#01233e] hover:bg-[#fea01e] border-2 border-transparent text-white hover:text-[#01233e] text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] transition-all duration-300 shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
              >
                {dict.hero.exploreServices}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
