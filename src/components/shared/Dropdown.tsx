"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DropdownProps {
  /** Label shown before the value, e.g. "CET-4" */
  label?: string;
  /** Currently selected index */
  value: number;
  /** All option labels */
  options: string[];
  /** Called when user selects an option */
  onChange: (index: number) => void;
}

export function Dropdown({ label, value, options, onChange }: DropdownProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const handleSelect = useCallback((i: number) => {
    onChange(i);
    setOpen(false);
  }, [onChange]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      {/* Trigger */}
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3.5 py-2 text-sm font-medium text-text transition-colors hover:border-brand"
      >
        {label && <span className="text-text-muted">{label}</span>}
        {label && <span className="text-text-muted">|</span>}
        <span>{options[value] || `第${value + 1}组`}</span>
        <svg className={`h-3.5 w-3.5 text-text-muted transition-transform ${open ? "rotate-180" : ""}`}
          fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 top-full z-50 mt-1.5 w-52 rounded-xl border border-border bg-surface py-1.5 shadow-xl max-h-64 overflow-y-auto"
          >
            {options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleSelect(i)}
                className={`flex w-full items-center gap-2 px-4 py-2.5 text-sm transition-colors text-left ${
                  i === value
                    ? "bg-brand-light text-brand font-semibold"
                    : "text-text-secondary hover:bg-surface-alt"
                }`}
              >
                <span className="w-4 text-center shrink-0">
                  {i === value ? "✓" : ""}
                </span>
                {opt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
