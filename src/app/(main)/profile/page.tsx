"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { LevelBadge } from "@/components/dashboard/LevelBadge";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "unauthenticated") {
    router.push("/login");
    return null;
  }

  if (status === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-400">加载中...</p>
      </div>
    );
  }

  const user = session?.user;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">个人设置</h1>

      <div className="mt-8 rounded-2xl border border-border bg-surface p-8 shadow-sm">
        {/* User info */}
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl font-bold text-emerald-600">
            {user?.name?.charAt(0) || "U"}
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-900">
              {user?.name || "学习者"}
            </p>
            <p className="text-sm text-gray-500">{user?.email}</p>
          </div>
        </div>

        <div className="mt-6">
          <LevelBadge xp={(user as any)?.xp || 0} />
        </div>

        {/* Settings sections */}
        <div className="mt-8 space-y-4">
          <div className="rounded-xl border border-border p-4">
            <h3 className="font-medium text-gray-800">每日目标</h3>
            <p className="mt-1 text-sm text-gray-500">每天学习 20 个句子</p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-100">
              <div className="h-full w-3/4 rounded-full bg-emerald-400" />
            </div>
          </div>

          <div className="rounded-xl border border-border p-4">
            <h3 className="font-medium text-gray-800">学习提醒</h3>
            <p className="mt-1 text-sm text-gray-500">每天 20:00 提醒学习</p>
          </div>

          <div className="rounded-xl border border-border p-4">
            <h3 className="font-medium text-gray-800">数据导出</h3>
            <p className="mt-1 text-sm text-gray-500">导出你的学习记录</p>
          </div>
        </div>

        {/* Sign out */}
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="mt-8 w-full rounded-xl border-2 border-red-200 py-3 font-medium text-red-500 transition-colors hover:bg-red-50"
        >
          退出登录
        </button>
      </div>
    </div>
  );
}
