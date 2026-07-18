import Link from "next/link";

interface ModeCardsProps {
  courseCount: number;
  flashcardProgress?: { done: number; total: number };
  translationProgress?: { done: number; total: number };
  dictationProgress?: { done: number; total: number };
}

const MODES = [
  { key: "flashcard", title: "单词卡模式", icon: "📖", desc: "翻卡记忆，轻松上手", href: "/courses", mockDone: 5, mockTotal: 20, barColor: "var(--primary-blue)", bgLight: "rgba(26,58,107,0.04)" },
  { key: "translation", title: "中译英模式", icon: "🔄", desc: "看中文，拼英文", href: "/courses", mockDone: 3, mockTotal: 15, barColor: "var(--primary-orange)", bgLight: "rgba(245,158,11,0.04)" },
  { key: "dictation", title: "听写模式", icon: "🎧", desc: "听音拼写，强化听力", href: "/courses", mockDone: 0, mockTotal: 10, barColor: "#16a34a", bgLight: "rgba(22,163,74,0.04)" },
];

export function ModeCards({ courseCount }: ModeCardsProps) {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-text">选择任务模式</h2>
          <p className="mt-3 text-text-secondary">三种模式闭环训练 — 从记忆到拼写，彻底掌握每一个单词</p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {MODES.map((mode) => {
            const pct = Math.round((mode.mockDone / mode.mockTotal) * 100);
            return (
              <Link key={mode.key} href={mode.href}
                className="group relative overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
                style={{ background: "var(--bg-card, #fff)", border: "1px solid var(--border-default, #e2e8f0)", boxShadow: "var(--card-shadow)" }}>
                {/* Top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: mode.barColor }} />
                {/* Icon */}
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl text-3xl group-hover:scale-110 transition-transform" style={{ backgroundColor: mode.bgLight }}>{mode.icon}</div>
                {/* Title + desc */}
                <h3 className="mt-5 text-xl font-bold text-text">{mode.title}</h3>
                <p className="mt-1.5 text-sm text-text-secondary">{mode.desc}</p>
                {/* Progress */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs text-text-muted mb-1.5">
                    <span>今日进度</span>
                    <span className="font-mono font-medium text-text-secondary">{mode.mockDone}/{mode.mockTotal}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surface-alt">
                    <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: mode.barColor }} />
                  </div>
                </div>
                {/* CTA */}
                <div className="mt-5 flex items-center gap-1 text-sm font-medium text-brand group-hover:text-brand-hover transition-colors">
                  开始训练<span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </div>
              </Link>
            );
          })}
        </div>

        {courseCount > 0 && (
          <div className="mt-10 text-center">
            <Link href="/courses" className="inline-flex items-center gap-2 rounded-xl border-2 border-border px-6 py-3 text-sm font-semibold text-text-secondary hover:border-brand hover:text-brand transition-all">
              查看全部 {courseCount} 门课程 →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
