import {
  BIBLE_TRANSLATION_SOURCES,
  DAILY_PROVERBS,
  FALLBACK_PROVERB,
  MONTHLY_PROVERBS,
  type BilingualProverb,
} from "../data/proverbs";
import { type KolkataDateInfo } from "./kolkataDate";

export interface DailyProverbSlide extends BilingualProverb {
  isTodayFeatured: boolean;
  slotLabel: string;
}

export interface ProverbsRepository {
  monthlyProverbs: BilingualProverb[];
  dailyProverbs: BilingualProverb[];
}

const DEFAULT_REPOSITORY: ProverbsRepository = {
  monthlyProverbs: MONTHLY_PROVERBS,
  dailyProverbs: DAILY_PROVERBS,
};

function isValidProverb(proverb: BilingualProverb | undefined): proverb is BilingualProverb {
  return Boolean(
    proverb &&
      proverb.englishText.trim().length > 0 &&
      proverb.tamilText.trim().length > 0 &&
      proverb.reference.trim().length > 0
  );
}

/**
 * Selects the Proverb of the Month deterministically for the current Asia/Kolkata month.
 * 1. Checks for an explicit CMS schedule override (`displayMonth === "YYYY-MM"`).
 * 2. Falls back to the recurring calendar month (`monthNumber === 1..12`).
 * 3. Returns a verified fallback if the repository is unavailable.
 */
export function getMonthlyProverb(
  dateInfo: KolkataDateInfo,
  repository: ProverbsRepository = DEFAULT_REPOSITORY
): { proverb: BilingualProverb; isFallback: boolean } {
  const list = repository.monthlyProverbs;
  if (!Array.isArray(list) || list.length === 0) {
    return { proverb: FALLBACK_PROVERB, isFallback: true };
  }

  const explicitMatch = list.find(
    (item) => item.displayMonth === dateInfo.yearMonth && isValidProverb(item)
  );
  if (explicitMatch) {
    return { proverb: explicitMatch, isFallback: false };
  }

  const monthMatch = list.find(
    (item) => item.monthNumber === dateInfo.month && isValidProverb(item)
  );
  if (monthMatch) {
    return { proverb: monthMatch, isFallback: false };
  }

  const indexMatch = list[(dateInfo.month - 1) % list.length];
  if (isValidProverb(indexMatch)) {
    return { proverb: indexMatch, isFallback: false };
  }

  return { proverb: FALLBACK_PROVERB, isFallback: true };
}

/**
 * Selects Today's Daily Proverb deterministically for the current Asia/Kolkata date.
 * The same date always returns the exact same proverb for every visitor and survives page refreshes.
 */
export function getDailyProverbForDate(
  dateInfo: KolkataDateInfo,
  repository: ProverbsRepository = DEFAULT_REPOSITORY
): { proverb: BilingualProverb; startIndex: number; isFallback: boolean } {
  const list = repository.dailyProverbs;
  if (!Array.isArray(list) || list.length === 0) {
    return { proverb: FALLBACK_PROVERB, startIndex: 0, isFallback: true };
  }

  const explicitIndex = list.findIndex(
    (item) => item.displayDate === dateInfo.isoDate && isValidProverb(item)
  );
  if (explicitIndex !== -1) {
    return {
      proverb: list[explicitIndex],
      startIndex: explicitIndex,
      isFallback: false,
    };
  }

  const daySlotIndex = list.findIndex(
    (item) => item.dayNumber === dateInfo.day && isValidProverb(item)
  );
  if (daySlotIndex !== -1) {
    return {
      proverb: list[daySlotIndex],
      startIndex: daySlotIndex,
      isFallback: false,
    };
  }

  const deterministicIndex = (dateInfo.dayOfYear - 1) % list.length;
  const candidate = list[deterministicIndex];
  if (isValidProverb(candidate)) {
    return {
      proverb: candidate,
      startIndex: deterministicIndex,
      isFallback: false,
    };
  }

  return { proverb: FALLBACK_PROVERB, startIndex: 0, isFallback: true };
}

/**
 * Builds a 7-slide deterministic deck starting with Today's Featured Daily Proverb
 * followed by the next 6 daily proverbs in sequence.
 */
export function getDailyProverbsCarouselDeck(
  dateInfo: KolkataDateInfo,
  slideCount = 7,
  repository: ProverbsRepository = DEFAULT_REPOSITORY
): { slides: DailyProverbSlide[]; isFallback: boolean } {
  const validList = repository.dailyProverbs.filter(isValidProverb);
  if (validList.length === 0) {
    return {
      slides: [
        {
          ...FALLBACK_PROVERB,
          isTodayFeatured: true,
          slotLabel: `Today's Proverb • ${dateInfo.formattedDate}`,
        },
      ],
      isFallback: true,
    };
  }

  const { startIndex } = getDailyProverbForDate(dateInfo, {
    ...repository,
    dailyProverbs: validList,
  });

  const count = Math.min(slideCount, validList.length);
  const slides: DailyProverbSlide[] = [];

  for (let offset = 0; offset < count; offset++) {
    const idx = (startIndex + offset) % validList.length;
    const item = validList[idx];
    slides.push({
      ...item,
      isTodayFeatured: offset === 0,
      slotLabel:
        offset === 0
          ? `Today's Proverb • ${dateInfo.formattedDate}`
          : `Daily Wisdom • Day ${offset + 1}`,
    });
  }

  return { slides, isFallback: false };
}

export function getTranslationAttributionText(): string {
  return `English: ${BIBLE_TRANSLATION_SOURCES.english.name} (${BIBLE_TRANSLATION_SOURCES.english.license}) • தமிழ்: ${BIBLE_TRANSLATION_SOURCES.tamil.name} (${BIBLE_TRANSLATION_SOURCES.tamil.license})`;
}

