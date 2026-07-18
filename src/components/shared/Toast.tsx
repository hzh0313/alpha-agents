"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

let toastId = 0;
type ToastItem = { id: number; message: string; type: "success" | "info" };
let listeners: Array<(t: ToastItem) => void> = [];

export function showToast(message: string, type: "success" | "info" = "success") {
  const item = { id: ++toastId, message, type };
  listeners.forEach((fn) => fn(item));
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const add = useCallback((t: ToastItem) => {
    setToasts((prev) => [...prev, t]);
    setTimeout(() => setToasts((prev) => prev.filter((x) => x.id !== t.id)), 2000);
  }, []);

  useEffect(() => {
    listeners.push(add);
    return () => { listeners = listeners.filter((l) => l !== add); };
  }, [add]);

  return (
    <div className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className={`pointer-events-auto rounded-xl px-5 py-3 text-sm font-medium shadow-lg ${
              t.type === "success" ? "bg-success-bg border border-success-border text-success-text" : "bg-info border border-indigo-200 dark:border-indigo-800 text-info"
            }`}
          >
            {t.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
