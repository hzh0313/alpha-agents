"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { showToast } from "@/components/shared/Toast";

// ── 音效 ──
let actx: AudioContext | null = null;
function ctx(): AudioContext { if (!actx) { actx = new AudioContext(); actx.resume(); } else if (actx.state === "suspended") { actx.resume(); } return actx; }
function pk() { try { const c=ctx(),n=c.currentTime,b=c.createBuffer(1,Math.floor(c.sampleRate*.04),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(d.length*.2));const s=c.createBufferSource();s.buffer=b;const g=c.createGain();g.gain.setValueAtTime(.2,n);g.gain.exponentialRampToValueAtTime(.001,n+.03);s.connect(g);g.connect(c.destination);s.start(n);s.stop(n+.04);const o=c.createOscillator(),og=c.createGain();o.type="triangle";o.frequency.setValueAtTime(2400,n);o.frequency.exponentialRampToValueAtTime(600,n+.04);og.gain.setValueAtTime(.1,n);og.gain.exponentialRampToValueAtTime(.001,n+.04);o.connect(og);og.connect(c.destination);o.start(n);o.stop(n+.04) } catch{} }
function pw() { try { const c=ctx(),n=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type="sawtooth";o.frequency.setValueAtTime(150,n);o.frequency.exponentialRampToValueAtTime(50,n+.25);g.gain.setValueAtTime(.08,n);g.gain.exponentialRampToValueAtTime(.001,n+.25);o.connect(g);g.connect(c.destination);o.start(n);o.stop(n+.25) } catch{} }
function pd() { try { const c=ctx(),n=c.currentTime;[800,1200,1600].forEach((f,i)=>{const o=c.createOscillator(),g=c.createGain();o.type="triangle";const t=n+i*.07;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.08)}) } catch{} }

interface Props {
  english: string; chinese: string;
  onSubmit: (isCorrect: boolean) => void; onNext: () => void; disabled?: boolean;
}

export function DictationInput({ english, chinese, onSubmit, onNext, disabled = false }: Props) {
  const [typed, setTyped] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [playCount, setPlayCount] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const errorSubmittedRef = useRef(false);

  const word = english.trim();
  const chars = word.split("");

  useEffect(() => {
    setTyped(""); setSubmitted(false); setIsCorrect(false);
    setPlayCount(0); setShowHint(false); errorSubmittedRef.current = false;
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [word]);

  useEffect(() => { speak(); }, [word]);

  const speak = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word); u.lang = "en-US"; u.rate = 0.85; u.volume = 1.0;
    const go = () => {
      const voices = window.speechSynthesis.getVoices();
      const v = voices.find(x => x.lang.startsWith("en-US"));
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    };
    if (window.speechSynthesis.getVoices().length) go();
    else window.speechSynthesis.onvoiceschanged = go;
    setPlayCount(c => c + 1);
  }, [word]);

  const handleSubmit = useCallback(() => {
    if (submitted || disabled || !typed.trim()) return;
    const ok = typed.trim().toLowerCase() === word.toLowerCase();
    setIsCorrect(ok);
    setSubmitted(true);
    if (ok) {
      pd(); onSubmit(true);
    } else {
      pw();
      if (!errorSubmittedRef.current) {
        errorSubmittedRef.current = true;
        onSubmit(false);
        showToast("❌ 错误，已加入错题本");
      }
    }
  }, [submitted, disabled, typed, word, onSubmit]);

  const handleNext = useCallback(() => {
    if (isCorrect) {
      onNext();
    } else {
      // Wrong — clear and retry
      setTyped(""); setSubmitted(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isCorrect, onNext]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (!submitted && e.key === "Enter") { e.preventDefault(); handleSubmit(); }
    else if (submitted && e.key === "Enter") { e.preventDefault(); handleNext(); }
  }, [submitted, handleSubmit, handleNext]);

  const renderUnderlines = () => (
    <span className="font-mono text-5xl md:text-7xl font-bold tracking-[0.15em] leading-relaxed select-none">
      {chars.map((_, i) => (
        <span key={i} className={`inline-block min-w-[0.7ch] text-center border-b-[3px] pb-1 mx-[0.5px] transition-colors border-word-underline text-transparent`}>
          {"_"}
        </span>
      ))}
    </span>
  );

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-5 text-xs text-text-muted">
        <span>已播 {playCount} 次</span>
      </div>

      <button onClick={speak}
        className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-brand-light text-brand hover:bg-success-bg transition-colors shadow-lg">
        <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6.5 8.8l4.7-3.5a.5.5 0 01.8.4v12.6a.5.5 0 01-.8.4L6.5 15.2H3.5a1 1 0 01-1-1v-4.4a1 1 0 011-1h3z" /></svg>
      </button>
      <p className="text-sm text-text-muted">点击播放 · 可重复听</p>

      <div className="text-center">{renderUnderlines()}</div>

      {(playCount >= 3 || showHint) && !submitted && (
        <div className="text-center">
          <button onClick={() => setShowHint(v => !v)} className="text-sm text-text-muted hover:text-text-secondary underline">
            {showHint ? "隐藏提示" : "显示中文提示"}
          </button>
          {showHint && <p className="mt-1 text-lg text-text-secondary">{chinese}</p>}
        </div>
      )}

      {/* Input + Confirm */}
      <div className="w-full max-w-lg flex gap-2">
        <input ref={inputRef} type="text" value={typed}
          onChange={(e) => !submitted && setTyped(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={submitted}
          autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
          className={`flex-1 rounded-2xl border-2 px-5 py-4 text-center font-mono text-2xl tracking-[0.15em] outline-none transition-colors ${
            submitted
              ? isCorrect ? "border-success-border bg-success-bg text-success-text" : "border-danger-border bg-danger-bg text-danger-text"
              : "border-border bg-surface-input text-text focus:border-brand"
          }`}
          placeholder="输入听到的内容..."
        />
        {!submitted ? (
          <button onClick={handleSubmit} disabled={!typed.trim()}
            className="rounded-2xl bg-brand px-6 py-4 text-base font-semibold text-white hover:bg-brand-hover transition-all disabled:opacity-40">
            确认
          </button>
        ) : (
          <button onClick={handleNext}
            className="rounded-2xl bg-brand px-6 py-4 text-base font-semibold text-white hover:bg-brand-hover shadow-lg transition-all">
            {isCorrect ? "下一词 →" : "重新输入"}
          </button>
        )}
      </div>

      <AnimatePresence>
        {submitted && !isCorrect && (
          <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="text-center">
            <p className="text-sm font-medium text-danger-text">❌ 错误，请重新输入</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
