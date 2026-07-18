"use client";

import Link from "next/link";
import { ParticleBackground } from "./ParticleBackground";

const FLOATING_LETTERS = [
  { char: "A", left: "3%", size: "1.8rem", delay: "0s", duration: "8s" },
  { char: "C", left: "15%", size: "2.2rem", delay: "1.5s", duration: "7s" },
  { char: "E", left: "28%", size: "2.8rem", delay: "3s", duration: "9s" },
  { char: "G", left: "40%", size: "1.6rem", delay: "0.8s", duration: "6.5s" },
  { char: "K", left: "52%", size: "2.4rem", delay: "2.2s", duration: "8.5s" },
  { char: "M", left: "65%", size: "1.9rem", delay: "3.5s", duration: "7.2s" },
  { char: "P", left: "78%", size: "2.6rem", delay: "1s", duration: "7.8s" },
  { char: "R", left: "90%", size: "1.7rem", delay: "2.8s", duration: "6.8s" },
  { char: "T", left: "8%", size: "2rem", delay: "4s", duration: "7.5s" },
  { char: "W", left: "70%", size: "1.4rem", delay: "0.5s", duration: "6s" },
  { char: "Z", left: "85%", size: "2.1rem", delay: "3.2s", duration: "8s" },
];

export function MissionHero() {
  return (
    <section className="relative overflow-hidden" style={{ minHeight: "55vh", maxHeight: "65vh" }}>
      {/* Canvas particle background */}
      <ParticleBackground />

      {/* Background gradient overlay */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(165deg, rgba(15,29,54,0.92) 0%, rgba(26,58,107,0.88) 35%, rgba(30,74,138,0.85) 65%, rgba(22,50,92,0.9) 100%)" }} />

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.04) 0%, transparent 70%)" }} />

      {/* Floating letters */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {FLOATING_LETTERS.map((item, i) => (
          <span key={i} className="absolute font-mono select-none animate-float-letter"
            style={{ left: item.left, top: "-40px", fontSize: item.size, animationDelay: item.delay, animationDuration: item.duration, color: "rgba(255,255,255,0.03)" }}>
            {item.char}
          </span>
        ))}
      </div>

      {/* ── Gradient fade to next section ── */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none" style={{ height: "30%", background: "linear-gradient(to bottom, transparent 0%, var(--bg-body, #f8fafc) 100%)" }} />

      {/* Content */}
      <div className="relative mx-auto max-w-3xl px-6 flex flex-col items-center justify-center text-center" style={{ minHeight: "50vh" }}>
        {/* Badge */}
        <div className="animate-fadeInUp mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 backdrop-blur px-4 py-1.5 text-sm text-white/70">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
          Alpha Agents · 字母特工队
        </div>

        {/* Title */}
        <h1 className="animate-fadeInUp tracking-tight leading-tight"
          style={{ fontSize: "clamp(1.8rem, 5vw, 3.8rem)", fontWeight: 400, animationDelay: "0.12s" }}>
          <span style={{ color: "rgba(255,255,255,0.85)" }}>
            每个单词，都是
          </span>
          <span className="block mt-2" style={{ fontWeight: 800, background: "linear-gradient(135deg, #F59E0B 0%, #FBBF24 50%, #FDE68A 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", textShadow: "0 0 60px rgba(245,158,11,0.3)" }}>
            一次秘密任务
          </span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fadeInUp mx-auto mt-5 max-w-lg text-sm md:text-base tracking-wide"
          style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontWeight: 300, animationDelay: "0.25s" }}>
          单词卡 · 中译英 · 听写，三种模式闭环学习。艾宾浩斯记忆法 + 错题本，让词汇量飞速成长。
        </p>

        {/* CTA */}
        <div className="animate-fadeInUp mt-8" style={{ animationDelay: "0.38s" }}>
          <Link href="/courses"
            className="group inline-flex items-center gap-3 rounded-2xl text-lg font-bold text-white transition-all duration-300 hover:-translate-y-1 active:translate-y-0"
            style={{
              padding: "16px 48px",
              border: "1.5px solid rgba(255,255,255,0.25)",
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(8px)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(245,158,11,0.2)";
              e.currentTarget.style.borderColor = "rgba(245,158,11,0.6)";
              e.currentTarget.style.boxShadow = "0 0 32px rgba(245,158,11,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
              e.currentTarget.style.boxShadow = "none";
            }}>
            <span className="text-xl">🎯</span>开始任务
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5 text-xl">→</span>
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
          opacity: 0;
          animation: fadeInUp 0.55s ease-out forwards;
        }
      `}</style>
    </section>
  );
}
