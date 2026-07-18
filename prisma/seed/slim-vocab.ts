import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";
const adapter = new PrismaLibSql({ url: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Common basic words to filter out (middle school level)
const BASIC_WORDS = new Set([
  "a","an","the","i","you","he","she","it","we","they","me","him","her","us","them","my","your","his","its","our","their","mine","yours","hers","ours","theirs",
  "am","is","are","was","were","be","been","being","have","has","had","do","does","did","will","would","shall","should","can","could","may","might","must",
  "not","no","yes","and","or","but","if","so","as","at","by","for","from","in","into","of","on","to","with","about","after","before","between","during","over","under","without",
  "this","that","these","those","here","there","where","when","why","how","what","which","who","whom",
  "one","two","three","four","five","six","seven","eight","nine","ten","first","second","last",
  "apple","book","cat","dog","car","bus","pen","desk","door","window","table","chair","bed","room","house","school","teacher","student","boy","girl","man","woman","child","baby",
  "father","mother","brother","sister","family","friend","name","age","year","day","week","month","time","today","tomorrow","yesterday","morning","afternoon","evening","night",
  "breakfast","lunch","dinner","food","water","rice","milk","bread","egg","fish","meat","fruit","vegetable","drink","eat","cook",
  "big","small","long","short","tall","high","low","fast","slow","hot","cold","warm","cool","good","bad","new","old","right","wrong","easy","hard","happy","sad","beautiful","nice",
  "love","like","hate","want","need","get","go","come","make","take","see","look","hear","listen","read","write","speak","talk","say","tell","ask","answer","give","put","run","walk","sit","stand","open","close","begin","start","stop","turn","bring","buy","sell","pay","cost","help","work","play","use","try","think","know","feel","find","lose","keep","let","call","send","show","live","die",
  "red","blue","green","yellow","white","black","color","sun","moon","star","rain","snow","wind","spring","summer","autumn","winter","river","mountain","tree","flower","bird","animal",
  "body","head","face","eye","ear","nose","mouth","hand","foot","arm","leg","heart","back",
  "hello","goodbye","sorry","please","thank","welcome","excuse","morning","night",
  "zero","number","many","much","more","most","some","any","every","each","all","both","few","little","other","another","same","different",
  "also","too","very","just","only","even","still","already","yet","always","often","sometimes","never","now","then","soon","again","here","there",
  "country","city","town","village","street","road","home","world","people","life","thing","way","place","part","side","end","top","bottom","front",
  "air","fire","earth","light","dark","heavy","light","clean","dirty","dry","wet","full","empty","rich","poor","young","true","false","real",
  "kind","sort","type","piece","bit","lot","rest","half","whole","pair","group","set","list","class","team","game",
  "play","film","movie","music","song","dance","art","picture","photo","story","news","idea","word","question","problem","answer","example","fact","reason",
  "computer","phone","TV","radio","internet","email","letter","paper","card","key","bag","box","cup","glass","bottle","watch","clock","money","ticket",
  "weather","season","month","january","february","march","april","may","june","july","august","september","october","november","december",
  "monday","tuesday","wednesday","thursday","friday","saturday","sunday","weekend","holiday",
  "happy","angry","tired","hungry","thirsty","sick","well","fine","sorry","afraid","brave","clever","stupid","lazy","busy","free","ready","sure",
  "agree","believe","decide","enjoy","explain","forget","happen","hope","imagine","learn","mean","meet","mind","miss","move","notice","offer","pass","pick","point","promise","reach","remember","seem","share","smile","sound","stay","study","suggest","support","teach","touch","travel","visit","wait","wake","wish","wonder","worry",
  "bad","boring","brave","bright","calm","careful","cheap","clear","common","cool","correct","crazy","dear","deep","different","difficult","double","early","exciting","fair","famous","far","fat","favorite","final","flat","foreign","free","fresh","funny","future","general","glad","gold","great","green","half","handsome","healthy","heavy","helpful","honest","huge","human","ill","important","impossible","interesting","international","kind","large","late","lazy","legal","local","lonely","loud","lovely","lucky","mad","magic","main","medical","metal","modern","narrow","national","natural","near","necessary","nervous","noisy","normal","official","opposite","ordinary","past","patient","perfect","personal","physical","plastic","pleasant","polite","political","popular","possible","present","pretty","private","public","quick","quiet","rare","recent","regular","religious","responsible","rich","round","rude","safe","secret","serious","several","short","silly","similar","simple","single","sleepy","slim","smart","smooth","social","soft","solid","special","standard","strange","strong","stupid","sudden","sweet","tall","terrible","thick","thin","tiny","together","total","tough","traditional","ugly","unusual","useful","various","weak","western","whole","wide","wild","wise","wonderful","wooden","worth","wrong","yellow"
]);

const BASIC_SET = new Set(
  [...BASIC_WORDS].map(w => w.toLowerCase())
);

async function main() {
  console.log("🔪 Slimming vocabulary...\n");

  // Get all CET-4 and CET-6 sentences
  const courseIds = (await prisma.course.findMany({ where: { category: "exam" } })).map(c => c.id);

  const allSentences = await prisma.sentence.findMany({
    where: { chapter: { courseId: { in: courseIds } } },
    include: { chapter: { include: { course: { select: { title: true, level: true } } } } },
  });

  console.log(`   Total CET sentences: ${allSentences.length}`);

  // Filter: keep words NOT in basic list
  const kept: typeof allSentences = [];
  const removed: typeof allSentences = [];

  for (const s of allSentences) {
    const word = s.english.toLowerCase().trim();
    // Skip multi-word phrases and basic words
    if (word.includes(" ") || BASIC_SET.has(word)) {
      removed.push(s);
    } else {
      kept.push(s);
    }
  }

  console.log(`   Kept: ${kept.length} (non-basic core words)`);
  console.log(`   Removed: ${removed.length} (basic/simple words)`);

  // Delete removed sentences
  const removedIds = removed.map(s => s.id);
  if (removedIds.length > 0) {
    // Batch delete in chunks
    for (let i = 0; i < removedIds.length; i += 1000) {
      const chunk = removedIds.slice(i, i + 1000);
      await prisma.userProgress.deleteMany({ where: { sentenceId: { in: chunk } } });
      await prisma.sentence.deleteMany({ where: { id: { in: chunk } } });
    }
  }

  // Now re-organize remaining into chapters of 20
  // Delete empty chapters
  await prisma.chapter.deleteMany({
    where: { courseId: { in: courseIds }, sentences: { none: {} } },
  });

  // Clean up empty chapters
  const emptyChapters = await prisma.chapter.findMany({
    where: { courseId: { in: courseIds } },
    select: { id: true, _count: { select: { sentences: true } } },
  });
  for (const ch of emptyChapters) {
    if (ch._count.sentences === 0) {
      await prisma.chapter.delete({ where: { id: ch.id } });
    }
  }

  // Re-index chapters
  for (const cid of courseIds) {
    const chs = await prisma.chapter.findMany({
      where: { courseId: cid },
      orderBy: { sortOrder: "asc" },
    });
    for (let i = 0; i < chs.length; i++) {
      await prisma.chapter.update({
        where: { id: chs[i].id },
        data: { sortOrder: i + 1 },
      });
    }
  }

  // Update course descriptions
  for (const cid of courseIds) {
    const count = await prisma.sentence.count({ where: { chapter: { courseId: cid } } });
    await prisma.course.update({
      where: { id: cid },
      data: { description: `精选核心词汇 ${count} 词，剔除基础简单词，保留真题高频词，含真实例句+词组搭配。` },
    });
  }

  const finalCount = await prisma.sentence.count({ where: { chapter: { courseId: { in: courseIds } } } });
  console.log(`\n✅ Final vocabulary: ${finalCount} core words`);
  console.log(`   (Removed ${allSentences.length - finalCount} basic words)`);
}

main().catch(e => { console.error("❌", e); process.exit(1); }).finally(() => prisma.$disconnect());
