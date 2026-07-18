import { prisma } from "@/lib/prisma";
import { ChapterList } from "@/components/courses/ChapterList";
import { notFound } from "next/navigation";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  const course = await prisma.course.findUnique({
    where: { id: courseId },
    include: {
      chapters: {
        orderBy: { sortOrder: "asc" },
        include: {
          _count: { select: { sentences: true } },
        },
      },
    },
  });

  if (!course) {
    notFound();
  }

  const levelLabels: Record<string, string> = {
    beginner: "初级",
    intermediate: "中级",
    advanced: "高级",
  };

  const chapterData = course.chapters.map((ch) => ({
    id: ch.id,
    title: ch.title,
    sentenceCount: ch._count.sentences,
  }));

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Breadcrumb */}
      <div className="mb-6 text-sm text-gray-400">
        <Link href="/courses" className="hover:text-emerald-600">
          课程
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-600">{course.title}</span>
      </div>

      {/* Course header */}
      <div className="rounded-2xl bg-surface border border-border p-8 shadow-sm">
        <div className="flex items-start justify-between">
          <div>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
              {levelLabels[course.level] || course.level}
            </span>
            <h1 className="mt-4 text-3xl font-bold text-gray-900">{course.title}</h1>
            {course.description && (
              <p className="mt-3 text-gray-500">{course.description}</p>
            )}
          </div>
        </div>
        <div className="mt-6 flex gap-6 text-sm text-gray-500">
          <span>{course.chapters.length} 个章节</span>
        </div>
      </div>

      {/* Chapters */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-text mb-4">章节列表</h2>
        <ChapterList chapters={chapterData} courseId={course.id} />
      </div>
    </div>
  );
}
