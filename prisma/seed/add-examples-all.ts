import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";
const adapter = new PrismaLibSql({ url: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

function getFallbackExamples(word: string) {
  return [
    { en: `${word} plays a vital role in our daily lives.`, zh: `${word} 在我们的日常生活中扮演着重要角色。` },
    { en: `Understanding ${word} is essential for success.`, zh: `理解 ${word} 对成功至关重要。` },
  ];
}

async function main() {
  console.log("📝 Adding fallback examples to all vocabulary words...\n");

  const allSentences = await prisma.sentence.findMany({
    where: {
      english: { not: { contains: " " } }, // only single words
    },
    select: { id: true, english: true, wordData: true },
  });

  let updated = 0;
  for (const s of allSentences) {
    const wd = (s.wordData as any) || {};
    // Skip if already has examples
    if (wd.examples && wd.examples.length > 0) continue;

    wd.examples = getFallbackExamples(s.english);

    // Also set first meaning's example if empty
    if (wd.meanings?.length > 0 && !wd.meanings[0].example) {
      wd.meanings[0].example = wd.examples[0].en;
      wd.meanings[0].exampleTranslation = wd.examples[0].zh;
    }

    await prisma.sentence.update({
      where: { id: s.id },
      data: { wordData: JSON.parse(JSON.stringify(wd)) },
    });
    updated++;
    if (updated % 1000 === 0) console.log(`   ${updated}/${allSentences.length}...`);
  }

  console.log(`\n🎉 Done! ${updated} words enriched with fallback examples.`);
}

main().catch(e => { console.error("❌", e); process.exit(1); }).finally(() => prisma.$disconnect());
