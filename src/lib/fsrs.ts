/**
 * Simplified FSRS (Free Spaced Repetition Scheduler) algorithm.
 *
 * Based on the SM-2 algorithm with modifications for sentence-based learning.
 *
 * quality: 0 (complete blackout) to 5 (perfect recall)
 */

export interface FSRSState {
  easeFactor: number;   // >= 1.3, higher = easier
  interval: number;      // days until next review
  repetitions: number;   // consecutive correct reviews
  status: "NEW" | "LEARNING" | "REVIEW" | "MASTERED";
}

export interface FSRSResult extends FSRSState {
  nextReviewAt: Date;
}

export const QUALITY = {
  BLACKOUT: 0,
  INCORRECT_EASY: 1,
  INCORRECT_HARD: 2,
  CORRECT_HARD: 3,
  CORRECT: 4,
  PERFECT: 5,
} as const;

const MIN_EASE_FACTOR = 1.3;

/**
 * Calculate the next review schedule based on answer quality.
 */
export function calculateFSRS(
  current: FSRSState,
  quality: number
): FSRSResult {
  let { easeFactor, interval, repetitions, status } = current;

  if (quality >= QUALITY.CORRECT_HARD) {
    // Correct answer — schedule next review
    switch (repetitions) {
      case 0:
        interval = 1; // 1 day
        break;
      case 1:
        interval = 3; // 3 days
        break;
      case 2:
        interval = 7; // 7 days
        break;
      default:
        interval = Math.round(interval * easeFactor);
        break;
    }
    repetitions += 1;
  } else {
    // Incorrect answer — reset
    repetitions = 0;
    interval = 0.5; // review again in ~12 hours
  }

  // Update ease factor using SM-2 formula
  easeFactor = Math.max(
    MIN_EASE_FACTOR,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  );

  // Update status
  if (status === "NEW" && repetitions >= 1) {
    status = "LEARNING";
  }
  if (status === "LEARNING" && repetitions >= 3 && interval >= 7) {
    status = "REVIEW";
  }
  if (status === "REVIEW" && repetitions >= 5 && interval >= 21) {
    status = "MASTERED";
  }

  const nextReviewAt = new Date(Date.now() + interval * 24 * 60 * 60 * 1000);

  return {
    easeFactor,
    interval,
    repetitions,
    status,
    nextReviewAt,
  };
}

/**
 * Calculate XP earned for a review.
 */
export function calculateXP(quality: number, combo: number): number {
  const baseXP = quality >= QUALITY.CORRECT ? 10 : 2;
  const comboMultiplier = Math.min(combo, 10) * 0.1; // up to 2x
  return Math.round(baseXP * (1 + comboMultiplier));
}

/**
 * Determine rating based on accuracy percentage.
 */
export function getRating(accuracy: number): {
  grade: string;
  label: string;
  color: string;
} {
  if (accuracy >= 99) return { grade: "SSS", label: "完美!", color: "text-yellow-400" };
  if (accuracy >= 97) return { grade: "SS", label: "太棒了!", color: "text-purple-400" };
  if (accuracy >= 90) return { grade: "S", label: "优秀!", color: "text-blue-400" };
  if (accuracy >= 75) return { grade: "A", label: "良好", color: "text-green-400" };
  if (accuracy >= 60) return { grade: "B", label: "加油", color: "text-orange-400" };
  return { grade: "C", label: "继续努力", color: "text-red-400" };
}

/**
 * Calculate level from total XP.
 * level = floor(sqrt(xp / 100)) + 1, max 20
 */
export function getLevel(xp: number): number {
  return Math.min(20, Math.floor(Math.sqrt(xp / 100)) + 1);
}

/**
 * Calculate XP needed for next level.
 */
export function xpForNextLevel(currentLevel: number): number {
  return Math.pow(currentLevel, 2) * 100;
}
