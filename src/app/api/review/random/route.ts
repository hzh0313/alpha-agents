import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

// Fisher-Yates shuffle
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "请先登录" }, { status: 401 });
    }

    const progressRecords = await prisma.userProgress.findMany({
      where: { userId: session.user.id },
      select: { sentenceId: true },
    });

    if (progressRecords.length === 0) {
      return NextResponse.json({ items: [] });
    }

    const shuffled = shuffle(progressRecords).slice(0, 20);
    const sentenceIds = shuffled.map((p) => p.sentenceId);

    const sentences = await prisma.sentence.findMany({
      where: { id: { in: sentenceIds } },
      select: { id: true, english: true, chinese: true, phonetic: true, phoneticUs: true, syllables: true, wordData: true },
    });

    const items = shuffle(sentences).map((s) => ({
      sentenceId: s.id,
      english: s.english,
      chinese: s.chinese,
      phonetic: s.phonetic,
      phoneticUs: s.phoneticUs,
      syllables: s.syllables,
      wordData: s.wordData,
    }));

    return NextResponse.json({ items });
  } catch (error) {
    console.error("Random review error:", error);
    return NextResponse.json({ error: "获取复习数据失败" }, { status: 500 });
  }
}
