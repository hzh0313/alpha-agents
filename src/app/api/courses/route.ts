import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const level = searchParams.get("level");
    const category = searchParams.get("category");

    const where: any = {};
    if (level) where.level = level;
    if (category) where.category = category;

    const courses = await prisma.course.findMany({
      where,
      orderBy: { sortOrder: "asc" },
      include: {
        _count: { select: { chapters: true } },
      },
    });

    const data = courses.map((course) => ({
      id: course.id,
      title: course.title,
      description: course.description,
      level: course.level,
      category: course.category,
      imageUrl: course.imageUrl,
      chapterCount: course._count.chapters,
      createdAt: course.createdAt,
    }));

    return NextResponse.json(data);
  } catch (error) {
    console.error("Courses error:", error);
    return NextResponse.json({ error: "获取课程失败" }, { status: 500 });
  }
}
