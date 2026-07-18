"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface WordChipProps {
  word: string;
  selected?: boolean;
  disabled?: boolean;
  isCorrect?: boolean;
  isWrong?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
}

export function WordChip({
  word,
  selected = false,
  disabled = false,
  isCorrect = false,
  isWrong = false,
  onClick,
  onRemove,
}: WordChipProps) {
  return (
    <motion.button
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: 1,
        scale: 1,
        backgroundColor: isCorrect
          ? "rgb(167, 243, 208)"
          : isWrong
          ? "rgb(252, 165, 165)"
          : selected
          ? "rgb(209, 250, 229)"
          : "rgb(243, 244, 246)",
      }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      onClick={selected ? onRemove : onClick}
      disabled={disabled}
      className={cn(
        "rounded-lg px-4 py-2 text-sm font-medium transition-colors select-none",
        "border-2",
        isCorrect && "border-emerald-400 text-emerald-800",
        isWrong && "border-red-400 text-red-800",
        selected && !isCorrect && !isWrong && "border-emerald-300 text-emerald-700",
        !selected && !isCorrect && !isWrong && "border-border text-text hover:border-emerald-300 hover:text-emerald-600",
        disabled && "cursor-not-allowed opacity-50"
      )}
    >
      {word}
      {selected && !isCorrect && !isWrong && (
        <span className="ml-1 text-emerald-400">×</span>
      )}
    </motion.button>
  );
}
