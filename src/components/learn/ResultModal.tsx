"use client";

import { motion } from "framer-motion";
import { getRating } from "@/lib/fsrs";
import { formatDuration } from "@/lib/utils";

interface ResultModalProps {
  accuracy: number;
  correctCount: number;
  incorrectCount: number;
  duration: number; // seconds
  comboMax: number;
  xpEarned: number;
  onContinue: () => void;
  onReview?: () => void;
}

export function ResultModal({
  accuracy,
  correctCount,
  incorrectCount,
  duration,
  comboMax,
  xpEarned,
  onContinue,
  onReview,
}: ResultModalProps) {
  const rating = getRating(accuracy);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
        className="w-full max-w-md rounded-3xl bg-surface p-8 shadow-2xl"
      >
        {/* Grade */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
          >
            <span className={`text-7xl font-extrabold ${rating.color}`}>
              {rating.grade}
            </span>
          </motion.div>
          <p className={`mt-2 text-lg font-medium ${rating.color}`}>
            {rating.label}
          </p>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-surface-alt p-4 text-center">
            <p className="text-2xl font-bold text-gray-800">{accuracy}%</p>
            <p className="text-xs text-gray-500">正确率</p>
          </div>
          <div className="rounded-xl bg-surface-alt p-4 text-center">
            <p className="text-2xl font-bold text-gray-800">{formatDuration(duration)}</p>
            <p className="text-xs text-gray-500">用时</p>
          </div>
          <div className="rounded-xl bg-surface-alt p-4 text-center">
            <p className="text-2xl font-bold text-green-600">{correctCount}</p>
            <p className="text-xs text-gray-500">正确</p>
          </div>
          <div className="rounded-xl bg-surface-alt p-4 text-center">
            <p className="text-2xl font-bold text-red-500">{incorrectCount}</p>
            <p className="text-xs text-gray-500">错误</p>
          </div>
        </div>

        {/* Combo & XP */}
        <div className="mt-4 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3">
          <div>
            <p className="text-xs text-gray-500">最高连击</p>
            <p className="font-bold text-emerald-700">{comboMax}x</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">获得经验</p>
            <p className="font-bold text-emerald-700">+{xpEarned} XP</p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-3">
          <button
            onClick={onContinue}
            className="w-full rounded-xl bg-emerald-600 py-3.5 font-medium text-white transition-colors hover:bg-emerald-700"
          >
            继续学习
          </button>
          {onReview && incorrectCount > 0 && (
            <button
              onClick={onReview}
              className="w-full rounded-xl border-2 border-emerald-200 py-3.5 font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
            >
              复习错题
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
