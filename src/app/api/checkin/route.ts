import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { startOfToday } from "@/lib/utils";

export async function POST() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "请先登录" }, { status: 401 });
    }

    const today = startOfToday();

    // Check if already checked in today
    const existing = await prisma.checkIn.findFirst({
      where: {
        userId: session.user.id,
        date: {
          gte: today,
          lt: new Date(today.getTime() + 24 * 60 * 60 * 1000),
        },
      },
    });

    if (existing) {
      return NextResponse.json({ checkedIn: true, isNew: false });
    }

    await prisma.checkIn.create({
      data: {
        userId: session.user.id,
        date: new Date(),
      },
    });

    // Award XP for check-in
    await prisma.user.update({
      where: { id: session.user.id },
      data: { xp: { increment: 5 } },
    });

    // Calculate streak
    const streak = await calculateStreak(session.user.id);

    return NextResponse.json({ checkedIn: true, isNew: true, streak });
  } catch (error) {
    console.error("Checkin error:", error);
    return NextResponse.json({ error: "打卡失败" }, { status: 500 });
  }
}

async function calculateStreak(userId: string): Promise<number> {
  const checkIns = await prisma.checkIn.findMany({
    where: { userId },
    orderBy: { date: "desc" },
    select: { date: true },
  });

  if (checkIns.length === 0) return 0;

  let streak = 0;
  const today = startOfToday();

  for (let i = 0; i < 365; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dateStr = checkDate.toISOString().split("T")[0];

    const found = checkIns.some(
      (c) => new Date(c.date).toISOString().split("T")[0] === dateStr
    );

    if (found) {
      streak++;
    } else if (i === 0) {
      // Today not checked in yet, continue checking
      continue;
    } else {
      break;
    }
  }

  return streak;
}
