"use client";

import Link from "next/link";

interface ChapterData {
  id: string;
  title: string;
  sentenceCount: number;
  completedCount?: number;
}

interface ChapterListProps {
  chapters: ChapterData[];
  courseId: string;
}

export function ChapterList({ chapters, courseId }: ChapterListProps) {
  return (
    <div className="space-y-3">
      {chapters.map((chapter, idx) => {
        const progress = chapter.sentenceCount > 0
          ? Math.round(((chapter.completedCount || 0) / chapter.sentenceCount) * 100)
          : 0;
        const isComplete = progress === 100;

        return (
          <Link
            key={chapter.id}
            href={`/learn/${chapter.id}`}
            className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-all hover:border-emerald-200 hover:shadow-sm"
          >
            {/* Chapter number */}
            <div
              className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                isComplete
                  ? "bg-emerald-100 text-emerald-600"
                  : "bg-surface-alt text-gray-500"
              }`}
            >
              {isComplete ? "✓" : idx + 1}
            </div>

            {/* Chapter info */}
            <div className="flex-1">
              <h4 className="font-medium text-gray-800">{chapter.title}</h4>
              <p className="text-sm text-gray-400">
                {chapter.sentenceCount} 个句子
                {chapter.completedCount ? ` · 已完成 ${chapter.completedCount}` : ""}
              </p>
            </div>

            {/* Progress indicator */}
            <div className="flex items-center gap-2">
              {progress > 0 && progress < 100 && (
                <div className="h-1.5 w-16 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-emerald-400"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}
              <svg
                className="h-5 w-5 text-gray-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        );
      })}

      {chapters.length === 0 && (
        <div className="py-12 text-center">
          <p className="text-gray-400">暂无章节</p>
        </div>
      )}
    </div>
  );
}
