"use client";

import { useEffect, useState, useRef } from "react";

function CountUp({ end }: { end: number }) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el || done.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !done.current) { done.current = true;
        const start = performance.now();
        const tick = (now: number) => { const p = Math.min((now - start) / 800, 1); setVal(Math.round(p * end)); if (p < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    observer.observe(el); return () => observer.disconnect();
  }, [end]);
  return <span ref={ref}>{val}</span>;
}

export function StatsBar() {
  const stats = [
    { label: "今日已学", value: 12, suffix: " 词", icon: "📚", color: "var(--primary-blue)", bg: "rgba(26,58,107,0.08)" },
    { label: "词汇总量", value: 320, suffix: " 词", icon: "📊", color: "var(--primary-orange)", bg: "rgba(245,158,11,0.08)" },
    { label: "连续打卡", value: 7, suffix: " 天", icon: "🔥", color: "#dc2626", bg: "rgba(220,38,38,0.06)" },
  ];

  return (
    <section className="relative z-10 -mt-20 pb-8">
      <div className="mx-auto max-w-[42rem] px-6">
        <div className="grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <div key={s.label}
              className="rounded-2xl p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              style={{ background: "var(--bg-card, #fff)", border: "1px solid var(--border-default, #e2e8f0)", boxShadow: "var(--card-shadow, 0 4px 12px rgba(0,0,0,0.06))" }}>
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl text-lg" style={{ backgroundColor: s.bg }}>{s.icon}</div>
              <p className="mt-3 font-extrabold" style={{ fontSize: "2rem", color: s.color }}><CountUp end={s.value} /></p>
              <p className="text-xs text-text-muted">{s.label}<span className="text-text-secondary font-medium ml-0.5">{s.suffix}</span></p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
