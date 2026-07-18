"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Heatmap } from "@/components/dashboard/Heatmap";
import { StatCard } from "@/components/dashboard/StatCard";
import { LevelBadge } from "@/components/dashboard/LevelBadge";
import { StreakCounter } from "@/components/dashboard/StreakCounter";
import { PageLoading } from "@/components/shared/LoadingSpinner";
import { formatDuration } from "@/lib/utils";

interface Stats {
  totalDays: number;
  totalSentences: number;
  totalDuration: number;
  averageAccuracy: number;
  todaySentences: number;
  todayDuration: number;
  currentStreak: number;
  longestStreak: number;
  dueCount: number;
}

interface HeatmapData {
  date: string;
  count: number;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [heatmapData, setHeatmapData] = useState<HeatmapData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }
    if (status !== "authenticated") return;

    async function loadData() {
      try {
        const [statsRes, heatmapRes] = await Promise.all([
          fetch("/api/stats"),
          fetch("/api/stats/heatmap"),
        ]);
        if (statsRes.ok) setStats(await statsRes.json());
        if (heatmapRes.ok) setHeatmapData(await heatmapRes.json());
      } catch {
        // handle error silently
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [status, router]);

  const handleCheckIn = async () => {
    try {
      const res = await fetch("/api/checkin", { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        if (data.isNew) {
          // Refresh stats
          const statsRes = await fetch("/api/stats");
          if (statsRes.ok) setStats(await statsRes.json());
        }
      }
    } catch {
      // handle error silently
    }
  };

  if (loading) return <PageLoading />;

  const user = session?.user;

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl font-bold text-emerald-600">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {user?.name || "学习者"}
            </h1>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <LevelBadge xp={(user as any)?.xp || 0} />
          <button
            onClick={handleCheckIn}
            className="rounded-xl bg-orange-500 px-6 py-3 font-medium text-white transition-colors hover:bg-orange-600"
          >
            🔥 今日打卡
          </button>
        </div>
      </div>

      {/* Streak */}
      {stats && (
        <div className="mt-6">
          <StreakCounter
            currentStreak={stats.currentStreak}
            longestStreak={stats.longestStreak}
          />
        </div>
      )}

      {/* Stats Grid */}
      {stats && (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <StatCard label="学习天数" value={stats.totalDays} icon="📅" />
          <StatCard label="完成句子" value={stats.totalSentences} icon="✅" />
          <StatCard label="总学习时长" value={formatDuration(stats.totalDuration)} icon="⏱️" />
          <StatCard
            label="平均正确率"
            value={`${stats.averageAccuracy}%`}
            icon="🎯"
            color="text-blue-600"
          />
        </div>
      )}

      {/* Today & Due */}
      {stats && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <h3 className="font-semibold text-gray-800">今日学习</h3>
            <div className="mt-3 flex gap-6">
              <div>
                <p className="text-2xl font-bold text-emerald-600">
                  {stats.todaySentences}
                </p>
                <p className="text-xs text-gray-400">完成句子</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-emerald-600">
                  {formatDuration(stats.todayDuration)}
                </p>
                <p className="text-xs text-gray-400">学习时长</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
            <h3 className="font-semibold text-gray-800">待复习</h3>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-amber-600">
                  {stats.dueCount}
                </p>
                <p className="text-xs text-gray-400">到期句子</p>
              </div>
              <Link
                href="/review"
                className="rounded-lg bg-amber-100 px-4 py-2 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-200"
              >
                去复习 →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Heatmap */}
      <div className="mt-8 rounded-2xl border border-border bg-surface p-6 shadow-sm">
        <h3 className="font-semibold text-text mb-4">学习热力图</h3>
        <Heatmap data={heatmapData} />
      </div>
    </div>
  );
}
