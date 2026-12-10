"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, ChevronDown, Phone, Menu, X } from "lucide-react";
import { Dictionary, Locale, CONTACT_INFO } from "@/lib/dictionary";

interface NavbarProps {
  dict: Dictionary;
  locale: Locale;
}

export function Navbar({ dict, locale }: NavbarProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isOverWhite, setIsOverWhite] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const checkSectionBehindHeader = () => {
      const probeY = 48; // vertical center of the fixed header
      const blocks = document.querySelectorAll<HTMLElement>("main section, footer");
      let overWhite = false;

      for (const el of blocks) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          overWhite = el.classList.contains("bg-white");
          break;
        }
      }
      setIsOverWhite(overWhite);
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkSectionBehindHeader);
    };

    checkSectionBehindHeader();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const leftLinks = [
    { href: "#inicio", label: dict.nav.home },
    { href: "#nosotros", label: dict.nav.about },
    { href: "#capacidades", label: dict.nav.capacities },
  ];

  const rightLinks = [
    { href: "#servicios", label: dict.nav.services },
    { href: "#galeria", label: dict.nav.gallery },
    { href: "#contacto", label: dict.nav.contact },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 md:top-6 left-0 right-0 z-50 px-4 md:px-8 pointer-events-none"
      >
        {/* Desktop Unified Full-Width Split-Wing Header */}
        <div className="hidden lg:flex max-w-[1440px] mx-auto items-center justify-between gap-3">
          {/* Left Unified Wing: Phone on far left + Nav Links, ending in angled cut */}
          <div className="pointer-events-auto relative flex-1 h-12 flex items-center justify-between pl-6 pr-12">
            {/* Clipped solid navy background layer */}
            <div
              style={{
                clipPath: "polygon(0 0, 100% 0, calc(100% - 16px) 100%, 0 100%)",
              }}
              className="absolute inset-0 rounded-l-full bg-[#01233e]"
            />

            {/* Far Left Phone */}
            <a
              href={CONTACT_INFO.phones[1].href}
              title={dict.nav.callNow}
              className="relative z-10 group flex items-center gap-2.5 text-white/90 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#fea01e] transition-transform duration-200 group-hover:scale-110" />
              <span className="text-xs font-medium tracking-wider whitespace-nowrap">
                (844) 416-0870
              </span>
            </a>

            {/* Left Nav Links */}
            <nav aria-label="Primary Left" className="relative z-10 flex items-center gap-7">
              {leftLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90 hover:text-[#fea01e] transition-colors duration-200 whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Center Free-Floating Logo — white over dark sections, original dark navy over white sections */}
          <a
            href="#inicio"
            aria-label="AF Cargas y Descargas"
            className="pointer-events-auto group relative z-10 flex items-center justify-center px-2 py-1 hover:scale-105 transition-transform duration-300 shrink-0"
          >
            <img
              src="/images/mail-logo.png"
              alt="AF Cargas y Descargas"
              className={`h-7 xl:h-8 w-auto object-contain transition-all duration-300 ${
                isOverWhite
                  ? "brightness-100 invert-0 drop-shadow-none"
                  : "brightness-0 invert drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]"
              }`}
            />
          </a>

          {/* Right Unified Wing: Angled start + Nav Links + Language Switcher on far right */}
          <div className="pointer-events-auto relative flex-1 h-12 flex items-center justify-between pl-12 pr-6">
            {/* Clipped solid navy background layer */}
            <div
              style={{
                clipPath: "polygon(0 0, 100% 0, 100% 100%, 16px 100%)",
              }}
              className="absolute inset-0 rounded-r-full bg-[#01233e]"
            />

            {/* Right Nav Links */}
            <nav aria-label="Primary Right" className="relative z-10 flex items-center gap-7">
              {rightLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90 hover:text-[#fea01e] transition-colors duration-200 whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Far Right Language Switcher */}
            <div ref={langRef} className="relative z-20">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                aria-expanded={langOpen}
                aria-label={locale === "es" ? "Cambiar idioma" : "Switch language"}
                className="flex items-center gap-2 py-1.5 pl-2 pr-1 text-xs font-semibold tracking-wider text-white hover:text-[#fea01e] transition-colors cursor-pointer"
              >
                <Globe className="w-4 h-4 text-[#fea01e]" />
                <span>{dict.nav.languageLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-white/75 transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    className="absolute right-0 mt-3 w-44 rounded-2xl bg-[#01233e] border border-white/15 shadow-2xl overflow-hidden py-1.5"
                  >
                    <Link
                      href="/"
                      onClick={() => setLangOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 text-xs font-semibold tracking-wider transition-colors ${
                        locale === "es"
                          ? "bg-[#fea01e]/15 text-[#fea01e]"
                          : "text-white/85 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span>Español</span>
                      <img
                        src="/images/es-flag.webp"
                        alt="Bandera de México"
                        className="w-6 h-4 object-cover rounded-[2px] shrink-0"
                      />
                    </Link>
                    <Link
                      href="/en"
                      onClick={() => setLangOpen(false)}
                      className={`flex items-center justify-between px-4 py-2.5 text-xs font-semibold tracking-wider transition-colors ${
                        locale === "en"
                          ? "bg-[#fea01e]/15 text-[#fea01e]"
                          : "text-white/85 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <span>English</span>
                      <img
                        src="/images/en-flag.webp"
                        alt="USA Flag"
                        className="w-6 h-4 object-cover rounded-[2px] shrink-0"
                      />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile Unified Bar */}
        <div className="flex lg:hidden max-w-[1440px] mx-auto items-center justify-between gap-2 h-12 px-4 rounded-full bg-[#01233e]">
          <a
            href={CONTACT_INFO.phones[1].href}
            title={dict.nav.callNow}
            className="pointer-events-auto flex items-center justify-center w-9 h-9 text-[#fea01e]"
          >
            <Phone className="w-4 h-4" />
          </a>

          <a
            href="#inicio"
            className="pointer-events-auto flex items-center justify-center"
          >
            <img
              src="/images/mail-logo.png"
              alt="AF Cargas y Descargas"
              className="h-5 w-auto object-contain brightness-0 invert"
            />
          </a>

          <div className="pointer-events-auto flex items-center gap-2">
            <Link
              href={locale === "es" ? "/en" : "/"}
              className="flex items-center gap-1.5 text-xs font-semibold text-white"
              aria-label="Switch language"
            >
              <img
                src={locale === "es" ? "/images/en-flag.webp" : "/images/es-flag.webp"}
                alt={locale === "es" ? "English" : "Español"}
                className="w-5 h-3.5 object-cover rounded-[2px]"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={locale === "es" ? "Abrir menú" : "Open menu"}
              className="flex items-center justify-center w-9 h-9 text-white hover:text-[#fea01e] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#001527]/95 backdrop-blur-2xl flex flex-col justify-between p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <img
                src="/images/logo-white.svg"
                alt="AF Cargas y Descargas"
                className="h-8 w-auto"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={locale === "es" ? "Cerrar menú" : "Close menu"}
                className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#fea01e] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-5 my-auto">
              {[...leftLinks, ...rightLinks].map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-4xl font-bold uppercase tracking-wide text-white hover:text-[#fea01e] transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <div className="border-t border-white/15 pt-5 flex flex-col gap-3">
              <a
                href={CONTACT_INFO.phones[1].href}
                className="text-sm text-white/80 hover:text-[#fea01e]"
              >
                {CONTACT_INFO.phones[1].display} · {CONTACT_INFO.email}
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 rounded-full bg-[#fea01e] text-[#01233e] font-bold text-center text-sm uppercase tracking-wider"
              >
                {dict.nav.quote}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
