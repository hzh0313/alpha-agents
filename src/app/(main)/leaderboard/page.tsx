"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface LeaderboardUser {
  rank: number;
  id: string;
  name: string;
  avatar: string | null;
  level: number;
  xp: number;
  sentencesCompleted: number;
}

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<"weekly" | "monthly" | "all">("weekly");
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/leaderboard?period=${period}`);
        if (res.ok) {
          setUsers(await res.json());
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [period]);

  const rankIcons = ["🥇", "🥈", "🥉"];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">排行榜</h1>
      <p className="mt-2 text-gray-500">看看谁是最勤奋的学习者</p>

      {/* Period selector */}
      <div className="mt-6 flex gap-2">
        {[
          { key: "weekly", label: "本周" },
          { key: "monthly", label: "本月" },
          { key: "all", label: "总榜" },
        ].map((p) => (
          <button
            key={p.key}
            onClick={() => setPeriod(p.key as typeof period)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
              period === p.key
                ? "bg-emerald-600 text-white"
                : "bg-surface-alt text-text-secondary hover:bg-gray-200"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Leaderboard list */}
      <div className="mt-6 space-y-3">
        {loading ? (
          <div className="py-12 text-center text-gray-400">加载中...</div>
        ) : users.length === 0 ? (
          <div className="py-12 text-center text-gray-400">
            暂无数据，快去学习吧！
          </div>
        ) : (
          users.map((user, idx) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className={`flex items-center gap-4 rounded-xl border p-4 ${
                idx < 3
                  ? "border-amber-200 bg-amber-50/50"
                  : "border-border bg-white"
              }`}
            >
              {/* Rank */}
              <div className="flex h-10 w-10 items-center justify-center text-lg font-bold">
                {idx < 3 ? rankIcons[idx] : (
                  <span className="text-sm text-gray-400">{user.rank}</span>
                )}
              </div>

              {/* Avatar */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-600">
                {user.avatar ? user.avatar : (user.name?.charAt(0) || "?")}
              </div>

              {/* Info */}
              <div className="flex-1">
                <p className="font-medium text-gray-800">{user.name}</p>
                <p className="text-xs text-gray-400">Lv.{user.level}</p>
              </div>

              {/* Stats */}
              <div className="text-right">
                <p className="font-semibold text-emerald-600">
                  {user.sentencesCompleted}
                </p>
                <p className="text-xs text-gray-400">完成句子</p>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
