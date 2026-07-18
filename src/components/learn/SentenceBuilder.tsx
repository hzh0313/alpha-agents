"use client";

import { useState, useCallback, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WordChip } from "./WordChip";
import { shuffle } from "@/lib/utils";
import { useAudio } from "@/hooks/useAudio";

interface SentenceBuilderProps {
  english: string;
  chinese: string;
  chunks?: string[] | null;
  onSubmit: (isCorrect: boolean) => void;
  onNext: () => void;
  disabled?: boolean;
}

export function SentenceBuilder({
  english,
  chinese,
  chunks,
  onSubmit,
  onNext,
  disabled = false,
}: SentenceBuilderProps) {
  // Split the English sentence into words (or use chunks)
  const words = useMemo(() => {
    if (chunks && chunks.length > 0) return chunks;
    return english.split(/\s+/);
  }, [english, chunks]);

  const [availableWords, setAvailableWords] = useState<string[]>(() => shuffle(words));
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const { play: playAudio } = useAudio();

  const resetState = useCallback(() => {
    setAvailableWords(shuffle(words));
    setSelectedWords([]);
    setHasSubmitted(false);
    setIsCorrect(false);
    setShowAnswer(false);
  }, [words]);

  const handleSelectWord = useCallback(
    (word: string) => {
      if (hasSubmitted || disabled) return;
      setAvailableWords((prev) => {
        const idx = prev.indexOf(word);
        if (idx === -1) return prev;
        const next = [...prev];
        next.splice(idx, 1);
        return next;
      });
      setSelectedWords((prev) => [...prev, word]);
    },
    [hasSubmitted, disabled]
  );

  const handleRemoveWord = useCallback(
    (word: string) => {
      if (hasSubmitted || disabled) return;
      setSelectedWords((prev) => {
        const idx = prev.lastIndexOf(word);
        if (idx === -1) return prev;
        const next = [...prev];
        next.splice(idx, 1);
        return next;
      });
      setAvailableWords((prev) => [...prev, word]);
    },
    [hasSubmitted, disabled]
  );

  const handleSubmit = useCallback(() => {
    if (hasSubmitted || disabled) return;
    const userAnswer = selectedWords.join(" ");
    const correctAnswer = english.trim();
    const isAnswerCorrect =
      userAnswer.toLowerCase() === correctAnswer.toLowerCase();

    setIsCorrect(isAnswerCorrect);
    setHasSubmitted(true);
    onSubmit(isAnswerCorrect);

    if (!isAnswerCorrect) {
      setShowAnswer(true);
    }
  }, [selectedWords, english, hasSubmitted, disabled, onSubmit]);

  const handleNext = useCallback(() => {
    resetState();
    onNext();
  }, [resetState, onNext]);

  const handlePlay = useCallback(() => {
    playAudio(english);
  }, [playAudio, english]);

  return (
    <div className="space-y-6">
      {/* Chinese prompt */}
      <div className="text-center">
        <p className="text-lg text-gray-500">请将下列单词排列成正确的句子：</p>
        <p className="mt-3 text-2xl font-bold text-gray-800">{chinese}</p>
      </div>

      {/* Audio button */}
      <div className="text-center">
        <button
          onClick={handlePlay}
          className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-text-secondary transition-colors hover:bg-gray-50"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6.5 8.8l4.7-3.5a.5.5 0 01.8.4v12.6a.5.5 0 01-.8.4L6.5 15.2H3.5a1 1 0 01-1-1v-4.4a1 1 0 011-1h3z" />
          </svg>
          播放音频
        </button>
      </div>

      {/* Selected words area (answer slot) */}
      <div className="min-h-[60px] rounded-xl border-2 border-dashed border-emerald-200 bg-emerald-50/50 p-4">
        <AnimatePresence mode="popLayout">
          {selectedWords.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {selectedWords.map((word, idx) => (
                <WordChip
                  key={`${word}-${idx}`}
                  word={word}
                  selected
                  isCorrect={hasSubmitted && isCorrect}
                  isWrong={hasSubmitted && !isCorrect}
                  disabled={hasSubmitted}
                  onRemove={() => handleRemoveWord(word)}
                />
              ))}
            </div>
          ) : (
            <p className="text-center text-sm text-gray-400">
              点击下方单词，按顺序排列
            </p>
          )}
        </AnimatePresence>
      </div>

      {/* Available words */}
      <div className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {availableWords.map((word, idx) => (
            <WordChip
              key={`${word}-${idx}`}
              word={word}
              onClick={() => handleSelectWord(word)}
              disabled={hasSubmitted}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Correct answer (shown when wrong) */}
      {showAnswer && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-lg bg-red-50 p-4 text-center"
        >
          <p className="text-sm text-red-600">正确答案：</p>
          <p className="mt-1 text-lg font-medium text-red-700">{english}</p>
        </motion.div>
      )}

      {/* Action buttons */}
      <div className="flex justify-center gap-3">
        {!hasSubmitted ? (
          <button
            onClick={handleSubmit}
            disabled={selectedWords.length === 0 || disabled}
            className="rounded-lg bg-emerald-600 px-8 py-3 font-medium text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            提交 (Enter ↵)
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="rounded-lg bg-emerald-600 px-8 py-3 font-medium text-white transition-colors hover:bg-emerald-700"
          >
            下一句 (→)
          </button>
        )}
      </div>
    </div>
  );
}
