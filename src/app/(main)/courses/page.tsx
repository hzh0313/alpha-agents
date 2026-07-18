import { prisma } from "@/lib/prisma";
import { CourseCard } from "@/components/courses/CourseCard";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      _count: { select: { chapters: true } },
    },
  });

  const filters = [
    { label: "全部", value: "" },
    { label: "初级", value: "beginner" },
    { label: "中级", value: "intermediate" },
    { label: "高级", value: "advanced" },
    { label: "考试", value: "exam" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900">全部课程</h1>
      <p className="mt-2 text-gray-500">选择适合你水平的课程开始学习</p>

      {/* Filters */}
      <div className="mt-8 flex flex-wrap gap-3">
        {filters.map((f) => (
          <button
            key={f.value}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              f.value === ""
                ? "bg-emerald-600 text-white"
                : "border border-border text-text-secondary hover:border-emerald-300 hover:text-emerald-600"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Course Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            id={course.id}
            title={course.title}
            description={course.description}
            level={course.level}
            category={course.category}
            imageUrl={course.imageUrl}
            chapterCount={course._count.chapters}
          />
        ))}
      </div>

      {courses.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-gray-400">暂无课程，请先运行 seed 脚本导入数据</p>
        </div>
      )}
    </div>
  );
}
