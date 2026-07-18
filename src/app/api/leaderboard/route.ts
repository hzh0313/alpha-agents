import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getLevel } from "@/lib/fsrs";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "all"; // weekly | monthly | all

    let dateFilter: Date | null = null;
    const now = new Date();

    if (period === "weekly") {
      dateFilter = new Date(now);
      dateFilter.setDate(dateFilter.getDate() - 7);
    } else if (period === "monthly") {
      dateFilter = new Date(now);
      dateFilter.setMonth(dateFilter.getMonth() - 1);
    }

    // Get all users
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        avatar: true,
        xp: true,
      },
    });

    // For each user, count study sentences in the period
    const leaderboard = await Promise.all(
      users.map(async (user) => {
        const recordWhere: any = { userId: user.id };
        if (dateFilter) {
          recordWhere.date = { gte: dateFilter };
        }

        const agg = await prisma.studyRecord.aggregate({
          where: recordWhere,
          _sum: { sentencesCompleted: true },
        });

        return {
          id: user.id,
          name: user.name || "匿名用户",
          avatar: user.avatar,
          level: getLevel(user.xp),
          xp: user.xp,
          sentencesCompleted: agg._sum.sentencesCompleted || 0,
        };
      })
    );

    // Sort by sentences completed
    leaderboard.sort((a, b) => b.sentencesCompleted - a.sentencesCompleted);

    // Add rank
    const ranked = leaderboard.slice(0, 100).map((user, idx) => ({
      rank: idx + 1,
      ...user,
    }));

    return NextResponse.json(ranked);
  } catch (error) {
    console.error("Leaderboard error:", error);
    return NextResponse.json({ error: "获取排行榜失败" }, { status: 500 });
  }
}
