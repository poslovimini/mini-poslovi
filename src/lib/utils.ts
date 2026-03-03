import { clsx, type ClassValue } from "clsx";
import { format, formatDistanceToNow, parseISO, type Locale } from "date-fns";
import { srLatn } from "date-fns/locale";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getInitials(name: string): string {
  if (!name) return "";
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export function arrayToMap<T, K, V = T>(
  array: T[],
  mapFn: (item: T, index: number) => [K, V]
): Map<K, V> {
  const result = new Map<K, V>();

  for (let i = 0; i < array.length; i++) {
    const [key, value] = mapFn(array[i], i);
    result.set(key, value);
  }

  return result;
}

export function formatDateDistance(
  date: string | Date,
  locale: Locale = srLatn
) {
  return formatDistanceToNow(parseISO(date + "Z"), {
    addSuffix: true,
    includeSeconds: true,
    locale: locale,
  });
}

export function formatDate(
  date: string | Date,
  formatStr: string = "PPP",
  locale: Locale = srLatn
) {
  return format(date, formatStr, { locale });
}
