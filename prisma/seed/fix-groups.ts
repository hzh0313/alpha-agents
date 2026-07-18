import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";
const adapter = new PrismaLibSql({ url: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🔧 Fixing chapter groups to 20 words each...\n");

  const courses = await prisma.course.findMany({ where: { category: "exam" } });

  for (const course of courses) {
    const sentences = await prisma.sentence.findMany({
      where: { chapter: { courseId: course.id } },
      orderBy: { sortOrder: "asc" },
    });

    console.log(`   ${course.title}: ${sentences.length} words`);

    // Create new chapters (WITHOUT deleting old ones yet)
    const GROUP_SIZE = 20;
    const newChapterIds: string[] = [];

    for (let i = 0; i < sentences.length; i += GROUP_SIZE) {
      const chNum = Math.floor(i / GROUP_SIZE) + 1;
      const end = Math.min(i + GROUP_SIZE, sentences.length);

      const chapter = await prisma.chapter.create({
        data: {
          courseId: course.id,
          title: `第${chNum}组 (${i + 1}-${end})`,
          sortOrder: chNum,
        },
      });
      newChapterIds.push(chapter.id);

      // Re-assign sentences to this new chapter
      for (let j = i; j < end; j++) {
        await prisma.sentence.update({
          where: { id: sentences[j].id },
          data: { chapterId: chapter.id, sortOrder: j - i + 1 },
        });
      }
    }

    // Delete old empty chapters (those without sentences)
    const oldChapters = await prisma.chapter.findMany({
      where: { courseId: course.id, id: { notIn: newChapterIds } },
    });
    for (const ch of oldChapters) {
      await prisma.chapter.delete({ where: { id: ch.id } });
    }

    console.log(`   → ${newChapterIds.length} groups`);
  }

  // Verify
  const allChapters = await prisma.chapter.findMany({
    where: { course: { category: "exam" } },
    include: { _count: { select: { sentences: true } } },
    orderBy: [{ courseId: "asc" }, { sortOrder: "asc" }],
  });

  let smallGroups = 0;
  for (const ch of allChapters) {
    if (ch._count.sentences < 5 && ch.sortOrder < allChapters.length) {
      smallGroups++;
    }
  }

  console.log(`\n✅ Done! ${allChapters.length} total chapters.`);
  if (smallGroups > 0) console.log(`   ⚠️ ${smallGroups} small groups (< 5 words, not counting last)`);
  else console.log(`   ✅ All non-last groups have ≥ 5 words.`);
}

main().catch(e => { console.error("❌", e); process.exit(1); }).finally(() => prisma.$disconnect());
