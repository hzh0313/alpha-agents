"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handler = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <footer className="border-t border-border bg-surface py-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <Link href="/" className="hover:text-text transition-colors">关于</Link>
            <Link href="/" className="hover:text-text transition-colors">隐私</Link>
            <Link href="/" className="hover:text-text transition-colors">反馈</Link>
          </div>
          <p className="text-sm text-text-muted">
            © {new Date().getFullYear()} 字母特工队 Alpha Agents — 每个单词都是一次秘密任务
          </p>
        </div>
      </div>

      {/* Back to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white shadow-lg hover:bg-accent-hover hover:scale-110 transition-all"
          aria-label="回到顶部">
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
        </button>
      )}
    </footer>
  );
}
