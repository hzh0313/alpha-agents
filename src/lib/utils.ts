import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Shuffle an array (Fisher-Yates algorithm).
 */
export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Smart shuffle: ensures adjacent items don't start with the same first letter.
 * Works on SentenceData objects (checks english field).
 */
export function shuffleDiverse<T>(array: T[], getKey: (item: T) => string): T[] {
  const result = shuffle(array);
  for (let i = 0; i < result.length - 1; i++) {
    const a = getKey(result[i]).charAt(0).toLowerCase();
    const b = getKey(result[i + 1]).charAt(0).toLowerCase();
    if (a === b) {
      // Find swap partner with different first letter
      for (let j = i + 2; j < result.length; j++) {
        const c = getKey(result[j]).charAt(0).toLowerCase();
        const prev = j > 0 ? getKey(result[j - 1]).charAt(0).toLowerCase() : "";
        if (c !== a && c !== prev) {
          [result[i + 1], result[j]] = [result[j], result[i + 1]];
          break;
        }
      }
    }
  }
  return result;
}

/**
 * Format seconds to mm:ss string.
 */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Format a date to relative string (e.g., "2 days ago").
 */
export function timeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "今天";
  if (diffDays === 1) return "昨天";
  if (diffDays < 7) return `${diffDays} 天前`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} 周前`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} 个月前`;
  return `${Math.floor(diffDays / 365)} 年前`;
}

/**
 * Get today's date string YYYY-MM-DD.
 */
export function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

/**
 * Get start of today as Date.
 */
export function startOfToday(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

/**
 * Get end of today as Date.
 */
export function endOfToday(): Date {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d;
}
