"use client";

import React, { useState } from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Truck,
  Send,
  CheckCircle2,
} from "lucide-react";
import { Dictionary, CONTACT_INFO } from "@/lib/dictionary";

interface ContactProps {
  dict: Dictionary;
}

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (
        siteKey: string,
        options: { action: string }
      ) => Promise<string>;
    };
  }
}

const RECAPTCHA_SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";
const RECAPTCHA_ACTION = "contact_form";

function getRecaptchaToken(siteKey: string, action: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const startTime = Date.now();
    const maxWaitMs = 5000;

    const tryExecute = () => {
      const grecaptcha = window.grecaptcha;
      if (grecaptcha && typeof grecaptcha.ready === "function") {
        const timeoutId = window.setTimeout(() => {
          reject(new Error("reCAPTCHA execution timed out"));
        }, 10000);

        grecaptcha.ready(() => {
          grecaptcha
            .execute(siteKey, { action })
            .then((token) => {
              window.clearTimeout(timeoutId);
              if (!token) {
                reject(new Error("Empty reCAPTCHA token"));
                return;
              }
              resolve(token);
            })
            .catch((err) => {
              window.clearTimeout(timeoutId);
              reject(err);
            });
        });
        return;
      }

      if (Date.now() - startTime >= maxWaitMs) {
        reject(new Error("reCAPTCHA script not available"));
        return;
      }

      window.setTimeout(tryExecute, 100);
    };

    tryExecute();
  });
}

export function ContactSection({ dict }: ContactProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<
    | "idle"
    | "sending"
    | "success"
    | "validation_error"
    | "recaptcha_error"
    | "send_error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("validation_error");
      return;
    }

    setStatus("sending");

    let recaptchaToken = "";
    if (RECAPTCHA_SITE_KEY) {
      try {
        recaptchaToken = await getRecaptchaToken(
          RECAPTCHA_SITE_KEY,
          RECAPTCHA_ACTION
        );
      } catch {
        setStatus("recaptcha_error");
        return;
      }
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          recaptchaToken,
        }),
      });
      if (!res.ok) {
        const errorData = await res.json().catch(() => null);
        if (errorData?.code === "recaptcha_failed") {
          setStatus("recaptcha_error");
          return;
        }
        throw new Error("Request failed");
      }
      setStatus("success");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch {
      setStatus("send_error");
    }
  };

  return (
    <section
      id="contacto"
      className="relative py-24 sm:py-32 bg-white text-[#01233e] border-t border-slate-100"
    >
      {RECAPTCHA_SITE_KEY && (
        <Script
          id="google-recaptcha-v3"
          src={`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(
            RECAPTCHA_SITE_KEY
          )}`}
          strategy="afterInteractive"
        />
      )}
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mb-14"
          >
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[0.94] text-[#01233e]">
              {dict.contact.title}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600">
              {dict.contact.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Details */}
            <div className="lg:col-span-5 space-y-5">
              {/* Address */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-[#01233e]/10 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#01233e] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#fea01e]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#01233e]">
                    {dict.contact.addressLabel}
                  </h3>
                  <div className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {dict.contact.addressLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Merchandise Entry */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-[#01233e]/10 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#01233e] flex items-center justify-center shrink-0">
                  <Truck className="w-5 h-5 text-[#fea01e]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#01233e]">
                    {dict.contact.entryLabel}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {dict.contact.entryText}
                  </p>
                </div>
              </div>

              {/* Phones & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-slate-50 border border-[#01233e]/10">
                  <div className="flex items-center gap-2 text-[#01233e] mb-3">
                    <Phone className="w-4 h-4 text-[#fea01e]" />
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em]">
                      {dict.contact.phonesLabel}
                    </h3>
                  </div>
                  <div className="space-y-1.5">
                    {CONTACT_INFO.phones.map((p) => (
                      <a
                        key={p.display}
                        href={p.href}
                        className="block text-sm font-semibold text-[#01233e] hover:text-[#fea01e] transition-colors"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 border border-[#01233e]/10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[#01233e] mb-3">
                      <Mail className="w-4 h-4 text-[#fea01e]" />
                      <h3 className="text-xs font-bold uppercase tracking-[0.2em]">
                        {dict.contact.emailLabel}
                      </h3>
                    </div>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-sm font-semibold text-[#01233e] hover:text-[#fea01e] transition-colors break-all"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>

                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#fea01e] hover:text-[#01233e] transition-colors"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.84 11.84 0 0 0 5.71 1.46h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.42-8.43zm-8.47 18.3h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.84 9.84 0 0 1-1.51-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.88-9.87 9.88zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.19 5.07 4.47.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z" />
                    </svg>
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Schedule */}
              <div className="p-6 rounded-2xl bg-slate-50 border border-[#01233e]/10 flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#01233e] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#fea01e]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#01233e]">
                    {dict.contact.scheduleLabel}
                  </h3>
                  <div className="mt-1.5 space-y-1 text-sm sm:text-base text-slate-600">
                    {dict.contact.scheduleLines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-7 p-7 sm:p-10 rounded-3xl bg-[#01233e] text-white shadow-2xl"
            >
              <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white tracking-tight">
                {dict.contact.formTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-slate-300">
                {dict.contact.formSubtitle}
              </p>

              {status === "success" ? (
                <div className="mt-8 p-8 rounded-2xl bg-[#001527] border border-[#fea01e]/40 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#fea01e] mx-auto" />
                  <h4 className="font-display text-3xl font-bold uppercase text-white">
                    {dict.contact.successTitle}
                  </h4>
                  <p className="text-sm sm:text-base text-slate-300 max-w-md mx-auto">
                    {dict.contact.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[#fea01e] text-[#01233e] font-bold text-xs uppercase tracking-wider cursor-pointer"
                  >
                    OK
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} method="POST" className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="af-name"
                        className="block text-xs font-bold uppercase tracking-[0.18em] text-slate-300 mb-2"
                      >
                        {dict.contact.nameLabel} *
                      </label>
                      <input
                        id="af-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        placeholder={dict.contact.namePlaceholder}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#001527] border border-white/15 focus:border-[#fea01e] focus:outline-none text-white placeholder:text-slate-500 text-sm transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="af-email"
                        className="block text-xs font-bold uppercase tracking-[0.18em] text-slate-300 mb-2"
                      >
                        {dict.contact.emailFieldLabel} *
                      </label>
                      <input
                        id="af-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        placeholder={dict.contact.emailPlaceholder}
                        className="w-full px-4 py-3.5 rounded-xl bg-[#001527] border border-white/15 focus:border-[#fea01e] focus:outline-none text-white placeholder:text-slate-500 text-sm transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="af-phone"
                      className="block text-xs font-bold uppercase tracking-[0.18em] text-slate-300 mb-2"
                    >
                      {dict.contact.phoneLabel}
                    </label>
                    <input
                      id="af-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, phone: e.target.value }))
                      }
                      placeholder={dict.contact.phonePlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#001527] border border-white/15 focus:border-[#fea01e] focus:outline-none text-white placeholder:text-slate-500 text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="af-message"
                      className="block text-xs font-bold uppercase tracking-[0.18em] text-slate-300 mb-2"
                    >
                      {dict.contact.messageLabel} *
                    </label>
                    <textarea
                      id="af-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      placeholder={dict.contact.messagePlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#001527] border border-white/15 focus:border-[#fea01e] focus:outline-none text-white placeholder:text-slate-500 text-sm transition-colors resize-none"
                    />
                  </div>

                  {status === "validation_error" && (
                    <p
                      role="alert"
                      aria-live="polite"
                      className="text-sm text-[#fea01e] font-medium"
                    >
                      {dict.contact.errorBody}
                    </p>
                  )}

                  {status === "recaptcha_error" && (
                    <p
                      role="alert"
                      aria-live="polite"
                      className="text-sm text-[#fea01e] font-medium"
                    >
                      {dict.contact.recaptchaErrorBody}
                    </p>
                  )}

                  {status === "send_error" && (
                    <p
                      role="alert"
                      aria-live="polite"
                      className="text-sm text-[#fea01e] font-medium"
                    >
                      {dict.contact.sendErrorBody}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#fea01e] hover:bg-[#ffb54d] disabled:opacity-60 text-[#01233e] font-bold text-sm uppercase tracking-wider transition-all shadow-[0_10px_30px_rgba(254,160,30,0.3)] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {status === "sending"
                        ? dict.contact.sendingButton
                        : dict.contact.submitButton}
                    </span>
                  </button>

                  {RECAPTCHA_SITE_KEY && (
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {dict.contact.recaptchaNoticePrefix}
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#fea01e] transition-colors"
                      >
                        {dict.contact.recaptchaPrivacyLabel}
                      </a>
                      {dict.contact.recaptchaAndLabel}
                      <a
                        href="https://policies.google.com/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-[#fea01e] transition-colors"
                      >
                        {dict.contact.recaptchaTermsLabel}
                      </a>
                      {dict.contact.recaptchaNoticeSuffix}
                    </p>
                  )}
                </form>
              )}
            </motion.div>
          </div>
      </div>
    </section>
  );
}
