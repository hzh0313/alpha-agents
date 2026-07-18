"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageLoading } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";
import { showToast } from "@/components/shared/Toast";

interface ReviewItem {
  sentenceId: string; english: string; chinese: string; phonetic: string | null;
  phoneticUs: string | null; syllables: string | null;
  wordData: any;
}
type DetailMode = "know" | "unsure" | "unknown" | null;

export default function ReviewPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [idx, setIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [detailMode, setDetailMode] = useState<DetailMode>(null);
  const [addedToBook, setAddedToBook] = useState<Set<string>>(new Set());
  const batchRef = useRef(0);
  const autoAddedRef = useRef(false);

  const loadBatch = useCallback(async () => {
    try { const r = await fetch("/api/review/random"); if (r.ok) { const d = await r.json(); if (d.items?.length > 0) { setItems(d.items); setIdx(0); setDetailMode(null); batchRef.current += 1; autoAddedRef.current = false; } else setItems([]); } } catch {} finally { setLoading(false); }
  }, []);
  useEffect(() => { if (status === "unauthenticated") { router.push("/login"); return; } if (status !== "authenticated") return; loadBatch(); }, [status]);

  const cur = items[idx] as ReviewItem | undefined;

  const speak = useCallback((word: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word); u.lang = "en-US"; u.rate = 0.85; u.volume = 1.0;
    window.speechSynthesis.speak(u);
  }, []);

  const addToBook = useCallback(async () => {
    if (!cur || !session?.user || addedToBook.has(cur.sentenceId)) return;
    try { await fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ sentenceId: cur.sentenceId, quality: 1, isCorrect: false }) }); setAddedToBook(prev => new Set(prev).add(cur.sentenceId)); } catch {}
  }, [cur, session, addedToBook]);

  const nextCard = useCallback(() => { autoAddedRef.current = false; if (idx < items.length - 1) { setIdx(i => i + 1); setDetailMode(null); } else { setItems([]); setIdx(0); loadBatch(); } }, [idx, items.length]);

  const handleKnow = () => setDetailMode("know");
  const handleUnsure = () => setDetailMode("unsure");
  const handleUnknown = async () => { await addToBook(); autoAddedRef.current = true; setDetailMode("unknown"); };
  const handleDetailWrong = async () => { await addToBook(); showToast("✅ 已加入错题本"); nextCard(); };
  const handleDetailNext = () => nextCard();

  if (loading) return <PageLoading />;
  if (items.length === 0) return <div className="mx-auto max-w-2xl px-4 py-12"><EmptyState title="你还没有学过的单词" description="先去课程里学习吧！" action={{ label: "去学习", href: "/courses" }} /></div>;
  if (!cur) return null;

  const wd = cur.wordData || {};
  const meanings = wd.meanings || [];
  const mainMeaning = meanings[0] || {};
  const examples: { en: string; zh: string }[] = wd.examples || (mainMeaning.example ? [{ en: mainMeaning.example, zh: mainMeaning.exampleTranslation || "" }] : []);
  const collocations: string[] = (mainMeaning.collocations || []).slice(0, 6);
  const hasAutoAdded = detailMode === "unknown" && autoAddedRef.current;

  // ── Card ──
  return (
    <div className="mx-auto w-full max-w-[480px] px-4 py-8">
      {/* Progress */}
      <div className="mb-6 flex items-center justify-between text-sm text-text-muted">
        <span>复习 · 第 {batchRef.current} 组</span>
        <span>第 {idx + 1}/{items.length} 个</span>
      </div>

      {/* ── Detail Card (shown for all three buttons) ── */}
      {detailMode ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="rounded-[24px] border border-border bg-surface shadow-lg flex flex-col" style={{ padding: "48px 32px", minHeight: 500 }}>
          {/* Auto-added hint */}
          {hasAutoAdded && (
            <div className="mb-4 -mt-3 rounded-xl bg-danger-bg border border-danger-border px-4 py-2 text-center">
              <p className="text-sm font-medium text-danger-text">📌 已加入错题本</p>
            </div>
          )}

          {/* Word */}
          <h1 className="text-center text-4xl font-extrabold text-text mb-1">{cur.english}</h1>
          {cur.syllables && <p className="text-center text-base font-mono text-accent mb-2">{cur.syllables}</p>}

          {/* Phonetic + speak button */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="text-base font-mono text-text-muted">{cur.phonetic || ""}</span>
            <button onClick={() => speak(cur.english)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white hover:bg-accent-hover hover:scale-110 active:scale-95 transition-all shrink-0">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M6.5 8.8l4.7-3.5a.5.5 0 01.8.4v12.6a.5.5 0 01-.8.4L6.5 15.2H3.5a1 1 0 01-1-1v-4.4a1 1 0 011-1h3z" /></svg>
            </button>
          </div>

          {/* Meaning */}
          <div className="rounded-2xl bg-surface-alt p-4 mb-4">
            <p className="text-xs text-text-muted mb-1">{mainMeaning.partOfSpeech || ""}</p>
            <p className="text-xl font-bold text-text">{cur.chinese}</p>
          </div>

          {/* Examples */}
          <div className="rounded-2xl bg-surface-alt p-4 mb-4 flex-1">
            <p className="text-xs text-text-muted mb-2">例句</p>
            {examples.length > 0 ? examples.map((ex, ei) => (
              <div key={ei} className={ei > 0 ? "mt-4 pt-4 border-t border-border" : ""}>
                <p className="text-sm text-text-secondary italic leading-relaxed">"{(ex as any).en || (ex as any).english}"</p>
                <p className="text-xs text-text-muted mt-1">{(ex as any).zh || (ex as any).chinese}</p>
              </div>
            )) : <p className="text-sm text-text-muted py-2">暂无例句</p>}
          </div>

          {/* Collocation tags */}
          {collocations.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-6">
              {collocations.map((c, ci) => (
                <span key={ci} className="rounded-full bg-accent-light px-3 py-1 text-xs font-medium text-accent-hover">▸ {c}</span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 mt-auto">
            {detailMode !== "unknown" ? (
              <button onClick={handleDetailWrong} className="flex-1 rounded-xl border-2 border-danger-border bg-danger-bg py-3 text-sm font-semibold text-danger-text hover:opacity-80 transition-opacity">记错了</button>
            ) : (
              <div className="flex-1 rounded-xl border border-border bg-surface-alt py-3 text-center text-sm text-text-muted">已加入错题本</div>
            )}
            <button onClick={handleDetailNext} className="flex-1 rounded-xl bg-brand py-3 text-sm font-semibold text-white hover:bg-brand-hover shadow-lg transition-all">下一词</button>
          </div>
        </motion.div>
      ) : (
        /* ── Main Card ── */
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="rounded-[24px] border border-border bg-surface shadow-sm text-center flex flex-col items-center justify-center"
          style={{ padding: "48px 32px", minHeight: 380 }}>
          <h1 className="text-4xl font-extrabold text-text mb-3">{cur.english}</h1>
          {cur.syllables && <p className="text-base font-mono text-accent mb-3">{cur.syllables}</p>}
          <button onClick={() => speak(cur.english)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-md hover:bg-accent-hover hover:scale-110 active:scale-95 transition-all">
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M6.5 8.8l4.7-3.5a.5.5 0 01.8.4v12.6a.5.5 0 01-.8.4L6.5 15.2H3.5a1 1 0 01-1-1v-4.4a1 1 0 011-1h3z" /></svg>
          </button>
          {cur.phonetic && <p className="mt-3 text-base font-mono text-text-muted">{cur.phonetic}</p>}
        </motion.div>
      )}

      {/* Three buttons (main view only) */}
      {!detailMode && (
        <div className="mt-6 grid grid-cols-3 gap-3">
          <button onClick={handleUnknown} className="rounded-2xl border-2 border-danger-border bg-danger-bg py-4 text-base font-bold text-danger-text hover:opacity-80 transition-opacity">不认识</button>
          <button onClick={handleUnsure} className="rounded-2xl border-2 border-accent bg-accent-light py-4 text-base font-bold text-accent hover:opacity-80 transition-opacity">模糊</button>
          <button onClick={handleKnow} className="rounded-2xl bg-success-bg border-2 border-success-border py-4 text-base font-bold text-success-text hover:opacity-80 transition-opacity">认识</button>
        </div>
      )}
    </div>
  );
}
