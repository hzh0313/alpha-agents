import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "请先登录" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const year = parseInt(searchParams.get("year") || String(new Date().getFullYear()));

    const startDate = new Date(year, 0, 1);
    const endDate = new Date(year, 11, 31, 23, 59, 59, 999);

    const records = await prisma.studyRecord.findMany({
      where: {
        userId: session.user.id,
        date: { gte: startDate, lte: endDate },
      },
      select: {
        date: true,
        duration: true,
      },
    });

    const data = records.map((r) => ({
      date: new Date(r.date).toISOString().split("T")[0],
      count: Math.round(r.duration / 60), // convert seconds to minutes
    }));

    return NextResponse.json(data);
  } catch (error) {
    console.error("Heatmap error:", error);
    return NextResponse.json({ error: "获取热力图数据失败" }, { status: 500 });
  }
}
