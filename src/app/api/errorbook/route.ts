import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "请先登录" }, { status: 401 });
    }

    const wrongWords = await prisma.userProgress.findMany({
      where: {
        userId: session.user.id,
        incorrectCount: { gt: 0 },
      },
      include: {
        sentence: {
          select: {
            id: true,
            english: true,
            chinese: true,
            phonetic: true,
          },
        },
      },
      orderBy: { incorrectCount: "desc" },
      take: 200,
    });

    const data = wrongWords.map((p) => ({
      progressId: p.id,
      sentenceId: p.sentence.id,
      english: p.sentence.english,
      chinese: p.sentence.chinese,
      phonetic: p.sentence.phonetic,
      incorrectCount: p.incorrectCount,
      correctCount: p.correctCount,
      status: p.status,
      lastReviewAt: p.lastReviewAt,
      nextReviewAt: p.nextReviewAt,
      repetitions: p.repetitions,
    }));

    return NextResponse.json(data);
  } catch (error) {
    console.error("Error book error:", error);
    return NextResponse.json({ error: "获取错题本失败" }, { status: 500 });
  }
}
