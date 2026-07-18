"use client";

import { useEffect, useState, useCallback } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { PageLoading } from "@/components/shared/LoadingSpinner";
import { EmptyState } from "@/components/shared/EmptyState";

const EBBINGHAUS_INTERVALS = [1, 2, 4, 7, 15]; // days for first 5 reviews; then +15 each time
const EBBINGHAUS_LABELS = ["第1次", "第2次", "第3次", "第4次", "第5次"];

function getEbbingLabel(rep: number) {
  if (rep < 5) return EBBINGHAUS_LABELS[rep];
  return `第${rep + 1}次`;
}
function getEbbingInterval(rep: number) {
  if (rep < 5) return EBBINGHAUS_INTERVALS[rep];
  return 15 * (rep - 3);
}

interface ErrorWord {
  progressId: string; sentenceId: string; english: string; chinese: string;
  phonetic: string | null; incorrectCount: number; correctCount: number;
  status: string; lastReviewAt: string | null; nextReviewAt: string; repetitions: number;
}

export default function ErrorBookPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [words, setWords] = useState<ErrorWord[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"all" | "due">("all");
  const [reviewMode, setReviewMode] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewTyped, setReviewTyped] = useState("");
  const [reviewDone, setReviewDone] = useState(false);
  const [reviewResult, setReviewResult] = useState<"correct" | "wrong" | null>(null);
  const [reviewStats, setReviewStats] = useState({ correct: 0, wrong: 0 });

  useEffect(() => { if (status === "unauthenticated") { router.push("/login"); return; } if (status !== "authenticated") return; loadWords(); }, [status]);

  const loadWords = async () => {
    try {
      const res = await fetch("/api/errorbook");
      if (res.ok) setWords(await res.json());
    } catch {} finally { setLoading(false); }
  };

  const dueWords = words.filter(w => new Date(w.nextReviewAt) <= new Date());
  const displayWords = tab === "all" ? words : dueWords;

  // ── Review ──
  const startReview = useCallback(() => {
    const list = tab === "due" ? dueWords : [...words].sort((a, b) => a.repetitions - b.repetitions);
    if (list.length === 0) return;
    setReviewMode(true); setReviewIdx(0); setReviewTyped(""); setReviewDone(false);
    setReviewResult(null); setReviewStats({ correct: 0, wrong: 0 });
  }, [words, tab, dueWords]);

  const cur = reviewMode ? (tab === "due" ? dueWords : words)[reviewIdx] : null;

  const handleReviewChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (reviewDone || !cur) return;
    const val = e.target.value;
    setReviewTyped(val);
    if (val.length === cur.english.length) {
      const ok = val.toLowerCase() === cur.english.toLowerCase();
      setReviewResult(ok ? "correct" : "wrong"); setReviewDone(true);
      setReviewStats(s => ({ correct: s.correct + (ok ? 1 : 0), wrong: s.wrong + (ok ? 0 : 1) }));
      fetch("/api/progress", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sentenceId: cur.sentenceId, quality: ok ? 5 : 2, isCorrect: ok }) }).catch(() => {});
    }
  }, [reviewDone, cur]);

  const nextReview = useCallback(() => {
    const list = tab === "due" ? dueWords : words;
    if (reviewIdx < list.length - 1) { setReviewIdx(i => i + 1); setReviewTyped(""); setReviewDone(false); setReviewResult(null); }
    else { setReviewMode(false); loadWords(); }
  }, [reviewIdx, words, dueWords, tab]);

  if (loading) return <PageLoading />;

  // ── Review UI ──
  if (reviewMode && cur) {
    const list = tab === "due" ? dueWords : words;
    return (
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text">艾宾浩斯复习</h2>
          <span className="text-sm text-text-muted">{reviewIdx + 1} / {list.length}</span>
        </div>
        <div className="mb-6 h-2 rounded-full bg-surface-alt overflow-hidden">
          <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${Math.round(((reviewIdx + 1) / list.length) * 100)}%` }} />
        </div>
        <div className="rounded-3xl border border-border bg-surface p-8 shadow-sm">
          <div className="mb-4 text-center">
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 px-3 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
              📖 {getEbbingLabel(cur.repetitions)}复习 · 间隔{getEbbingInterval(cur.repetitions)}天
            </span>
          </div>
          <p className="text-center text-2xl font-bold text-text mb-6">{cur.chinese}</p>
          <input type="text" value={reviewTyped} onChange={handleReviewChange} disabled={reviewDone}
            autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
            placeholder="输入对应的英文单词..."
            className={`w-full rounded-2xl border-2 px-6 py-4 text-center text-2xl font-mono outline-none transition-colors ${
              reviewDone ? (reviewResult === "correct" ? "border-success-border bg-success-bg text-success-text" : "border-danger-border bg-danger-bg text-danger-text")
              : "border-border bg-surface-input text-text focus:border-indigo-400"}`} />
          {reviewDone && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-center">
              {reviewResult === "wrong" && (
                <div className="rounded-2xl bg-danger-bg border border-danger-border p-4 mb-3">
                  <p className="text-sm text-danger-text mb-1">正确答案</p>
                  <p className="text-2xl font-bold text-success-text">{cur.english}</p>
                  {cur.phonetic && <p className="text-sm text-text-muted mt-1">{cur.phonetic}</p>}
                </div>
              )}
              <button onClick={nextReview} className="rounded-xl bg-indigo-600 px-8 py-3 text-base font-semibold text-white hover:bg-indigo-700 shadow-lg transition-all">
                {reviewIdx < list.length - 1 ? "下一词 →" : "完成复习 ✅"}
              </button>
            </motion.div>
          )}
        </div>
        <div className="mt-4 flex justify-center gap-6 text-sm">
          <span className="text-success-text">✅ {reviewStats.correct}</span>
          <span className="text-danger-text">❌ {reviewStats.wrong}</span>
        </div>
      </div>
    );
  }

  // ── List ──
  if (words.length === 0) {
    return (<div className="mx-auto max-w-2xl px-4 py-12"><EmptyState title="错题本为空" description="太棒了！继续学习吧！" action={{ label: "去学习", href: "/courses" }} /></div>);
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text">错题本</h1>
          <p className="text-sm text-text-secondary">{words.length} 个错词 · {dueWords.length} 个待复习</p>
        </div>
        <button onClick={startReview} className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 shadow-lg transition-all">
          📖 {tab === "due" ? "复习待办" : "全部复习"}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        {(["all", "due"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              tab === t ? "bg-brand text-white" : "bg-surface-alt text-text-secondary hover:bg-surface-hover"
            }`}>
            {t === "all" ? `全部错题 (${words.length})` : `待复习 (${dueWords.length})`}
          </button>
        ))}
      </div>

      {displayWords.length === 0 ? (
        <div className="py-12 text-center text-text-muted">{tab === "due" ? "暂无待复习单词" : "暂无错词"}</div>
      ) : (
        <div className="space-y-2">
          {displayWords.map((w, idx) => (
            <motion.div key={w.sentenceId} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.02 }}
              className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4">
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-text truncate">{w.english}</p>
                <p className="text-sm text-text-secondary truncate">{w.chinese}</p>
                {w.phonetic && <p className="text-xs text-text-muted font-mono">{w.phonetic}</p>}
              </div>
              <div className="flex items-center gap-3 text-xs shrink-0">
                <span className="text-danger-text">❌ {w.incorrectCount}</span>
                <span className="text-success-text">✅ {w.correctCount}</span>
                <span className="rounded-full bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 text-indigo-600 dark:text-indigo-400 font-medium">
                  {getEbbingLabel(Math.min(w.repetitions, 5))}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
