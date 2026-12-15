/**
 * Timezone-safe date utilities locked to Asia/Kolkata (IST, UTC+05:30).
 * Ensures every visitor sees the exact same Monthly and Daily Proverb for the current date in India.
 */

export const CHURCH_TIMEZONE = "Asia/Kolkata";

export interface KolkataDateInfo {
  isoDate: string; // YYYY-MM-DD
  yearMonth: string; // YYYY-MM
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  monthName: string; // e.g. "December"
  formattedDate: string; // e.g. "15 Dec 2026"
  dayOfYear: number; // 1-366
}

const datePartsFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: CHURCH_TIMEZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const monthNameFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: CHURCH_TIMEZONE,
  month: "long",
});

const displayDateFormatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: CHURCH_TIMEZONE,
  day: "numeric",
  month: "short",
  year: "numeric",
});

const timePartsFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: CHURCH_TIMEZONE,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

export function getKolkataIsoDate(date: Date = new Date()): string {
  return datePartsFormatter.format(date);
}

export function parseKolkataIsoDate(isoDate: string): KolkataDateInfo {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  const fallbackNow = match ? null : getKolkataIsoDate(new Date());
  const safeIso = match ? isoDate : fallbackNow!;
  const [yStr, mStr, dStr] = safeIso.split("-");
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);

  // Anchor at 12:00 IST (+05:30) so formatting in Asia/Kolkata always matches the exact calendar day.
  const anchor = new Date(`${safeIso}T12:00:00+05:30`);
  const startOfYear = Date.UTC(year, 0, 1);
  const currentUtcDate = Date.UTC(year, month - 1, day);
  const dayOfYear = Math.floor((currentUtcDate - startOfYear) / 86_400_000) + 1;

  return {
    isoDate: safeIso,
    yearMonth: `${yStr}-${mStr}`,
    year,
    month,
    day,
    monthName: monthNameFormatter.format(anchor),
    formattedDate: displayDateFormatter.format(anchor),
    dayOfYear,
  };
}

export function getKolkataDateInfo(date: Date = new Date()): KolkataDateInfo {
  return parseKolkataIsoDate(getKolkataIsoDate(date));
}

function getMsUntilNextKolkataMidnight(now: Date = new Date()): number {
  const parts = timePartsFormatter.formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const second = Number(parts.find((p) => p.type === "second")?.value ?? 0);

  const elapsedSeconds = hour * 3600 + minute * 60 + second;
  const remainingSeconds = Math.max(1, 86_400 - elapsedSeconds);
  return remainingSeconds * 1000 + 250;
}

/**
 * Subscription callback for React's useSyncExternalStore.
 * Automatically notifies subscribers at Asia/Kolkata midnight or when the tab regains focus.
 */
export function subscribeToKolkataDate(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  let timerId: ReturnType<typeof setTimeout> | undefined;
  let lastKnownDate = getKolkataIsoDate();

  const checkAndNotify = () => {
    const current = getKolkataIsoDate();
    if (current !== lastKnownDate) {
      lastKnownDate = current;
      onStoreChange();
    }
  };

  const scheduleMidnightTick = () => {
    const delay = getMsUntilNextKolkataMidnight();
    timerId = setTimeout(() => {
      checkAndNotify();
      scheduleMidnightTick();
    }, delay);
  };

  scheduleMidnightTick();

  const handleVisibilityOrFocus = () => {
    if (document.visibilityState !== "hidden") {
      checkAndNotify();
    }
  };

  document.addEventListener("visibilitychange", handleVisibilityOrFocus);
  window.addEventListener("focus", handleVisibilityOrFocus);

  return () => {
    if (timerId !== undefined) {
      clearTimeout(timerId);
    }
    document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
    window.removeEventListener("focus", handleVisibilityOrFocus);
  };
}

