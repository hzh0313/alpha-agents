"use client";

import { create } from "zustand";

export type LearnMode = "flashcard" | "sentence-builder" | "translation" | "dictation";

export interface SentenceData {
  id: string;
  english: string;
  chinese: string;
  phonetic?: string | null;
  phoneticUs?: string | null;
  syllables?: string | null;
  wordData?: any;
  chunks: string[] | null;
  difficulty: number;
  sortOrder: number;
}

interface LearnState {
  // Current learning session
  chapterId: string | null;
  chapterTitle: string | null;
  sentences: SentenceData[];
  currentIndex: number;
  mode: LearnMode;

  // Session stats
  correctCount: number;
  incorrectCount: number;
  startTime: number | null;

  // UI state
  isComplete: boolean;
  showResult: boolean;

  // Actions
  setChapter: (id: string, title: string, sentences: SentenceData[]) => void;
  setMode: (mode: LearnMode) => void;
  nextSentence: () => void;
  recordAnswer: (isCorrect: boolean) => void;
  completeSession: () => void;
  resetSession: () => void;

  // Getters
  currentSentence: () => SentenceData | null;
  progress: () => { current: number; total: number; percentage: number };
  sessionAccuracy: () => number;
  sessionDuration: () => number; // seconds
}

export const useLearnStore = create<LearnState>((set, get) => ({
  chapterId: null,
  chapterTitle: null,
  sentences: [],
  currentIndex: 0,
  mode: "flashcard",

  correctCount: 0,
  incorrectCount: 0,
  startTime: null,

  isComplete: false,
  showResult: false,

  setChapter: (id, title, sentences) =>
    set({
      chapterId: id,
      chapterTitle: title,
      sentences,
      currentIndex: 0,
      correctCount: 0,
      incorrectCount: 0,
      startTime: Date.now(),
      isComplete: false,
      showResult: false,
    }),

  setMode: (mode) => set({ mode }),

  nextSentence: () => {
    const { currentIndex, sentences } = get();
    if (currentIndex < sentences.length - 1) {
      set({ currentIndex: currentIndex + 1 });
    } else {
      set({ isComplete: true, showResult: true });
    }
  },

  recordAnswer: (isCorrect) => {
    if (isCorrect) {
      set((s) => ({ correctCount: s.correctCount + 1 }));
    } else {
      set((s) => ({ incorrectCount: s.incorrectCount + 1 }));
    }
  },

  completeSession: () => set({ isComplete: true, showResult: true }),

  resetSession: () =>
    set({
      chapterId: null,
      chapterTitle: null,
      sentences: [],
      currentIndex: 0,
      correctCount: 0,
      incorrectCount: 0,
      startTime: null,
      isComplete: false,
      showResult: false,
    }),

  currentSentence: () => {
    const { sentences, currentIndex } = get();
    return sentences[currentIndex] || null;
  },

  progress: () => {
    const { currentIndex, sentences } = get();
    const total = sentences.length;
    const current = Math.min(currentIndex + 1, total);
    return {
      current,
      total,
      percentage: total > 0 ? Math.round((current / total) * 100) : 0,
    };
  },

  sessionAccuracy: () => {
    const { correctCount, incorrectCount } = get();
    const total = correctCount + incorrectCount;
    return total > 0 ? Math.round((correctCount / total) * 100) : 0;
  },

  sessionDuration: () => {
    const { startTime } = get();
    if (!startTime) return 0;
    return Math.floor((Date.now() - startTime) / 1000);
  },
}));
