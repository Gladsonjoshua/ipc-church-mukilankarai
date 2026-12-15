"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Calendar, Sparkles } from "lucide-react";
import {
  parseKolkataIsoDate,
  subscribeToKolkataDate,
  getKolkataIsoDate,
} from "../lib/kolkataDate";
import {
  getMonthlyProverb,
  getTranslationAttributionText,
} from "../lib/proverbsService";

interface MonthlyProverbSectionProps {
  initialDateKey: string;
}

export default function MonthlyProverbSection({
  initialDateKey,
}: MonthlyProverbSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const activeIsoDate = useSyncExternalStore(
    subscribeToKolkataDate,
    getKolkataIsoDate,
    () => initialDateKey
  );

  const dateInfo = parseKolkataIsoDate(activeIsoDate);
  const { proverb, isFallback } = getMonthlyProverb(dateInfo);

  return (
    <section
      aria-labelledby="proverb-of-the-month-heading"
      className="relative overflow-hidden py-20 md:py-28 bg-blue-950 text-white"
    >
      {/* Peaceful Bible & Soft Sunlight Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bible-sunlight-bg.jpg"
          alt="Open Holy Bible illuminated by soft golden sunlight"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-35 scale-105"
        />
        {/* Deep Blue & Warm Gold Spiritual Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/92 via-blue-900/82 to-slate-950/95" />
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/2 -translate-x-1/2 w-[46rem] h-[28rem] rounded-full bg-amber-400/18 blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 w-[28rem] h-[20rem] rounded-full bg-sky-300/10 blur-3xl pointer-events-none"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Section Header */}
          <div className="text-center mb-10 md:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-amber-300/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wider uppercase mb-4">
              <Sparkles size={14} className="text-amber-300" />
              <span>Monthly Scripture • மாதத்தின் வசனம்</span>
            </div>

            <h2
              id="proverb-of-the-month-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md"
            >
              Proverb of the Month
            </h2>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-sm text-blue-100/90">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-900/70 border border-white/15 font-medium">
                <Calendar size={15} className="text-amber-400" />
                <span>
                  {dateInfo.monthName} {dateInfo.year}
                </span>
              </span>
              <span className="text-xs text-blue-200/75">
                IPC Church Mukilankarai Centre • IST
              </span>
            </div>
          </div>

          {/* Prominent Bilingual Proverb Card */}
          <div className="relative rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.55)] p-7 sm:p-10 md:p-12">
            {/* Subtle Gold Corner Accent */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-1 rounded-b-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-300"
            />

            {/* Theme & Bible Icon */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-6 mb-7 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-300/35 flex items-center justify-center shrink-0">
                  <BookOpen size={22} className="text-amber-300" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-amber-300 font-semibold">
                    Theme of the Month
                  </p>
                  <p className="text-base sm:text-lg font-bold text-white">
                    {proverb.theme}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20">
                <span>{proverb.reference}</span>
              </div>
            </div>

            {/* Bilingual Verses Displayed Together */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
              {/* English Block */}
              <div className="rounded-2xl bg-blue-950/55 border border-white/12 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-300 mb-3">
                    English
                  </span>
                  <blockquote className="text-lg sm:text-xl md:text-[1.35rem] leading-relaxed font-medium text-white/95">
                    “{proverb.englishText}”
                  </blockquote>
                </div>
                <p className="mt-5 text-xs text-blue-200/75 font-medium">
                  {proverb.englishTranslation}
                </p>
              </div>

              {/* Tamil Block */}
              <div
                lang="ta"
                className="rounded-2xl bg-white/95 text-slate-900 border border-amber-300/50 p-6 sm:p-7 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-900 bg-amber-100 px-2.5 py-0.5 rounded-md mb-3 font-tamil">
                    தமிழ்
                  </span>
                  <blockquote className="font-tamil text-lg sm:text-xl md:text-[1.3rem] leading-[1.9] font-semibold text-blue-950">
                    “{proverb.tamilText}”
                  </blockquote>
                </div>
                <p className="mt-5 text-xs text-slate-600 font-medium font-tamil">
                  {proverb.referenceTamil} • {proverb.tamilTranslation}
                </p>
              </div>
            </div>

            {/* Clear Reference & Attribution Footer */}
            <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-center sm:text-left">
              <div className="text-sm sm:text-base font-semibold text-amber-300">
                Reference:{" "}
                <span className="text-white">{proverb.reference}</span>{" "}
                <span lang="ta" className="font-tamil text-blue-100/90 text-sm">
                  ({proverb.referenceTamil})
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-blue-200/70">
                {isFallback
                  ? "Showing verified fallback scripture while live source is unavailable."
                  : getTranslationAttributionText()}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
