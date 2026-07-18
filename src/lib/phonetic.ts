/**
 * Get the best available phonetic transcription for a word.
 * Priority: US phonetic > UK phonetic > any phonetic > null
 */
export function getPhonetic(wordData: {
  phonetic?: string | null;
  phoneticUs?: string | null;
}, accent: "us" | "uk" = "us"): string | null {
  if (accent === "us" && wordData.phoneticUs) return wordData.phoneticUs;
  if (wordData.phonetic) return wordData.phonetic;
  if (wordData.phoneticUs) return wordData.phoneticUs;
  return null;
}

/**
 * Format phonetic for display. Returns "暂无音标" if no data.
 */
export function formatPhonetic(phonetic: string | null): string {
  return phonetic || "暂无音标";
}
