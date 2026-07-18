import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { RICH_WORD_DATA } from "./rich-word-data";

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";
const adapter = new PrismaLibSql({ url: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("📝 Enriching vocabulary with rich word data...");
  let count = 0;

  for (const [word, data] of Object.entries(RICH_WORD_DATA)) {
    const updated = await prisma.sentence.updateMany({
      where: { english: word },
      data: {
        phonetic: data.phonetic,
        phoneticUs: data.phoneticUs,
        syllables: data.syllables,
        wordData: JSON.parse(JSON.stringify(data.meanings)),
      },
    });
    if (updated.count > 0) {
      count += updated.count;
      console.log(`   ✅ ${word}: ${updated.count} record(s) updated`);
    }
  }

  console.log(`\n🎉 Done! ${count} sentences enriched with rich word data.`);
}

main()
  .catch((e) => { console.error("❌ Failed:", e); process.exit(1); })
  .finally(() => prisma.$disconnect());
