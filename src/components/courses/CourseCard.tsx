import Link from "next/link";

interface CourseCardProps {
  id: string;
  title: string;
  description: string | null;
  level: string;
  category: string;
  chapterCount: number;
  completedCount?: number;
  imageUrl?: string | null;
}

const levelLabels: Record<string, { label: string; color: string }> = {
  beginner: { label: "初级", color: "bg-green-100 text-green-700" },
  intermediate: { label: "中级", color: "bg-blue-100 text-blue-700" },
  advanced: { label: "高级", color: "bg-purple-100 text-purple-700" },
};

const categoryIcons: Record<string, string> = {
  daily: "💬",
  business: "💼",
  academic: "📚",
  exam: "📝",
};

export function CourseCard({
  id,
  title,
  description,
  level,
  category,
  chapterCount,
  completedCount = 0,
}: CourseCardProps) {
  const levelInfo = levelLabels[level] || levelLabels.beginner;
  const progress = chapterCount > 0 ? Math.round((completedCount / chapterCount) * 100) : 0;

  return (
    <Link
      href={`/courses/${id}`}
      className="group block rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all hover:shadow-md hover:border-emerald-200"
    >
      <div className="flex items-start justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-surface-alt text-2xl">
          {categoryIcons[category] || "📖"}
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-medium ${levelInfo.color}`}>
          {levelInfo.label}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-semibold text-text group-hover:text-emerald-600 transition-colors">
        {title}
      </h3>
      {description && (
        <p className="mt-2 text-sm text-text-secondary line-clamp-2">{description}</p>
      )}

      <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
        <span>{chapterCount} 个章节</span>
        {completedCount > 0 && <span>{progress}% 完成</span>}
      </div>

      {/* Progress bar */}
      {completedCount > 0 && (
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-emerald-400 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </Link>
  );
}
