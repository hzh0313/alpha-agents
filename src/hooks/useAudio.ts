"use client";

import { useCallback, useRef } from "react";

/**
 * Hook for playing audio using Web Speech API for TTS.
 */
export function useAudio() {
  const isPlayingRef = useRef(false);

  const play = useCallback(async (text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) {
      return;
    }

    // Cancel ongoing speech
    window.speechSynthesis.cancel();
    isPlayingRef.current = false;

    return new Promise<void>((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      utterance.rate = 0.85;
      utterance.pitch = 1;
      utterance.volume = 1;

      // Try to find a good English voice
      const voices = window.speechSynthesis.getVoices();
      const englishVoice =
        voices.find((v) => v.lang.startsWith("en") && v.name.includes("Google")) ||
        voices.find((v) => v.lang.startsWith("en"));
      if (englishVoice) {
        utterance.voice = englishVoice;
      }

      isPlayingRef.current = true;
      utterance.onend = () => {
        isPlayingRef.current = false;
        resolve();
      };
      utterance.onerror = () => {
        isPlayingRef.current = false;
        resolve();
      };

      window.speechSynthesis.speak(utterance);
    });
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      isPlayingRef.current = false;
    }
  }, []);

  return { play, stop, isPlaying: isPlayingRef.current };
}
