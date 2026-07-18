import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { startOfToday } from "@/lib/utils";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "请先登录" }, { status: 401 });
    }

    const userId = session.user.id;
    const today = startOfToday();

    // Total study days
    const totalDays = await prisma.studyRecord.count({ where: { userId } });

    // Total sentences completed
    const totalRecords = await prisma.studyRecord.aggregate({
      where: { userId },
      _sum: { sentencesCompleted: true, duration: true },
    });

    // Average accuracy
    const accuracyAvg = await prisma.studyRecord.aggregate({
      where: { userId },
      _avg: { accuracy: true },
    });

    // Today's stats
    const todayRecord = await prisma.studyRecord.findFirst({
      where: {
        userId,
        date: { gte: today, lt: new Date(today.getTime() + 24 * 60 * 60 * 1000) },
      },
    });

    // Streak
    const checkIns = await prisma.checkIn.findMany({
      where: { userId },
      orderBy: { date: "desc" },
      select: { date: true },
    });

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    if (checkIns.length > 0) {
      const todayStr = today.toISOString().split("T")[0];
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];

      // Current streak
      const lastCheckIn = checkIns[0].date.toISOString().split("T")[0];
      if (lastCheckIn === todayStr || lastCheckIn === yesterdayStr) {
        const startFrom = lastCheckIn === todayStr ? today : yesterday;
        for (let i = 0; i < 365; i++) {
          const checkDate = new Date(startFrom);
          checkDate.setDate(checkDate.getDate() - i);
          const dateStr = checkDate.toISOString().split("T")[0];
          const found = checkIns.some(
            (c) => new Date(c.date).toISOString().split("T")[0] === dateStr
          );
          if (found) currentStreak++;
          else break;
        }
      }

      // Longest streak
      const sortedDates = checkIns.map(
        (c) => new Date(c.date).toISOString().split("T")[0]
      );
      // Sort ascending
      sortedDates.sort();
      tempStreak = 1;
      longestStreak = 1;
      for (let i = 1; i < sortedDates.length; i++) {
        const prev = new Date(sortedDates[i - 1]);
        const curr = new Date(sortedDates[i]);
        const diffDays = Math.round(
          (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24)
        );
        if (diffDays === 1) {
          tempStreak++;
          longestStreak = Math.max(longestStreak, tempStreak);
        } else {
          tempStreak = 1;
        }
      }
    }

    // Due reviews
    const dueCount = await prisma.userProgress.count({
      where: {
        userId,
        nextReviewAt: { lte: new Date() },
        status: { not: "MASTERED" },
      },
    });

    return NextResponse.json({
      totalDays,
      totalSentences: totalRecords._sum.sentencesCompleted || 0,
      totalDuration: totalRecords._sum.duration || 0, // seconds
      averageAccuracy: Math.round(accuracyAvg._avg.accuracy || 0),
      todaySentences: todayRecord?.sentencesCompleted || 0,
      todayDuration: todayRecord?.duration || 0,
      currentStreak,
      longestStreak,
      dueCount,
    });
  } catch (error) {
    console.error("Stats error:", error);
    return NextResponse.json({ error: "获取统计数据失败" }, { status: 500 });
  }
}
