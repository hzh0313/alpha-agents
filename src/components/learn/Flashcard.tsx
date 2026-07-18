"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getPhonetic, formatPhonetic } from "@/lib/phonetic";

// ── 打字机音效 ──
let actx: AudioContext | null = null;
function ctx(): AudioContext { if (!actx) { actx = new AudioContext(); actx.resume(); } else if (actx.state === "suspended") { actx.resume(); } return actx; }
function pk() { try { const c=ctx(),n=c.currentTime,b=c.createBuffer(1,Math.floor(c.sampleRate*.04),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(d.length*.2));const s=c.createBufferSource();s.buffer=b;const g=c.createGain();g.gain.setValueAtTime(.2,n);g.gain.exponentialRampToValueAtTime(.001,n+.03);s.connect(g);g.connect(c.destination);s.start(n);s.stop(n+.04);const o=c.createOscillator(),og=c.createGain();o.type="triangle";o.frequency.setValueAtTime(2400,n);o.frequency.exponentialRampToValueAtTime(600,n+.04);og.gain.setValueAtTime(.1,n);og.gain.exponentialRampToValueAtTime(.001,n+.04);o.connect(og);og.connect(c.destination);o.start(n);o.stop(n+.04) } catch{} }
function pw() { try { const c=ctx(),n=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type="sawtooth";o.frequency.setValueAtTime(150,n);o.frequency.exponentialRampToValueAtTime(50,n+.25);g.gain.setValueAtTime(.08,n);g.gain.exponentialRampToValueAtTime(.001,n+.25);o.connect(g);g.connect(c.destination);o.start(n);o.stop(n+.25) } catch{} }
function pd() { try { const c=ctx(),n=c.currentTime;[800,1200,1600].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.type="triangle";const t=n+i*.07;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.08)}) } catch{} }

interface Props {
  english: string; chinese: string; phonetic?: string | null; phoneticUs?: string | null;
  syllables?: string | null; accent: "us" | "uk";
  showPhonetic: boolean; onTogglePhonetic: () => void;
  onSubmit: (isCorrect: boolean) => void; onNext: () => void; disabled?: boolean;
}

export function Flashcard({ english, chinese, phonetic, phoneticUs, syllables, accent, showPhonetic, onTogglePhonetic, onSubmit, onNext, disabled = false }: Props) {
  const displayPhonetic = getPhonetic({ phonetic, phoneticUs }, accent);
  const [typed, setTyped] = useState("");
  const [wrongFlash, setWrongFlash] = useState(false);
  const [done, setDone] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrongRef = useRef(0);
  const word = english.trim();

  useEffect(() => {
    setTyped(""); setDone(false); setWrongFlash(false); wrongRef.current = 0;
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setTimeout(() => { inputRef.current?.focus(); }, 100);
    // Auto-speak on new word (Flashcard mode only)
    setTimeout(() => speak(), 300);
  }, [word]);

  const speak = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word);
    u.lang = accent === "us" ? "en-US" : "en-GB"; u.rate = 0.85; u.volume = 1.0;
    const go = () => {
      const voices = window.speechSynthesis.getVoices();
      const v = voices.find(x => x.lang.startsWith(accent === "us" ? "en-US" : "en-GB"));
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    };
    if (window.speechSynthesis.getVoices().length) go();
    else window.speechSynthesis.onvoiceschanged = go;
  }, [word, accent]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (done || disabled) return;
    const val = e.target.value;
    if (val.length <= typed.length) { setTyped(val); return; }
    const prefix = word.slice(0, val.length);
    if (val.toLowerCase() === prefix.toLowerCase()) {
      setTyped(val); pk();
      if (val.length === word.length) { setDone(true); onSubmit(true); pd(); speak(); }
    } else {
      e.target.value = typed; wrongRef.current += 1;
      setWrongFlash(true); pw(); setTimeout(() => setWrongFlash(false), 300);
    }
  }, [done, disabled, word, typed, onSubmit, speak]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (done && (e.key === "Enter" || e.key === "ArrowRight" || e.key === " ")) { e.preventDefault(); onNext(); }
  }, [done, onNext]);

  const pct = word.length ? Math.round((typed.length / word.length) * 100) : 0;

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Stats */}
      <div className="flex items-center gap-5 text-xs text-text-muted">
        <span>{pct}%</span><span>错误 {wrongRef.current}</span>
        <span>{accent === "us" ? "美式" : "英式"}</span>
      </div>

      {/* Word with underlines */}
      <motion.div
        animate={wrongFlash ? { x: [0, -6, 6, -3, 3, 0] } : {}}
        transition={{ duration: 0.25 }}
        className="text-center"
      >
        <span className="font-mono text-5xl md:text-7xl font-bold tracking-[0.15em] leading-relaxed select-none">
          {word.split("").map((ch, i) => {
            const t = typed[i];
            const isCurrent = i === typed.length;
            const color = t
              ? "text-word-typed border-word-typed"
              : isCurrent
              ? "text-word-current border-word-underline-current animate-pulse"
              : "text-word-pending border-word-underline";
            return (
              <span key={i} className={`inline-block min-w-[0.7ch] text-center border-b-[3px] pb-1 mx-[0.5px] transition-colors ${color}`}>
                {t || ch}
              </span>
            );
          })}
        </span>
      </motion.div>

      {/* Chinese */}
      <p className="text-lg md:text-xl text-text-secondary">{chinese}</p>

      {/* Syllables */}
      {syllables && (
        <p className="text-sm font-mono text-text-muted">{syllables}</p>
      )}

      {/* Phonetic toggle */}
      {/* Phonetic toggle — always visible */}
      <div className="flex items-center gap-2">
        <button onClick={onTogglePhonetic}
          className={`relative inline-flex h-6 w-10 items-center rounded-full transition-colors ${
            showPhonetic ? "bg-brand" : "bg-text-muted"
          }`}>
          <motion.span animate={{ x: showPhonetic ? 16 : 1 }}
            className="inline-block h-4 w-4 rounded-full bg-surface shadow-sm" />
        </button>
        <span className="text-xs text-text-muted">音标 ({accent === "us" ? "美" : "英"})</span>
        <AnimatePresence>
          {showPhonetic && (
            <motion.span initial={{ opacity: 0, x: -5 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
              className="text-sm font-mono text-info ml-2">
              {formatPhonetic(displayPhonetic)}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Speak button — fixed circular, brand-colored */}
      <button onClick={speak}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-md hover:bg-accent-hover hover:scale-110 active:scale-95 transition-all flex-shrink-0"
        aria-label="听发音">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6.5 8.8l4.7-3.5a.5.5 0 01.8.4v12.6a.5.5 0 01-.8.4L6.5 15.2H3.5a1 1 0 01-1-1v-4.4a1 1 0 011-1h3z" /></svg>
      </button>

      {/* Input */}
      <input
        ref={inputRef}
        type="text" value={typed} onChange={handleChange} onKeyDown={handleKeyDown}
        autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
        className={`w-full max-w-lg rounded-2xl border-2 px-6 py-4 text-center font-mono text-2xl tracking-[0.15em] outline-none transition-colors ${
          wrongFlash ? "border-danger-border bg-danger-bg" :
          done ? "border-success-border bg-success-bg text-success-text" :
          "border-border bg-surface-input text-text focus:border-brand"
        }`}
        placeholder="输入单词..."
      />

      {/* Done */}
      <AnimatePresence>
        {done && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <div className="rounded-2xl bg-success-bg border border-success-border px-8 py-4">
              <p className="text-3xl font-bold text-success-text mb-2">✅</p>
              <p className="text-sm text-text-secondary">错误 {wrongRef.current} 次</p>
            </div>
            <button onClick={onNext}
              className="mt-4 rounded-xl bg-brand px-8 py-3 text-base font-semibold text-white hover:bg-brand-hover shadow-lg transition-all">
              下一词 (Enter)
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
