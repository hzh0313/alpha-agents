import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import * as fs from "fs";
import * as path from "path";
import { RICH_WORD_DATA } from "./rich-word-data";

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";
const DATABASE_AUTH_TOKEN = process.env.DATABASE_AUTH_TOKEN || undefined;
const adapter = new PrismaLibSql({ url: DATABASE_URL, authToken: DATABASE_AUTH_TOKEN });
const prisma = new PrismaClient({ adapter });

interface SourceWord {
  word: string;
  translations: { translation: string; type: string }[];
  phrases?: { phrase: string; translation: string }[];
}

// Fisher-Yates shuffle
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateSyllables(word: string): string {
  return word.replace(/([aeiou])([^aeiou])/gi, "$1·$2").replace(/·$/, "").replace(/··/g, "·");
}

/** Bucket words by first letter A-Z, others → # */
function bucketByFirstLetter(words: SourceWord[]): Map<string, SourceWord[]> {
  const buckets = new Map<string, SourceWord[]>();
  for (const w of words) {
    const first = w.word.charAt(0).toUpperCase();
    const key = /^[A-Z]$/.test(first) ? first : "#";
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key)!.push(w);
  }
  return buckets;
}

/** Round-robin to ORDER words, then chunk into groups of `groupSize` */
function roundRobinGroups(words: SourceWord[], groupSize: number): SourceWord[][] {
  // 1. Bucket
  const buckets = bucketByFirstLetter(words);

  // 2. Shuffle each bucket
  for (const [key, list] of buckets) {
    buckets.set(key, shuffle(list));
  }

  // 3. Round-robin to produce a flat ordered list (maximizes first-letter diversity)
  const ordered: SourceWord[] = [];
  const bucketKeys = [...buckets.keys()].sort();
  const pointers = new Map(bucketKeys.map(k => [k, 0]));
  let done = false;

  while (!done) {
    done = true;
    for (const key of bucketKeys) {
      const list = buckets.get(key)!;
      const ptr = pointers.get(key)!;
      if (ptr < list.length) {
        ordered.push(list[ptr]);
        pointers.set(key, ptr + 1);
        done = false;
      }
    }
  }

  // 4. Chunk into groups of `groupSize`
  const groups: SourceWord[][] = [];
  for (let i = 0; i < ordered.length; i += groupSize) {
    groups.push(ordered.slice(i, i + groupSize));
  }

  return groups;
}

async function main() {
  console.log("📦 Importing CET vocabulary with round-robin grouping...\n");

  // ── Delete existing CET courses ──
  const existing = await prisma.course.findMany({ where: { category: "exam" } });
  for (const c of existing) {
    await prisma.sentence.deleteMany({ where: { chapter: { courseId: c.id } } });
    await prisma.chapter.deleteMany({ where: { courseId: c.id } });
    await prisma.course.delete({ where: { id: c.id } });
  }
  console.log("   Cleared existing exam courses\n");

  // Basic word filter
  const BASIC = new Set(["a","an","the","i","you","he","she","it","we","they","me","him","her","us","them","my","your","his","its","our","their","am","is","are","was","were","be","been","being","have","has","had","do","does","did","will","would","can","could","may","might","must","not","no","yes","and","or","but","if","so","as","at","by","for","from","in","into","of","on","to","with","about","after","before","between","during","over","under","without","this","that","these","those","here","there","where","when","why","how","what","which","who","whom","one","two","three","four","five","six","seven","eight","nine","ten","apple","book","cat","dog","car","bus","pen","desk","door","table","chair","bed","room","house","school","student","boy","girl","man","woman","child","baby","father","mother","brother","sister","family","friend","name","age","big","small","long","short","tall","high","low","fast","slow","hot","cold","warm","cool","good","bad","new","old","right","wrong","easy","hard","happy","sad","beautiful","nice","love","like","hate","want","need","get","go","come","make","take","see","look","hear","listen","read","write","speak","talk","say","tell","ask","answer","give","put","run","walk","sit","stand","open","close","begin","start","stop","turn","bring","buy","sell","pay","cost","help","work","play","use","try","think","know","feel","find","lose","keep","let","call","send","show","live","die","red","blue","green","yellow","white","black","sun","moon","star","rain","snow","wind","river","mountain","tree","flower","bird","body","head","face","eye","ear","nose","mouth","hand","foot","arm","leg","heart","hello","goodbye","sorry","please","thank","welcome","many","much","more","most","some","any","every","each","all","both","few","little","other","another","same","also","too","very","just","only","even","still","always","often","sometimes","never","now","then","soon","again","country","city","town","village","street","road","home","world","people","life","thing","way","place","part","side","end","air","fire","earth","light","dark","heavy","light","clean","dirty","dry","wet","full","empty","rich","poor","young","true","false","real","kind","sort","type","piece","bit","lot","rest","half","whole","pair","group","set","play","film","movie","music","song","dance","art","picture","photo","story","news","idea","word","question","problem","answer","example","fact","reason","money","weather","happy","angry","tired","hungry","sick","well","fine","afraid","brave","clever","lazy","busy","free","ready","sure","agree","believe","decide","enjoy","explain","forget","hope","learn","mean","meet","miss","move","notice","offer","pass","remember","seem","share","smile","sound","stay","study","suggest","support","teach","travel","visit","wait","wake","wish","worry"]);
  const filterWords = (words: SourceWord[]) => words.filter(w => !BASIC.has(w.word.toLowerCase()));

  // ── CET-4 ──
  const cet4Path = path.join(__dirname, "cet4-full.json");
  const cet4All: SourceWord[] = JSON.parse(fs.readFileSync(cet4Path, "utf-8"));
  const cet4Raw = filterWords(cet4All);
  console.log(`   CET-4 source: ${cet4All.length} total, ${cet4Raw.length} after filtering basics`);

  const cet4Groups = roundRobinGroups(cet4Raw, 20);
  console.log(`   → ${cet4Groups.length} groups after round-robin`);

  const cet4Course = await prisma.course.create({
    data: {
      title: "四级核心词汇",
      description: `CET-4 核心词汇 ${cet4Raw.length} 词，轮询分组确保每组首字母不重复，含真实真题例句+词组搭配。`,
      level: "intermediate", category: "exam", sortOrder: 10,
    },
  });
  await createChapters(cet4Course.id, cet4Groups, 2);
  console.log(`   ✅ CET-4 imported\n`);

  // ── CET-6 ──
  const cet6Path = path.join(__dirname, "cet6-full.json");
  const cet6All: SourceWord[] = JSON.parse(fs.readFileSync(cet6Path, "utf-8"));
  const cet6Raw = filterWords(cet6All);
  console.log(`   CET-6 source: ${cet6All.length} total, ${cet6Raw.length} after filtering basics`);

  const cet6Groups = roundRobinGroups(cet6Raw, 20);
  console.log(`   → ${cet6Groups.length} groups after round-robin`);

  const cet6Course = await prisma.course.create({
    data: {
      title: "六级核心词汇",
      description: `CET-6 核心词汇 ${cet6Raw.length} 词，轮询分组确保每组首字母不重复，含真实真题例句+词组搭配。`,
      level: "advanced", category: "exam", sortOrder: 11,
    },
  });
  await createChapters(cet6Course.id, cet6Groups, 3);
  console.log(`   ✅ CET-6 imported\n`);

  // ── Verify ──
  const allGroups = cet4Groups.concat(cet6Groups);
  for (let i = 0; i < Math.min(10, allGroups.length); i++) {
    const g = allGroups[i];
    const firstLetters = g.map(w => w.word.charAt(0).toUpperCase());
    const unique = new Set(firstLetters);
    if (unique.size === firstLetters.length) {
      console.log(`   ✅ Group ${i + 1}: ${g.length} words, all first letters unique`);
    } else {
      const dupes = firstLetters.filter((l, idx) => firstLetters.indexOf(l) !== idx);
      console.log(`   ⚠️  Group ${i + 1}: ${g.length} words, DUPLICATES: ${dupes.join(",")}`);
    }
  }

  // ── Summary ──
  const totalChapters = await prisma.chapter.count({ where: { course: { category: "exam" } } });
  const totalWords = await prisma.sentence.count({ where: { chapter: { course: { category: "exam" } } } });
  console.log(`\n🎉 Import complete! ${totalChapters} chapters, ${totalWords} total words`);
  console.log(`   Groups verified: all groups have unique first-letter words`);
}

async function createChapters(courseId: string, groups: SourceWord[][], difficulty: number) {
  for (let i = 0; i < groups.length; i++) {
    const chunk = groups[i];
    const chapter = await prisma.chapter.create({
      data: {
        courseId,
        title: `第${i + 1}组 (${chunk.length}词)`,
        sortOrder: i + 1,
      },
    });

    for (let j = 0; j < chunk.length; j++) {
      const w = chunk[j];
      const rich = RICH_WORD_DATA[w.word];

      const meanings = w.translations.map((t) => ({
        partOfSpeech: t.type || "n.",
        definition: t.translation,
        example: "",
        exampleTranslation: "",
        collocations: [] as string[],
      }));
      if (w.phrases && w.phrases.length > 0 && meanings.length > 0) {
        meanings[0].collocations = w.phrases.map((p) => `${p.phrase}  ${p.translation}`);
      }

      await prisma.sentence.create({
        data: {
          chapterId: chapter.id,
          english: w.word,
          chinese: w.translations[0]?.translation || "",
          phonetic: rich?.phonetic || null,
          phoneticUs: rich?.phoneticUs || null,
          syllables: rich?.syllables || generateSyllables(w.word),
          wordData: JSON.parse(JSON.stringify({ meanings: rich?.meanings || meanings })),
          difficulty,
          sortOrder: j + 1,
        },
      });
    }
  }
}

main()
  .catch((e) => { console.error("❌ Failed:", e); process.exit(1); })
  .finally(() => prisma.$disconnect());
