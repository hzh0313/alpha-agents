import { getLevel, xpForNextLevel } from "@/lib/fsrs";

interface LevelBadgeProps {
  xp: number;
  showProgress?: boolean;
}

export function LevelBadge({ xp, showProgress = true }: LevelBadgeProps) {
  const level = getLevel(xp);
  const nextLevelXp = xpForNextLevel(level);
  const currentLevelXp = xpForNextLevel(level - 1);
  const progress = Math.min(
    100,
    Math.round(((xp - currentLevelXp) / (nextLevelXp - currentLevelXp)) * 100)
  );

  return (
    <div className="inline-flex items-center gap-3 rounded-2xl bg-surface border border-border px-4 py-3 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
        <span className="text-lg font-extrabold text-emerald-600">{level}</span>
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-800">Lv.{level}</span>
          <span className="text-xs text-gray-400">{xp} XP</span>
        </div>
        {showProgress && level < 20 && (
          <div className="mt-1 flex items-center gap-2">
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] text-gray-400">{progress}%</span>
          </div>
        )}
      </div>
    </div>
  );
}
