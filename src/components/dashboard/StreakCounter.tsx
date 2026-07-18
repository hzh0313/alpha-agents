interface StreakCounterProps {
  currentStreak: number;
  longestStreak: number;
}

export function StreakCounter({ currentStreak, longestStreak }: StreakCounterProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100 p-4">
      <div className="text-center">
        <p className="text-2xl font-bold text-orange-600">🔥</p>
        <p className="mt-1 text-xs text-gray-500">当前连续</p>
        <p className="text-2xl font-extrabold text-orange-600">{currentStreak}</p>
        <p className="text-xs text-gray-400">天</p>
      </div>
      <div className="h-12 w-px bg-orange-200" />
      <div className="text-center">
        <p className="text-2xl font-bold text-amber-500">⭐</p>
        <p className="mt-1 text-xs text-gray-500">最长连续</p>
        <p className="text-2xl font-extrabold text-amber-600">{longestStreak}</p>
        <p className="text-xs text-gray-400">天</p>
      </div>
    </div>
  );
}
