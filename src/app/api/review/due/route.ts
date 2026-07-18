import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "请先登录" }, { status: 401 });
    }

    const now = new Date();

    // Get sentences that are due for review
    const dueProgress = await prisma.userProgress.findMany({
      where: {
        userId: session.user.id,
        nextReviewAt: { lte: now },
        status: { not: "MASTERED" },
      },
      include: {
        sentence: {
          select: {
            id: true,
            english: true,
            chinese: true,
            chunks: true,
            difficulty: true,
          },
        },
      },
      orderBy: { nextReviewAt: "asc" },
      take: 50,
    });

    const data = dueProgress.map((p) => ({
      progressId: p.id,
      sentenceId: p.sentence.id,
      english: p.sentence.english,
      chinese: p.sentence.chinese,
      chunks: p.sentence.chunks,
      difficulty: p.sentence.difficulty,
      easeFactor: p.easeFactor,
      interval: p.interval,
      repetitions: p.repetitions,
      status: p.status,
    }));

    return NextResponse.json({
      dueCount: data.length,
      items: data,
    });
  } catch (error) {
    console.error("Review due error:", error);
    return NextResponse.json({ error: "获取复习数据失败" }, { status: 500 });
  }
}
