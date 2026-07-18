"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { showToast } from "@/components/shared/Toast";
import { getPhonetic, formatPhonetic } from "@/lib/phonetic";

// ── 音效 ──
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

export function TranslationInput({ english, chinese, phonetic, phoneticUs, syllables, accent, showPhonetic, onTogglePhonetic, onSubmit, onNext, disabled = false }: Props) {
  const displayPhonetic = getPhonetic({ phonetic, phoneticUs }, accent);
  const [typed, setTyped] = useState("");
  const [wrongFlash, setWrongFlash] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const errorAddedRef = useRef(false);

  const word = english.trim();
  const chars = word.split("");

  useEffect(() => {
    setTyped(""); setWrongFlash(false); errorAddedRef.current = false;
    if (typeof window !== "undefined" && window.speechSynthesis) window.speechSynthesis.cancel();
    setTimeout(() => inputRef.current?.focus(), 100);
  }, [word]);

  const speak = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(word); u.lang = accent === "us" ? "en-US" : "en-GB"; u.rate = 0.85; u.volume = 1.0;
    const go = () => {
      const voices = window.speechSynthesis.getVoices();
      const v = voices.find(x => x.lang.startsWith(accent === "us" ? "en-US" : "en-GB"));
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    };
    if (window.speechSynthesis.getVoices().length) go();
    else window.speechSynthesis.onvoiceschanged = go;
  }, [word, accent]);

  // Real-time check on every keystroke
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;
    const val = e.target.value;

    // Backspace — always allow
    if (val.length <= typed.length) { setTyped(val); return; }

    // Check if val matches the word prefix (case-insensitive)
    const prefix = word.slice(0, val.length);
    if (val.toLowerCase() === prefix.toLowerCase()) {
      setTyped(val);
      pk();
      // Complete?
      if (val.length === word.length) {
        pd(); speak(); onSubmit(true);
        setTimeout(() => onNext(), 300);
      }
    } else {
      // Wrong char — clear input, flash, add to error book once
      setTyped("");
      e.target.value = "";
      setWrongFlash(true);
      pw();
      setTimeout(() => setWrongFlash(false), 400);
      if (!errorAddedRef.current) {
        errorAddedRef.current = true;
        onSubmit(false);
        showToast("✗ 输入错误，已加入错题本");
      }
    }
  }, [disabled, word, typed, onSubmit, onNext, speak]);

  const pct = word.length ? Math.round((typed.length / word.length) * 100) : 0;

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-5 text-xs text-text-muted">
        <span>{pct}%</span>
        <span>{accent === "us" ? "美式" : "英式"}</span>
      </div>

      <p className="text-2xl font-bold text-text md:text-3xl">{chinese}</p>

      {/* Underlines with typed letters filled in */}
      <motion.div animate={wrongFlash ? { x: [0, -6, 6, -3, 3, 0] } : {}} transition={{ duration: 0.25 }} className="text-center">
        <span className="font-mono text-5xl md:text-7xl font-bold tracking-[0.15em] leading-relaxed select-none">
          {chars.map((_, i) => {
            const t = typed[i];
            const isCurrent = i === typed.length;
            return (
              <span key={i} className={`inline-block min-w-[0.7ch] text-center border-b-[3px] pb-1 mx-[0.5px] transition-colors ${
                t
                  ? "text-word-typed border-word-typed"
                  : isCurrent
                  ? "border-word-underline-current animate-pulse text-transparent"
                  : "border-word-underline text-transparent"
              }`}>{t || "_"}</span>
            );
          })}
        </span>
      </motion.div>

      {/* Phonetic toggle — always visible */}
      <div className="flex items-center gap-2">
        <button onClick={onTogglePhonetic}
          className={`relative inline-flex h-6 w-10 items-center rounded-full transition-colors ${showPhonetic ? "bg-brand" : "bg-text-muted"}`}>
          <motion.span animate={{ x: showPhonetic ? 16 : 1 }} className="inline-block h-4 w-4 rounded-full bg-white shadow-sm" />
        </button>
        <span className="text-xs text-text-muted">音标 ({accent === "us" ? "美" : "英"})</span>
        {showPhonetic && <span className="text-sm font-mono text-info ml-2">{formatPhonetic(displayPhonetic)}</span>}
      </div>

      <button onClick={speak}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-md hover:bg-accent-hover hover:scale-110 active:scale-95 transition-all flex-shrink-0"
        aria-label="听发音">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072M17.95 6.05a8 8 0 010 11.9M6.5 8.8l4.7-3.5a.5.5 0 01.8.4v12.6a.5.5 0 01-.8.4L6.5 15.2H3.5a1 1 0 01-1-1v-4.4a1 1 0 011-1h3z" /></svg>
      </button>

      <input
        ref={inputRef}
        type="text"
        value={typed}
        onChange={handleChange}
        autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false}
        className={`w-full max-w-lg rounded-2xl border-2 px-6 py-4 text-center font-mono text-2xl tracking-[0.15em] outline-none transition-colors ${
          wrongFlash
            ? "border-danger-border bg-danger-bg"
            : "border-border bg-surface-input text-text focus:border-brand"
        }`}
        placeholder="输入英文翻译..."
      />

      {/* Error flash */}
      <motion.div
        animate={{ opacity: wrongFlash ? 1 : 0 }}
        className="text-sm font-medium text-danger-text h-5"
      >
        {wrongFlash ? "✗ 输入错误，重新输入" : ""}
      </motion.div>
    </div>
  );
}
