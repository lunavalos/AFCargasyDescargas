"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShieldCheck } from "lucide-react";
import {
  Dictionary,
  Locale,
  CONTACT_INFO,
  PRIVACY_NOTICE_TEXT,
} from "@/lib/dictionary";

interface FooterProps {
  dict: Dictionary;
  locale: Locale;
}

export function Footer({ dict, locale }: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#01233e] border-t border-white/10 pt-16 pb-10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <img
                src="/images/logo-white.svg"
                alt="AF Cargas y Descargas"
                className="h-10 w-auto"
              />
              <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
                {dict.footer.tagline}
              </p>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#fea01e] mb-3">
                {dict.nav.contact}
              </p>
              <p className="text-slate-300">
                {dict.contact.addressLines.join(", ")}.
              </p>
              <p className="text-slate-300">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="hover:text-[#fea01e] transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p className="text-slate-300">
                {CONTACT_INFO.phones.map((p, i) => (
                  <React.Fragment key={p.display}>
                    <a
                      href={p.href}
                      className="hover:text-[#fea01e] transition-colors"
                    >
                      {p.display}
                    </a>
                    {i < CONTACT_INFO.phones.length - 1 ? " · " : ""}
                  </React.Fragment>
                ))}
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col items-start md:items-end justify-between gap-4">
              <div className="flex items-center gap-2">
                <Link
                  href="/"
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors ${
                    locale === "es"
                      ? "bg-[#fea01e] text-[#01233e] border-[#fea01e]"
                      : "border-white/15 text-slate-300 hover:border-white/40"
                  }`}
                >
                  Español
                </Link>
                <Link
                  href="/en"
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border transition-colors ${
                    locale === "en"
                      ? "bg-[#fea01e] text-[#01233e] border-[#fea01e]"
                      : "border-white/15 text-slate-300 hover:border-white/40"
                  }`}
                >
                  English
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-[#fea01e] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-[#fea01e]" />
                <span>{dict.footer.privacyButton}</span>
              </button>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>
              {dict.footer.rights} © {new Date().getFullYear()}
            </p>
            <p>
              {locale === "es" ? "Desarrollado por " : "Developed by "}
              <a
                href="https://lunavalos.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-300 hover:text-[#fea01e] transition-colors font-medium"
              >
                Lunavalos
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[84vh] rounded-3xl bg-[#01233e] border border-white/15 shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-white/10">
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white tracking-wide">
                  {dict.footer.privacyTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setPrivacyOpen(false)}
                  aria-label={dict.footer.close}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#fea01e] text-white hover:text-[#01233e] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 sm:p-8 overflow-y-auto text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {PRIVACY_NOTICE_TEXT}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
