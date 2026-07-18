"use client";

import { useState, useCallback, useRef } from "react";

export interface ComboState {
  count: number;
  maxCombo: number;
  showEffect: boolean;
  effectType: "none" | "perfect" | "amazing" | "streak";
}

/**
 * Hook for managing combo/streak state during learning.
 */
export function useCombo() {
  const [combo, setCombo] = useState<ComboState>({
    count: 0,
    maxCombo: 0,
    showEffect: false,
    effectType: "none",
  });
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const incrementCombo = useCallback(() => {
    setCombo((prev) => {
      const newCount = prev.count + 1;
      let effectType: ComboState["effectType"] = "none";

      if (newCount >= 10) effectType = "streak";
      else if (newCount >= 7) effectType = "amazing";
      else if (newCount >= 3) effectType = "perfect";

      return {
        count: newCount,
        maxCombo: Math.max(prev.maxCombo, newCount),
        showEffect: effectType !== "none",
        effectType,
      };
    });

    // Hide effect after 1.5s
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCombo((prev) => ({ ...prev, showEffect: false }));
    }, 1500);
  }, []);

  const resetCombo = useCallback(() => {
    setCombo((prev) => ({
      count: 0,
      maxCombo: prev.maxCombo,
      showEffect: false,
      effectType: "none",
    }));
  }, []);

  const getComboMultiplier = useCallback(() => {
    return Math.min(combo.count, 10) * 0.1; // up to 2x at 20+ combo
  }, [combo.count]);

  return {
    combo,
    incrementCombo,
    resetCombo,
    getComboMultiplier,
  };
}
