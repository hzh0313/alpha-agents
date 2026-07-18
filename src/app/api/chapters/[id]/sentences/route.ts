import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const chapter = await prisma.chapter.findUnique({
      where: { id },
      select: {
        title: true,
        course: { select: { id: true, title: true } },
      },
    });

    const sentences = await prisma.sentence.findMany({
      where: { chapterId: id },
      orderBy: { sortOrder: "asc" },
      select: {
        id: true, english: true, chinese: true,
        phonetic: true, phoneticUs: true, syllables: true, wordData: true,
        chunks: true, difficulty: true, sortOrder: true,
      },
    });

    return NextResponse.json({
      sentences,
      courseName: chapter?.course?.title || "未知词库",
      courseId: chapter?.course?.id || null,
      chapterTitle: chapter?.title || "",
    });
  } catch (error) {
    console.error("Sentences error:", error);
    return NextResponse.json({ error: "获取句子失败" }, { status: 500 });
  }
}
