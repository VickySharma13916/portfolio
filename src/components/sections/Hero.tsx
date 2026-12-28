"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDownRight, Check, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import type { ProfileData } from "@/lib/sheets";
import { CoordinateGrid } from "@/components/ui/CoordinateGrid";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero({ profile = PROFILE }: { profile?: ProfileData }) {
  const { scrollTo } = useSmoothScroll();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement("textarea");
      input.value = profile.email;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden hairline-b bg-obsidian pt-24"
    >
      <CoordinateGrid />

      {/* Subtle right-edge bottom fade so grid merges cleanly into hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-obsidian to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-16 md:px-10 lg:px-14 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-10">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="mb-8 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
            >
              <span className="text-accent">00</span>
              <span className="h-px w-8 bg-white/[0.16]" />
              <span>
                {profile.role} · {profile.experience} · {profile.location}
              </span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.06, ease: EASE }}
              className="font-display text-[clamp(2.6rem,6.4vw,5.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-ink"
            >
              {profile.heroHeadline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
              className="mt-8 max-w-2xl text-base leading-relaxed text-muted md:text-lg"
            >
              {profile.heroSubline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollTo("#work", -48)}
                className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.08em] text-obsidian transition-colors duration-200 hover:bg-accent hover:text-obsidian"
              >
                Selected Work
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.75}
                />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 border border-white/[0.14] bg-surface/60 px-5 py-3.5 font-mono text-xs text-ink transition-colors duration-200 hover:border-white/[0.32]"
                aria-label={`Copy email address ${profile.email}`}
              >
                <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="check"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.18 }}
                        className="text-accent"
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.6 }}
                        transition={{ duration: 0.18 }}
                        className="text-muted"
                      >
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
                <span>{copied ? "Copied to clipboard" : profile.email}</span>
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom blueprint metrics strip */}
      <div className="relative z-10 hairline-t bg-obsidian/80">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-4">
          {[
            { label: "Experience", value: "3.5+ yrs" },
            { label: "Canvas Target", value: "60 FPS / <16ms" },
            { label: "Bank Rollout", value: "4-week sprint" },
            { label: "Gratify Lift", value: "+35% engagement" },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`px-6 py-5 md:px-10 lg:px-14 ${
                idx < 3 ? "hairline-r" : ""
              } ${idx >= 2 ? "hairline-t md:border-t-0" : ""}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                {item.label}
              </p>
              <p className="mt-1.5 font-mono text-sm font-medium text-ink">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
