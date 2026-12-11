"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const LUXURY_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const CURTAIN_EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

export function Preloader() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const isEnglish = pathname?.startsWith("/en") ?? false;

  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const minDurationMs = prefersReducedMotion ? 320 : 1350;
    const maxWaitMs = prefersReducedMotion ? 500 : 2400;

    let minElapsed = false;
    let pageReady = document.readyState === "complete";
    let closed = false;

    const dismiss = () => {
      if (closed) return;
      closed = true;
      document.body.style.overflow = previousOverflow;
      setIsVisible(false);
    };

    const tryDismiss = () => {
      if (minElapsed && pageReady) {
        dismiss();
      }
    };

    const handleLoad = () => {
      pageReady = true;
      tryDismiss();
    };

    if (!pageReady) {
      window.addEventListener("load", handleLoad, { once: true });
    }

    const minTimer = window.setTimeout(() => {
      minElapsed = true;
      tryDismiss();
    }, minDurationMs);

    const maxTimer = window.setTimeout(dismiss, maxWaitMs);

    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
      window.removeEventListener("load", handleLoad);
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible, prefersReducedMotion]);

  const subtitle = isEnglish
    ? "RAIL CROSSDOCK LOGISTICS · SINCE 1990"
    : "SERVICIO DE FERROCARRIL CROSSDOCK · DESDE 1990";

  const statusLabel = isEnglish
    ? "Loading AF Cargas y Descargas"
    : "Cargando AF Cargas y Descargas";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="af-preloader"
          role="status"
          aria-live="polite"
          aria-label={statusLabel}
          initial={{ y: "0%", opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.25, ease: "easeOut" } }
              : {
                  y: "-100%",
                  transition: { duration: 0.72, ease: CURTAIN_EASE },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#001527] text-white select-none will-change-transform"
        >
          {/* Subtle architectural radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 46%, rgba(1,35,62,0.95) 0%, rgba(0,21,39,0.98) 58%, rgba(0,14,27,1) 100%)",
            }}
          />

          {/* Subtle horizontal rail track grid lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col justify-between h-44 sm:h-52 opacity-100"
          >
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#fea01e]/15 to-transparent" />
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          </div>

          {/* Center Emblem + Brand Lockup */}
          <motion.div
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0.2 } }
                : {
                    y: -28,
                    opacity: 0,
                    transition: { duration: 0.35, ease: LUXURY_EASE },
                  }
            }
            className="relative z-10 flex flex-col items-center px-6 text-center"
          >
            {/* Animated Interlocking Rail Coupler Emblem */}
            <div className="relative flex items-center justify-center">
              {/* Warm amber lock-in halo */}
              <motion.div
                aria-hidden="true"
                initial={
                  prefersReducedMotion
                    ? { opacity: 0.25, scale: 1 }
                    : { opacity: 0, scale: 0.7 }
                }
                animate={{ opacity: 0.32, scale: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.7,
                  delay: prefersReducedMotion ? 0 : 0.48,
                  ease: LUXURY_EASE,
                }}
                className="pointer-events-none absolute w-48 sm:w-60 h-24 sm:h-28 rounded-full blur-3xl bg-[#fea01e]/40"
              />

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 372 180"
                className="relative w-40 sm:w-52 md:w-56 h-auto overflow-visible"
                aria-hidden="true"
              >
                {/* Left Coupler Half */}
                <motion.g
                  initial={
                    prefersReducedMotion
                      ? { x: 0, opacity: 1 }
                      : { x: -34, opacity: 0 }
                  }
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.78,
                    ease: LUXURY_EASE,
                  }}
                >
                  <motion.polyline
                    fill="none"
                    stroke="#ffffff"
                    strokeMiterlimit="10"
                    strokeWidth="12"
                    strokeLinecap="square"
                    points="4 8 74 8 74 172 4 172"
                    initial={
                      prefersReducedMotion
                        ? { pathLength: 1 }
                        : { pathLength: 0 }
                    }
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.7,
                      ease: LUXURY_EASE,
                    }}
                  />
                  <motion.path
                    fill="none"
                    stroke="#ffffff"
                    strokeMiterlimit="10"
                    strokeWidth="8"
                    d="M71.91,119.57s42.58-3.84,45.87,19.19c0,0,4.75,18.46,32.35,11.69l17.55-7.67s18.64.73,29.78-8.23c0,0,11.88-1.28,13.16-14.8l2.2-20.47S212.09,83.2,200.21,81c0,0-15.17-3.29-9.51,10.41,0,0,5.12,9.14-4.2,14.08,0,0-20.1,5.29-26.32-4.39-4.38-7.49-3.84-11.7-3.84-11.7l.19-28.14s-.37-4,3.84-8c0,0,2.92-3.29,13-8.78l9.87-4.56s8-7.68,4.57-12.61l-20.29-2.2s-23-2.74-43.31,11L97.31,57.8l-3.1,1.27-23,.74Z"
                    initial={
                      prefersReducedMotion
                        ? { pathLength: 1 }
                        : { pathLength: 0 }
                    }
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.85,
                      delay: prefersReducedMotion ? 0 : 0.08,
                      ease: LUXURY_EASE,
                    }}
                  />
                </motion.g>

                {/* Right Coupler Half */}
                <motion.g
                  initial={
                    prefersReducedMotion
                      ? { x: 0, opacity: 1 }
                      : { x: 34, opacity: 0 }
                  }
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.78,
                    ease: LUXURY_EASE,
                  }}
                >
                  <motion.polyline
                    fill="none"
                    stroke="#ffffff"
                    strokeMiterlimit="10"
                    strokeWidth="12"
                    strokeLinecap="square"
                    points="368 172 298 172 298 8 368 8"
                    initial={
                      prefersReducedMotion
                        ? { pathLength: 1 }
                        : { pathLength: 0 }
                    }
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.7,
                      ease: LUXURY_EASE,
                    }}
                  />
                  <motion.path
                    fill="none"
                    stroke="#ffffff"
                    strokeMiterlimit="10"
                    strokeWidth="8"
                    d="M299.86,60.43S257.28,64.26,254,41.24c0,0-4.75-18.46-32.35-11.7L204.1,37.22s-18.65-.74-29.79,8.22c0,0-11.88,1.28-13.16,14.8L159,80.71s.73,16.08,12.61,18.28c0,0,15.16,3.29,9.5-10.42,0,0-5.12-9.14,4.2-14.07,0,0,20.11-5.3,26.32,4.38,4.39,7.5,3.84,11.7,3.84,11.7l-.19,28.15s.37,4-3.83,8c0,0-2.93,3.29-13,8.77l-9.87,4.57s-8,7.67-4.57,12.61l20.29,2.19s23,2.74,43.31-11l26.87-21.75,3.1-1.28,23-.73Z"
                    initial={
                      prefersReducedMotion
                        ? { pathLength: 1 }
                        : { pathLength: 0 }
                    }
                    animate={{ pathLength: 1 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.85,
                      delay: prefersReducedMotion ? 0 : 0.08,
                      ease: LUXURY_EASE,
                    }}
                  />
                </motion.g>

                {/* Amber Locking Pins snapping into place as couplers meet */}
                <motion.circle
                  fill="#fea01e"
                  cx="182.33"
                  cy="121.55"
                  r="10.5"
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                  }}
                  initial={
                    prefersReducedMotion
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0, opacity: 0 }
                  }
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.42,
                    delay: prefersReducedMotion ? 0 : 0.52,
                    ease: LUXURY_EASE,
                  }}
                />
                <motion.circle
                  fill="#fea01e"
                  cx="188.17"
                  cy="58.44"
                  r="10.5"
                  style={{
                    transformBox: "fill-box",
                    transformOrigin: "center",
                  }}
                  initial={
                    prefersReducedMotion
                      ? { scale: 1, opacity: 1 }
                      : { scale: 0, opacity: 0 }
                  }
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.42,
                    delay: prefersReducedMotion ? 0 : 0.58,
                    ease: LUXURY_EASE,
                  }}
                />
              </svg>
            </div>

            {/* Masked Wordmark Reveal */}
            <div className="mt-7 overflow-hidden">
              <motion.p
                initial={
                  prefersReducedMotion
                    ? { y: "0%", opacity: 1 }
                    : { y: "110%", opacity: 0 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.65,
                  delay: prefersReducedMotion ? 0 : 0.36,
                  ease: LUXURY_EASE,
                }}
                className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase tracking-[0.14em] text-white"
              >
                A.F. CARGAS Y DESCARGAS
              </motion.p>
            </div>

            <div className="mt-2 overflow-hidden">
              <motion.p
                initial={
                  prefersReducedMotion
                    ? { y: "0%", opacity: 1 }
                    : { y: "110%", opacity: 0 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.6,
                  delay: prefersReducedMotion ? 0 : 0.5,
                  ease: LUXURY_EASE,
                }}
                className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#fea01e]"
              >
                {subtitle}
              </motion.p>
            </div>

            {/* Precision Rail Progress Track */}
            <div
              aria-hidden="true"
              className="mt-7 w-48 sm:w-64 h-[2px] rounded-full bg-white/15 overflow-hidden"
            >
              <motion.div
                initial={
                  prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }
                }
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 1.15,
                  delay: prefersReducedMotion ? 0 : 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full bg-gradient-to-r from-[#fea01e]/70 via-[#fea01e] to-[#ffb54d] will-change-transform"
              />
            </div>
          </motion.div>

          {/* Bottom brand accent edge that sweeps up with the curtain */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-transparent via-[#fea01e] to-transparent"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
