"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { SentenceBuilder } from "@/components/learn/SentenceBuilder";
import { TranslationInput } from "@/components/learn/TranslationInput";
import { DictationInput } from "@/components/learn/DictationInput";
import { Flashcard } from "@/components/learn/Flashcard";
import { ProgressBar } from "@/components/learn/ProgressBar";
import { showToast } from "@/components/shared/Toast";
import { PageLoading } from "@/components/shared/LoadingSpinner";
import { useKeyboard } from "@/hooks/useKeyboard";
import { motion, AnimatePresence } from "framer-motion";

type Stage = "flashcard" | "translation" | "dictation";
const STAGE_CYCLE: Stage[] = ["flashcard", "translation", "dictation"];
const STAGE_META: Record<Stage, { label: string; icon: string; desc: string }> = {
  flashcard: { label: "单词卡", icon: "🃏", desc: "看单词跟打拼写" },
  translation: { label: "中译英", icon: "🔄", desc: "看中文写出英文" },
  dictation: { label: "听写", icon: "🎧", desc: "听发音写出单词" },
};
function nextStage(s: Stage): Stage { return STAGE_CYCLE[(STAGE_CYCLE.indexOf(s) + 1) % 3]; }

interface SentenceData {
  id: string; english: string; chinese: string;
  phonetic?: string | null; phoneticUs?: string | null; syllables?: string | null;
  wordData?: any; chunks?: any; difficulty: number; sortOrder: number;
}

export default function LearnPage() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const router = useRouter();
  const { data: session } = useSession();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [courseName, setCourseName] = useState("");
  const [allWords, setAllWords] = useState<SentenceData[]>([]);

  const [stage, setStage] = useState<Stage>("flashcard");
  const [stageWords, setStageWords] = useState<SentenceData[]>([]);
  const [stageIndex, setStageIndex] = useState(0);
  const [stageWrong, setStageWrong] = useState<SentenceData[]>([]);
  const [stageCorrect, setStageCorrect] = useState(0);
  const [showTransition, setShowTransition] = useState(false);
  const [showConfirmSwitch, setShowConfirmSwitch] = useState<Stage | null>(null);

  const [xpTotal, setXpTotal] = useState(0);
  const [accent, setAccent] = useState<"us" | "uk">("us");
  const [showPhonetic, setShowPhonetic] = useState(false);

  // Group state with localStorage persistence
  const GROUP_SIZE = 20;
  const groups: SentenceData[][] = [];
  for (let i = 0; i < allWords.length; i += GROUP_SIZE) groups.push(allWords.slice(i, i + GROUP_SIZE));

  const [groupIndex, setGroupIndex] = useState(0);
  const persistedGroupKey = `learn-group-${chapterId}`;

  // Load chapter
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/chapters/${chapterId}/sentences`);
        if (!res.ok) throw new Error("加载失败");
        const data = await res.json();
        const words: SentenceData[] = data.sentences || [];
        if (words.length === 0) { setError("该章节没有内容"); return; }
        setAllWords(words);
        setCourseName(data.courseName || "词库");

        // Restore saved group, clamp to valid range
        const saved = localStorage.getItem(persistedGroupKey);
        const maxGroup = Math.floor((words.length - 1) / GROUP_SIZE);
        const gi = saved ? Math.min(Math.max(0, parseInt(saved)), maxGroup) : 0;
        setGroupIndex(gi);
        initStage("flashcard", words.slice(gi * GROUP_SIZE, gi * GROUP_SIZE + GROUP_SIZE));
      } catch { setError("加载失败"); }
      finally { setLoading(false); }
    }
    load();
  }, [chapterId]);

  const initStage = useCallback((s: Stage, words?: SentenceData[]) => {
    setStage(s); setStageWords(words || allWords); setStageIndex(0);
    setStageWrong([]); setStageCorrect(0); setShowTransition(false);
  }, [allWords]);

  const switchGroup = useCallback((gi: number) => {
    if (gi === groupIndex || gi < 0 || gi >= groups.length) return;
    setGroupIndex(gi);
    localStorage.setItem(persistedGroupKey, String(gi));
    initStage(stage, groups[gi]);
    showToast(`已切换到第 ${gi + 1} 组`);
  }, [groupIndex, groups, stage, initStage, persistedGroupKey]);

  const saveProgress = useCallback(async (sentenceId: string, isCorrect: boolean) => {
    if (!session?.user) return;
    try {
      const res = await fetch("/api/progress", { method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sentenceId, quality: isCorrect ? 5 : 1, isCorrect }) });
      if (res.ok) { const d = await res.json(); setXpTotal(p => p + d.xpEarned); }
    } catch {}
  }, [session]);

  const handleSubmit = useCallback(async (isCorrect: boolean) => {
    const cur = stageWords[stageIndex]; if (!cur) return;
    await saveProgress(cur.id, isCorrect);
    if (isCorrect) setStageCorrect(c => c + 1);
    else { setStageWrong(prev => [...prev, cur]); if (stage === "translation" || stage === "dictation") showToast("✅ 已加入错题本"); }
  }, [stageWords, stageIndex, saveProgress, stage]);

  const handleNext = useCallback(() => {
    if (stageIndex < stageWords.length - 1) setStageIndex(i => i + 1);
    else setShowTransition(true);
  }, [stageIndex, stageWords.length]);

  const advanceStage = useCallback(() => {
    setShowTransition(false);
    if (stage === "dictation" && stageWrong.length > 0) {
      setStageWords(stageWrong); setStageIndex(0); setStageWrong([]); setStageCorrect(0); return;
    }
    initStage(nextStage(stage), groups[groupIndex] || allWords);
  }, [stage, stageWrong, allWords, groupIndex, groups, initStage]);

  const requestSwitch = useCallback((target: Stage) => {
    if (target === stage) return;
    if (stageIndex > 0) setShowConfirmSwitch(target);
    else initStage(target, groups[groupIndex] || allWords);
  }, [stage, stageIndex, allWords, groupIndex, groups, initStage]);

  const confirmSwitch = useCallback(() => {
    if (showConfirmSwitch) { initStage(showConfirmSwitch, groups[groupIndex] || allWords); setShowConfirmSwitch(null); }
  }, [showConfirmSwitch, allWords, groupIndex, groups, initStage]);
  const cancelSwitch = useCallback(() => setShowConfirmSwitch(null), []);

  const continueThisMode = useCallback(() => {
    setShowTransition(false); initStage(stage, groups[groupIndex] || allWords);
  }, [stage, allWords, groupIndex, groups, initStage]);

  // Speak current word (Ctrl+Space or standalone handler)
  const speakCurrent = useCallback(() => {
    const cur = stageWords[stageIndex];
    if (!cur || typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(cur.english);
    u.lang = accent === "us" ? "en-US" : "en-GB"; u.rate = 0.85; u.volume = 1.0;
    window.speechSynthesis.speak(u);
  }, [stageWords, stageIndex, accent]);

  useKeyboard([
    { key: "ArrowRight", handler: () => { if (!showTransition && !showConfirmSwitch) handleNext(); } },
    { key: "Enter", handler: () => { if (!showTransition && !showConfirmSwitch) handleNext(); } },
    { key: "p", ctrl: true, handler: () => { if (!showTransition && !showConfirmSwitch) speakCurrent(); } },
  ]);

  if (loading) return <PageLoading />;
  if (error) return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="text-center"><p className="text-text-secondary">{error}</p>
        <button onClick={() => router.back()} className="mt-4 text-brand">返回</button></div>
    </div>
  );

  const cur = stageWords[stageIndex];
  const progress = { current: stageIndex + 1, total: stageWords.length,
    percentage: stageWords.length ? Math.round(((stageIndex + 1) / stageWords.length) * 100) : 0 };
  // ── Dialogs (confirm switch / transition) ──
  if (showConfirmSwitch) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-sm rounded-3xl bg-surface border border-border p-8 text-center shadow-xl">
          <p className="text-4xl mb-4">⚠️</p>
          <h2 className="text-xl font-bold text-text mb-2">切换模式？</h2>
          <p className="text-sm text-text-secondary mb-6">当前 {STAGE_META[stage].label} 模式已完成 {progress.current}/{progress.total}，切换后将丢失当前进度。</p>
          <div className="flex gap-3">
            <button onClick={cancelSwitch} className="flex-1 rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-text-secondary hover:bg-surface-alt transition-colors">取消</button>
            <button onClick={confirmSwitch} className="flex-1 rounded-xl bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-hover transition-colors">确定切换</button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (showTransition) {
    const wrongCount = stageWrong.length;
    const correctCount = stage === "flashcard" || stage === "translation" ? stageWords.length - wrongCount : stageCorrect;
    const next = nextStage(stage);
    const isDictRedo = stage === "dictation" && wrongCount > 0;
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md rounded-3xl bg-surface border border-border p-8 text-center shadow-xl">
          <p className="text-5xl mb-4">{stage === "dictation" && wrongCount === 0 ? "🎉" : "📝"}</p>
          <h2 className="text-2xl font-bold text-text mb-2">{STAGE_META[stage].label} 完成!</h2>
          <div className="flex justify-center gap-8 my-4">
            <div><p className="text-3xl font-bold text-success-text">{correctCount}</p><p className="text-xs text-text-muted">正确</p></div>
            <div><p className="text-3xl font-bold text-danger-text">{wrongCount}</p><p className="text-xs text-text-muted">错误</p></div>
          </div>
          <div className="flex flex-col gap-3">
            {isDictRedo ? (
              <button onClick={advanceStage} className="w-full rounded-xl bg-brand px-8 py-3.5 text-base font-semibold text-white hover:bg-brand-hover shadow-lg transition-all">重新听写 ({wrongCount}词)</button>
            ) : (
              <>
                <button onClick={advanceStage} className="w-full rounded-xl bg-accent px-8 py-3.5 text-base font-bold text-white hover:bg-accent-hover shadow-lg shadow-accent/30 transition-all">➡️ 进入下一模式 · {STAGE_META[next].label}</button>
                <button onClick={continueThisMode} className="w-full rounded-xl border-2 border-border px-8 py-3 text-sm font-medium text-text-secondary hover:border-brand hover:text-brand transition-all">📌 继续此模式</button>
                <button onClick={() => { setShowTransition(false); switchGroup(Math.min(groupIndex + 1, groups.length - 1)); }}
                  disabled={groupIndex >= groups.length - 1}
                  className="w-full rounded-xl border-2 border-accent px-8 py-3 text-sm font-semibold text-accent hover:bg-accent/5 transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                  📖 去往下一组
                </button>
              </>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // ── Learning UI ──
  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      {/* ── Info bar: course name + accent + progress ── */}
      <div className="mb-4 flex items-center gap-3 flex-wrap">
        <span className="rounded-lg bg-brand px-2.5 py-0.5 text-xs font-semibold text-white shrink-0">{courseName}</span>
        <div className="flex rounded-lg border border-border overflow-hidden text-xs font-medium shrink-0">
          <button onClick={() => setAccent("us")} className={`px-2.5 py-1 transition-colors ${accent === "us" ? "bg-accent text-white" : "bg-surface text-text-secondary"}`}>美音</button>
          <button onClick={() => setAccent("uk")} className={`px-2.5 py-1 transition-colors ${accent === "uk" ? "bg-accent text-white" : "bg-surface text-text-secondary"}`}>英音</button>
        </div>
        <span className="text-xs text-text-muted">{stageIndex + 1}/{stageWords.length}</span>
      </div>

      {/* Mode Selector */}
      <div className="mb-5 flex justify-center">
        <div className="inline-flex rounded-2xl border border-border bg-surface-alt p-1 gap-1">
          {STAGE_CYCLE.map((s) => (
            <button key={s} onClick={() => requestSwitch(s)}
              className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-medium transition-all ${s === stage ? "bg-surface text-text shadow-sm" : "text-text-muted hover:text-text-secondary hover:bg-surface/50"}`}>
              <span>{STAGE_META[s].icon}</span><span className="hidden sm:inline">{STAGE_META[s].label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-4"><ProgressBar current={progress.current} total={progress.total} percentage={progress.percentage} /></div>

      <p className="text-center text-xs text-text-muted mb-3">{STAGE_META[stage].desc}</p>

      {cur && (
        <>
          {stage === "flashcard" && <Flashcard key={cur.id + stage} english={cur.english} chinese={cur.chinese} phonetic={cur.phonetic} phoneticUs={cur.phoneticUs} syllables={cur.syllables} accent={accent} showPhonetic={showPhonetic} onTogglePhonetic={() => setShowPhonetic(v => !v)} onSubmit={handleSubmit} onNext={handleNext} />}
          {stage === "translation" && <TranslationInput key={cur.id + stage} english={cur.english} chinese={cur.chinese} phonetic={cur.phonetic} phoneticUs={cur.phoneticUs} syllables={cur.syllables} accent={accent} showPhonetic={showPhonetic} onTogglePhonetic={() => setShowPhonetic(v => !v)} onSubmit={handleSubmit} onNext={handleNext} />}
          {stage === "dictation" && <DictationInput key={cur.id + stage} english={cur.english} chinese={cur.chinese} onSubmit={handleSubmit} onNext={handleNext} />}
        </>
      )}

      {/* Keyboard shortcut hint */}
      <p className="mt-6 text-center text-[11px] text-text-muted opacity-50">
        Ctrl+P 发音 · Enter / → 下一词
      </p>
    </div>
  );
}
