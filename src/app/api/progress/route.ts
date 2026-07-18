import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { calculateFSRS, getLevel } from "@/lib/fsrs";
import { startOfToday, endOfToday } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "请先登录" }, { status: 401 });
    }

    const { sentenceId, quality, isCorrect, timeSpent } = await request.json();

    if (!sentenceId || quality === undefined) {
      return NextResponse.json({ error: "参数不完整" }, { status: 400 });
    }

    // Find or create progress for this sentence
    let progress = await prisma.userProgress.findUnique({
      where: {
        userId_sentenceId: {
          userId: session.user.id,
          sentenceId,
        },
      },
    });

    const currentState = progress
      ? {
          easeFactor: progress.easeFactor,
          interval: progress.interval,
          repetitions: progress.repetitions,
          status: progress.status as "NEW" | "LEARNING" | "REVIEW" | "MASTERED",
        }
      : {
          easeFactor: 2.5,
          interval: 0,
          repetitions: 0,
          status: "NEW" as const,
        };

    const fsrsResult = calculateFSRS(currentState, quality);

    // Upsert progress
    progress = await prisma.userProgress.upsert({
      where: {
        userId_sentenceId: {
          userId: session.user.id,
          sentenceId,
        },
      },
      create: {
        userId: session.user.id,
        sentenceId,
        easeFactor: fsrsResult.easeFactor,
        interval: fsrsResult.interval,
        repetitions: fsrsResult.repetitions,
        nextReviewAt: fsrsResult.nextReviewAt,
        lastReviewAt: new Date(),
        correctCount: isCorrect ? 1 : 0,
        incorrectCount: isCorrect ? 0 : 1,
        status: fsrsResult.status,
      },
      update: {
        easeFactor: fsrsResult.easeFactor,
        interval: fsrsResult.interval,
        repetitions: fsrsResult.repetitions,
        nextReviewAt: fsrsResult.nextReviewAt,
        lastReviewAt: new Date(),
        correctCount: { increment: isCorrect ? 1 : 0 },
        incorrectCount: { increment: isCorrect ? 0 : 1 },
        status: fsrsResult.status,
      },
    });

    // Award XP
    const xpEarned = isCorrect ? (quality >= 4 ? 15 : 10) : 2;
    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: { xp: { increment: xpEarned } },
    });

    // Record study record
    const today = new Date();
    const existingRecord = await prisma.studyRecord.findFirst({
      where: {
        userId: session.user.id,
        date: { gte: startOfToday(), lte: endOfToday() },
      },
    });

    if (existingRecord) {
      await prisma.studyRecord.update({
        where: { id: existingRecord.id },
        data: {
          sentencesCompleted: { increment: 1 },
          duration: { increment: Math.round((timeSpent || 5000) / 1000) },
          accuracy: Math.round(
            ((existingRecord.accuracy * existingRecord.sentencesCompleted + (isCorrect ? 100 : 0)) /
              (existingRecord.sentencesCompleted + 1))
          ),
        },
      });
    } else {
      await prisma.studyRecord.create({
        data: {
          userId: session.user.id,
          date: today,
          sentencesCompleted: 1,
          duration: Math.round((timeSpent || 5000) / 1000),
          accuracy: isCorrect ? 100 : 0,
        },
      });
    }

    return NextResponse.json({
      xpEarned,
      totalXp: user.xp,
      newLevel: getLevel(user.xp),
      nextReviewAt: fsrsResult.nextReviewAt,
    });
  } catch (error) {
    console.error("Progress error:", error);
    return NextResponse.json({ error: "保存进度失败" }, { status: 500 });
  }
}
