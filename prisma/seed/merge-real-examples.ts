import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import * as fs from "fs";
import * as path from "path";

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";
const adapter = new PrismaLibSql({ url: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

interface SourceEntry {
  wordRank: number;
  headWord: string;
  content: {
    word: {
      wordHead: string;
      content: {
        sentence?: { sentences?: { sContent: string; sCn: string }[] };
        realExamSentence?: { sentences?: { sContent: string; sCn: string }[] };
      };
    };
  };
}

async function main() {
  // Find all JSON files
  const dataDir = __dirname;
  const jsonFiles = fs.readdirSync(dataDir).filter(f => f.endsWith('.json') && !f.startsWith('cet'));
  // Also check subdirs
  const allFiles: string[] = [];
  for (const f of jsonFiles) allFiles.push(path.join(dataDir, f));
  for (const d of fs.readdirSync(dataDir)) {
    const full = path.join(dataDir, d);
    if (fs.statSync(full).isDirectory()) {
      for (const f of fs.readdirSync(full)) {
        if (f.endsWith('.json')) allFiles.push(path.join(full, f));
      }
    }
  }

  console.log(`📚 Found ${allFiles.length} JSON files\n`);

  // Build example map from all sources
  const exampleMap = new Map<string, { en: string; zh: string }[]>();

  for (const file of allFiles) {
    try {
      const raw = fs.readFileSync(file, 'utf-8');
      // Handle JSONL format (newline-delimited JSON objects)
      const lines = raw.split('\n').filter(l => l.trim());
      const entries: SourceEntry[] = [];
      for (const line of lines) {
        try { entries.push(JSON.parse(line)); } catch {}
      }

      for (const entry of entries) {
        if (!entry.headWord) continue;
        const word = entry.headWord.toLowerCase().trim();
        const examples: { en: string; zh: string }[] = [];

        const sentences = entry.content?.word?.content?.sentence?.sentences || [];
        const examSentences = entry.content?.word?.content?.realExamSentence?.sentences || [];

        // Prefer regular sentences, fall back to exam sentences
        for (const s of sentences.slice(0, 2)) {
          if (s.sContent) examples.push({ en: s.sContent, zh: s.sCn || "" });
        }
        if (examples.length < 2) {
          for (const s of examSentences.slice(0, 2 - examples.length)) {
            if (s.sContent) examples.push({ en: s.sContent, zh: s.sCn || "" });
          }
        }

        if (examples.length > 0) exampleMap.set(word, examples);
      }
    } catch (e: any) {
      console.log(`   ⚠️ Skipped ${file}: ${e.message}`);
    }
  }

  console.log(`   Built example map: ${exampleMap.size} words with examples\n`);

  // Update database
  let updated = 0;
  let notFound = 0;

  for (const [word, examples] of exampleMap) {
    const sentences = await prisma.sentence.findMany({
      where: { english: word },
      select: { id: true, english: true, wordData: true },
    });

    for (const s of sentences) {
      const wd = (s.wordData as any) || {};
      wd.examples = examples;

      // Also update first meaning's example
      if (wd.meanings?.length > 0) {
        wd.meanings[0].example = examples[0]?.en || "";
        wd.meanings[0].exampleTranslation = examples[0]?.zh || "";
        if (wd.meanings.length > 1 && examples.length > 1) {
          wd.meanings[1].example = examples[1]?.en || "";
          wd.meanings[1].exampleTranslation = examples[1]?.zh || "";
        }
      }

      await prisma.sentence.update({
        where: { id: s.id },
        data: { wordData: JSON.parse(JSON.stringify(wd)) },
      });
      updated++;
    }

    if (sentences.length === 0) notFound++;
  }

  console.log(`\n🎉 Done! ${updated} sentences updated with real examples.`);
  console.log(`   ${notFound} source words not found in database.`);
}

main().catch(e => { console.error("❌", e); process.exit(1); }).finally(() => prisma.$disconnect());
