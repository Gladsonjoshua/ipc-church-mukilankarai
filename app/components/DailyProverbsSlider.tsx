"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpenText,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import {
  getKolkataIsoDate,
  parseKolkataIsoDate,
  subscribeToKolkataDate,
} from "../lib/kolkataDate";
import {
  getDailyProverbsCarouselDeck,
  getTranslationAttributionText,
} from "../lib/proverbsService";

interface DailyProverbsSliderProps {
  initialDateKey: string;
}

const AUTO_SLIDE_INTERVAL_MS = 5000;
const SWIPE_THRESHOLD_PX = 45;

export default function DailyProverbsSlider({
  initialDateKey,
}: DailyProverbsSliderProps) {
  const shouldReduceMotion = useReducedMotion();

  const activeIsoDate = useSyncExternalStore(
    subscribeToKolkataDate,
    getKolkataIsoDate,
    () => initialDateKey
  );

  const dateInfo = parseKolkataIsoDate(activeIsoDate);
  const { slides, isFallback } = getDailyProverbsCarouselDeck(dateInfo, 7);

  const [slideState, setSlideState] = useState<{
    dateKey: string;
    index: number;
    direction: number;
  }>({
    dateKey: initialDateKey,
    index: 0,
    direction: 1,
  });

  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isManualPaused, setIsManualPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  // When the Asia/Kolkata date changes, automatically highlight Today's new Proverb (slide 0).
  const activeIndex =
    slideState.dateKey === activeIsoDate && slideState.index < slides.length
      ? slideState.index
      : 0;
  const direction = slideState.direction;
  const isPaused = isHoverPaused || isManualPaused;

  const goToSlide = (nextIndex: number, dir: number) => {
    const wrapped = (nextIndex + slides.length) % slides.length;
    setSlideState({
      dateKey: activeIsoDate,
      index: wrapped,
      direction: dir,
    });
  };

  const handleNext = () => goToSlide(activeIndex + 1, 1);
  const handlePrev = () => goToSlide(activeIndex - 1, -1);

  useEffect(() => {
    if (isPaused || slides.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      setSlideState((prev) => {
        const current =
          prev.dateKey === activeIsoDate && prev.index < slides.length
            ? prev.index
            : 0;
        return {
          dateKey: activeIsoDate,
          index: (current + 1) % slides.length,
          direction: 1,
        };
      });
    }, AUTO_SLIDE_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [activeIsoDate, isPaused, slides.length]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
    setIsHoverPaused(true);
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const endX = e.changedTouches[0]?.clientX;
    touchStartXRef.current = null;
    setIsHoverPaused(false);

    if (startX === null || endX === undefined) return;
    const delta = startX - endX;
    if (Math.abs(delta) >= SWIPE_THRESHOLD_PX) {
      if (delta > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  const currentSlide = slides[activeIndex] ?? slides[0];

  const slideVariants = shouldReduceMotion
    ? {
        enter: { opacity: 0 },
        center: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        enter: (dir: number) => ({
          x: dir > 0 ? 48 : -48,
          opacity: 0,
        }),
        center: {
          x: 0,
          opacity: 1,
        },
        exit: (dir: number) => ({
          x: dir > 0 ? -48 : 48,
          opacity: 0,
        }),
      };

  return (
    <section
      aria-labelledby="daily-proverbs-heading"
      className="relative py-20 md:py-24 bg-gradient-to-b from-slate-50 via-blue-50/50 to-white overflow-hidden"
    >
      {/* Subtle Decorative Accents */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-blue-900/5 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <p className="text-amber-600 font-bold uppercase tracking-widest text-xs sm:text-sm mb-2">
              Daily Bread • தினசரி நீதிமொழிகள்
            </p>
            <h2
              id="daily-proverbs-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-900 tracking-tight"
            >
              Daily Proverbs
            </h2>
            <div className="h-1.5 w-20 bg-amber-400 mt-3 rounded-full" />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-blue-900/15 shadow-sm text-sm font-semibold text-blue-900">
              <CalendarDays size={16} className="text-amber-500" />
              <span>{dateInfo.formattedDate} (IST)</span>
            </div>

            <button
              type="button"
              onClick={() => setIsManualPaused((prev) => !prev)}
              aria-label={
                isManualPaused
                  ? "Resume automatic daily proverbs slider"
                  : "Pause automatic daily proverbs slider"
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-900 text-white hover:bg-blue-800 transition-colors text-xs font-semibold shadow-sm cursor-pointer"
            >
              {isManualPaused ? <Play size={14} /> : <Pause size={14} />}
              <span>{isManualPaused ? "Auto Play" : "Pause"}</span>
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Daily Bible Proverbs in English and Tamil"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onFocus={() => setIsHoverPaused(true)}
          onBlur={() => setIsHoverPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-3xl bg-white border border-blue-900/10 shadow-[0_20px_60px_-15px_rgba(30,58,138,0.16)] overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          {/* Top Gradient Bar */}
          <div className="bg-gradient-to-r from-blue-950 via-blue-900 to-blue-800 px-6 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-3 text-white">
            <div className="flex items-center gap-2.5">
              <BookOpenText size={18} className="text-amber-400 shrink-0" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-amber-300">
                {currentSlide.slotLabel}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-blue-100">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15">
                Book: {currentSlide.book}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15">
                Chapter {currentSlide.chapter}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-400 text-slate-950 font-bold">
                Verse {currentSlide.verse}
              </span>
            </div>
          </div>

          {/* Animated Slide Content */}
          <div className="relative px-6 sm:px-12 md:px-16 py-8 sm:py-12 min-h-[320px] flex items-center">
            {/* Previous Arrow (Desktop Overlay) */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous daily proverb"
              className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-blue-900/15 text-blue-900 shadow-md hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all items-center justify-center cursor-pointer"
            >
              <ChevronLeft size={22} />
            </button>

            <div className="w-full overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${currentSlide._id}-${activeIndex}`}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.38, ease: "easeInOut" }}
                  className="w-full"
                >
                  <div className="text-center mb-6">
                    <span className="inline-block text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                      {currentSlide.theme}
                    </span>
                  </div>

                  {/* Bilingual Split View */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    {/* English Verse */}
                    <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-6 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-blue-900 mb-3">
                          English
                        </p>
                        <p className="text-lg sm:text-xl leading-relaxed text-slate-800 font-medium">
                          “{currentSlide.englishText}”
                        </p>
                      </div>
                      <p className="mt-4 text-xs font-semibold text-blue-900/80">
                        {currentSlide.reference} • {currentSlide.englishTranslation}
                      </p>
                    </div>

                    {/* Tamil Verse */}
                    <div
                      lang="ta"
                      className="rounded-2xl bg-gradient-to-br from-blue-950 to-blue-900 text-white border border-blue-800 p-6 shadow-lg flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-3 font-tamil">
                          தமிழ்
                        </p>
                        <p className="font-tamil text-lg sm:text-xl leading-[1.9] font-medium text-white/95">
                          “{currentSlide.tamilText}”
                        </p>
                      </div>
                      <p className="mt-4 text-xs font-medium text-amber-200/90 font-tamil">
                        {currentSlide.referenceTamil} •{" "}
                        {currentSlide.tamilTranslation}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next Arrow (Desktop Overlay) */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next daily proverb"
              className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white border border-blue-900/15 text-blue-900 shadow-md hover:bg-blue-900 hover:text-white hover:border-blue-900 transition-all items-center justify-center cursor-pointer"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          {/* Slider Controls: Mobile Arrows, Pagination Dots, Status */}
          <div className="px-6 sm:px-10 py-5 bg-slate-50/80 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Mobile Arrow Controls + Quick Today Button */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous daily proverb"
                className="sm:hidden w-10 h-10 rounded-full bg-white border border-blue-900/20 text-blue-900 flex items-center justify-center shadow-sm active:scale-95 cursor-pointer"
              >
                <ChevronLeft size={20} />
              </button>

              {activeIndex !== 0 && (
                <button
                  type="button"
                  onClick={() => goToSlide(0, -1)}
                  className="text-xs font-bold text-blue-900 hover:text-amber-600 underline underline-offset-4 cursor-pointer"
                >
                  Jump to Today&apos;s Proverb
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next daily proverb"
                className="sm:hidden w-10 h-10 rounded-full bg-white border border-blue-900/20 text-blue-900 flex items-center justify-center shadow-sm active:scale-95 cursor-pointer"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Pagination Dots */}
            <div
              className="flex items-center justify-center gap-2"
              role="tablist"
              aria-label="Select daily proverb slide"
            >
              {slides.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide._id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${slide.reference} (${idx + 1} of ${slides.length})`}
                    onClick={() => goToSlide(idx, idx > activeIndex ? 1 : -1)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "w-8 bg-amber-500 shadow-sm"
                        : "w-2.5 bg-blue-900/25 hover:bg-blue-900/45"
                    }`}
                  />
                );
              })}
            </div>

            {/* Slide Counter & Hover Hint */}
            <div className="text-xs text-slate-500 font-medium">
              <span>
                {activeIndex + 1} / {slides.length}
              </span>
              <span className="hidden md:inline text-slate-400">
                {" "}
                • {isPaused ? "Paused" : "Auto-slides every 5s"}
              </span>
            </div>
          </div>
        </div>

        {/* Source Attribution */}
        <p className="mt-4 text-center text-xs text-slate-500">
          {isFallback
            ? "Showing verified fallback scripture while live source is unavailable."
            : getTranslationAttributionText()}
        </p>
      </div>
    </section>
  );
}

