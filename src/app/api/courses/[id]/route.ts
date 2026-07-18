import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth();

    const course = await prisma.course.findUnique({
      where: { id },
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
      return NextResponse.json({ error: "课程不存在" }, { status: 404 });
    }

    // Get user's progress for each chapter
    let chapterProgress: Map<string, number> = new Map();
    if (session?.user?.id) {
      const sentenceIds = course.chapters.flatMap((ch) =>
        ch._count.sentences > 0 ? [ch.id] : []
      );
      // For each chapter, count mastered sentences
      for (const chapter of course.chapters) {
        const mastered = await prisma.userProgress.count({
          where: {
            userId: session.user.id,
            sentence: { chapterId: chapter.id },
            status: "MASTERED",
          },
        });
        chapterProgress.set(chapter.id, mastered);
      }
    }

    const data = {
      id: course.id,
      title: course.title,
      description: course.description,
      level: course.level,
      category: course.category,
      imageUrl: course.imageUrl,
      chapters: course.chapters.map((ch) => ({
        id: ch.id,
        title: ch.title,
        sentenceCount: ch._count.sentences,
        completedCount: chapterProgress.get(ch.id) || 0,
      })),
    };

    return NextResponse.json(data);
  } catch (error) {
    console.error("Course detail error:", error);
    return NextResponse.json({ error: "获取课程详情失败" }, { status: 500 });
  }
}
