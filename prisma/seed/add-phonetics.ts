import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
const cmu = require("cmu-pronouncing-dictionary");

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";
const DATABASE_AUTH_TOKEN = process.env.DATABASE_AUTH_TOKEN || undefined;
const adapter = new PrismaLibSql({ url: DATABASE_URL, authToken: DATABASE_AUTH_TOKEN });
const prisma = new PrismaClient({ adapter });

// ARPABET → IPA mapping (simplified)
const ARPA_TO_IPA: Record<string, string> = {
  AA: "ɑː", AE: "æ", AH: "ʌ", AO: "ɔː", AW: "aʊ", AY: "aɪ",
  B: "b", CH: "tʃ", D: "d", DH: "ð", EH: "e", ER: "ɜːr",
  EY: "eɪ", F: "f", G: "ɡ", HH: "h", IH: "ɪ", IY: "iː",
  JH: "dʒ", K: "k", L: "l", M: "m", N: "n", NG: "ŋ",
  OW: "oʊ", OY: "ɔɪ", P: "p", R: "r", S: "s", SH: "ʃ",
  T: "t", TH: "θ", UH: "ʊ", UW: "uː", V: "v", W: "w",
  Y: "j", Z: "z", ZH: "ʒ",
};
// Stress markers
for (const k of Object.keys(ARPA_TO_IPA)) {
  ARPA_TO_IPA[k + "0"] = ARPA_TO_IPA[k];
  ARPA_TO_IPA[k + "1"] = "ˈ" + ARPA_TO_IPA[k];
  ARPA_TO_IPA[k + "2"] = "ˌ" + ARPA_TO_IPA[k];
}

function arpaToIpa(arpabet: string): string {
  const phonemes = arpabet.split(/\s+/);
  return "/" + phonemes.map(p => ARPA_TO_IPA[p] || p.toLowerCase()).join("") + "/";
}

function generateSyllables(word: string): string {
  return word.replace(/([aeiou])([^aeiou])/gi, "$1·$2").replace(/·$/, "").replace(/··/g, "·");
}

async function main() {
  console.log("📝 Adding phonetics from CMU Pronouncing Dictionary...\n");

  // Get all sentences without phonetics
  const sentences = await prisma.sentence.findMany({
    where: { phonetic: null },
    select: { id: true, english: true },
  });

  console.log(`   ${sentences.length} words without phonetics\n`);

  let updated = 0;
  let notFound = 0;

  for (let i = 0; i < sentences.length; i++) {
    const s = sentences[i];
    const lookup = s.english.toLowerCase().replace(/[^a-z]/g, "");

    // Skip multi-word phrases
    if (s.english.includes(" ") || lookup.length < 2) { notFound++; continue; }

    // CMU dict lookup (returns ARPABET string or null)
    const arpa = cmu.dictionary[lookup];
    if (arpa) {
      const ipa = arpaToIpa(typeof arpa === "string" ? arpa : arpa[0] || arpa);
      await prisma.sentence.update({
        where: { id: s.id },
        data: {
          phonetic: ipa,
          phoneticUs: ipa,
          syllables: generateSyllables(s.english),
        },
      });
      updated++;
    } else {
      notFound++;
    }

    if ((i + 1) % 1000 === 0) {
      console.log(`   Progress: ${i + 1}/${sentences.length} (${updated} updated, ${notFound} not found)`);
    }
  }

  console.log(`\n🎉 Done! ${updated} words enriched with phonetics, ${notFound} not found in CMU dict`);
}

main()
  .catch((e) => { console.error("❌ Failed:", e); process.exit(1); })
  .finally(() => prisma.$disconnect());
