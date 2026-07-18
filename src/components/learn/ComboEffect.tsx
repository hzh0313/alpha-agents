"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ComboState } from "@/hooks/useCombo";

interface ComboEffectProps {
  combo: ComboState;
}

export function ComboEffect({ combo }: ComboEffectProps) {
  const effectConfig = {
    perfect: { text: "Perfect! ✨", color: "text-yellow-500" },
    amazing: { text: "Amazing! 🔥", color: "text-orange-500" },
    streak: { text: "Unstoppable! ⚡", color: "text-purple-500" },
    none: { text: "", color: "" },
  };

  const { text, color } = effectConfig[combo.effectType];

  return (
    <div className="relative">
      {/* Combo counter (always visible when > 0) */}
      <AnimatePresence>
        {combo.count > 0 && (
          <motion.div
            key="combo-counter"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="text-center"
          >
            <span className="text-sm font-medium text-gray-400">
              {combo.count}x 连击
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Effect popup */}
      <AnimatePresence>
        {combo.showEffect && combo.effectType !== "none" && (
          <motion.div
            key="combo-effect"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`mt-2 text-center text-2xl font-bold ${color}`}
          >
            {text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
