import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";

const adapter = new PrismaLibSql({
  url: DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 开始填充种子数据...");

  // Clean existing data
  await prisma.checkIn.deleteMany();
  await prisma.studyRecord.deleteMany();
  await prisma.userProgress.deleteMany();
  await prisma.sentence.deleteMany();
  await prisma.chapter.deleteMany();
  await prisma.course.deleteMany();

  // ── Course 1: 日常英语 ──
  const dailyCourse = await prisma.course.create({
    data: {
      title: "日常英语 100 句",
      description: "涵盖问候、购物、餐饮等日常场景，适合英语初学者建立基础语感。",
      level: "beginner",
      category: "daily",
      sortOrder: 1,
    },
  });

  const dailyChapters = [
    { title: "问候与介绍", sentences: [
      { en: "Hello, how are you?", zh: "你好，你怎么样？", chunks: ["Hello", ",", "how", "are", "you", "?"] },
      { en: "Nice to meet you.", zh: "很高兴认识你。", chunks: ["Nice", "to", "meet", "you", "."] },
      { en: "My name is John.", zh: "我的名字是约翰。", chunks: ["My", "name", "is", "John", "."] },
      { en: "Where are you from?", zh: "你来自哪里？", chunks: ["Where", "are", "you", "from", "?"] },
      { en: "I am from China.", zh: "我来自中国。", chunks: ["I", "am", "from", "China", "."] },
      { en: "What do you do?", zh: "你是做什么的？", chunks: ["What", "do", "you", "do", "?"] },
      { en: "I am a student.", zh: "我是一名学生。", chunks: ["I", "am", "a", "student", "."] },
      { en: "Have a nice day!", zh: "祝你有美好的一天！", chunks: ["Have", "a", "nice", "day", "!"] },
      { en: "See you later.", zh: "待会见。", chunks: ["See", "you", "later", "."] },
      { en: "Good night and sweet dreams.", zh: "晚安，好梦。", chunks: ["Good", "night", "and", "sweet", "dreams", "."] },
    ]},
    { title: "购物场景", sentences: [
      { en: "How much is this?", zh: "这个多少钱？", chunks: ["How", "much", "is", "this", "?"] },
      { en: "Can I pay by credit card?", zh: "我可以用信用卡支付吗？", chunks: ["Can", "I", "pay", "by", "credit", "card", "?"] },
      { en: "I am just looking, thanks.", zh: "我只是看看，谢谢。", chunks: ["I", "am", "just", "looking", ",", "thanks", "."] },
      { en: "Do you have this in a larger size?", zh: "这个有大一号的吗？", chunks: ["Do", "you", "have", "this", "in", "a", "larger", "size", "?"] },
      { en: "Where is the fitting room?", zh: "试衣间在哪里？", chunks: ["Where", "is", "the", "fitting", "room", "?"] },
      { en: "Could you give me a discount?", zh: "能给我打折吗？", chunks: ["Could", "you", "give", "me", "a", "discount", "?"] },
      { en: "I would like to return this item.", zh: "我想退掉这件商品。", chunks: ["I", "would", "like", "to", "return", "this", "item", "."] },
      { en: "Please show me that one.", zh: "请给我看看那个。", chunks: ["Please", "show", "me", "that", "one", "."] },
      { en: "It fits perfectly!", zh: "非常合身！", chunks: ["It", "fits", "perfectly", "!"] },
      { en: "Keep the change.", zh: "不用找了。", chunks: ["Keep", "the", "change", "."] },
    ]},
    { title: "餐厅点餐", sentences: [
      { en: "I would like to order now.", zh: "我想现在点餐。", chunks: ["I", "would", "like", "to", "order", "now", "."] },
      { en: "What do you recommend?", zh: "你有什么推荐？", chunks: ["What", "do", "you", "recommend", "?"] },
      { en: "Could I see the menu, please?", zh: "请给我看一下菜单。", chunks: ["Could", "I", "see", "the", "menu", ",", "please", "?"] },
      { en: "I would like a cup of coffee.", zh: "我想要一杯咖啡。", chunks: ["I", "would", "like", "a", "cup", "of", "coffee", "."] },
      { en: "Medium rare, please.", zh: "五分熟，谢谢。", chunks: ["Medium", "rare", ",", "please", "."] },
      { en: "Can I have the bill?", zh: "可以把账单给我吗？", chunks: ["Can", "I", "have", "the", "bill", "?"] },
      { en: "It was delicious!", zh: "太好吃了！", chunks: ["It", "was", "delicious", "!"] },
      { en: "I am allergic to peanuts.", zh: "我对花生过敏。", chunks: ["I", "am", "allergic", "to", "peanuts", "."] },
      { en: "Is service charge included?", zh: "包含服务费吗？", chunks: ["Is", "service", "charge", "included", "?"] },
      { en: "Could I have some water, please?", zh: "请给我一些水。", chunks: ["Could", "I", "have", "some", "water", ",", "please", "?"] },
    ]},
  ];

  // ── Course 2: 职场英语 ──
  const bizCourse = await prisma.course.create({
    data: {
      title: "职场英语 100 句",
      description: "涵盖会议、邮件、商务沟通等职场场景，帮助你自信应对工作场合的英语交流。",
      level: "intermediate",
      category: "business",
      sortOrder: 2,
    },
  });

  const bizChapters = [
    { title: "商务会议", sentences: [
      { en: "Let us get started with the meeting.", zh: "我们开始开会吧。", chunks: ["Let", "us", "get", "started", "with", "the", "meeting", "."] },
      { en: "I would like to share my screen.", zh: "我想共享我的屏幕。", chunks: ["I", "would", "like", "to", "share", "my", "screen", "."] },
      { en: "Could you please mute your microphone?", zh: "请把你麦克风静音。", chunks: ["Could", "you", "please", "mute", "your", "microphone", "?"] },
      { en: "I have a question about this point.", zh: "关于这一点我有个问题。", chunks: ["I", "have", "a", "question", "about", "this", "point", "."] },
      { en: "Let us take a five-minute break.", zh: "我们休息五分钟。", chunks: ["Let", "us", "take", "a", "five-minute", "break", "."] },
      { en: "Can you elaborate on that idea?", zh: "你能详细说明一下那个想法吗？", chunks: ["Can", "you", "elaborate", "on", "that", "idea", "?"] },
      { en: "I completely agree with your assessment.", zh: "我完全同意你的评估。", chunks: ["I", "completely", "agree", "with", "your", "assessment", "."] },
      { en: "Let us circle back to this topic later.", zh: "我们稍后再回到这个话题。", chunks: ["Let", "us", "circle", "back", "to", "this", "topic", "later", "."] },
      { en: "The deadline is next Friday.", zh: "截止日期是下周五。", chunks: ["The", "deadline", "is", "next", "Friday", "."] },
      { en: "Thank you all for your valuable input.", zh: "感谢大家的宝贵意见。", chunks: ["Thank", "you", "all", "for", "your", "valuable", "input", "."] },
    ]},
    { title: "商务邮件", sentences: [
      { en: "I hope this email finds you well.", zh: "希望这封邮件收到时你一切安好。", chunks: ["I", "hope", "this", "email", "finds", "you", "well", "."] },
      { en: "Please find the attached file.", zh: "请查看附件。", chunks: ["Please", "find", "the", "attached", "file", "."] },
      { en: "I am writing to follow up on our conversation.", zh: "我写信是想跟进我们的谈话。", chunks: ["I", "am", "writing", "to", "follow", "up", "on", "our", "conversation", "."] },
      { en: "Looking forward to hearing from you.", zh: "期待收到你的回信。", chunks: ["Looking", "forward", "to", "hearing", "from", "you", "."] },
      { en: "Please let me know if you have any questions.", zh: "如有任何问题请告诉我。", chunks: ["Please", "let", "me", "know", "if", "you", "have", "any", "questions", "."] },
      { en: "I sincerely apologize for the delay.", zh: "我对延迟表示诚挚的歉意。", chunks: ["I", "sincerely", "apologize", "for", "the", "delay", "."] },
      { en: "Thank you for your prompt response.", zh: "感谢你的快速回复。", chunks: ["Thank", "you", "for", "your", "prompt", "response", "."] },
      { en: "I would like to schedule a meeting for next week.", zh: "我想下周安排一个会议。", chunks: ["I", "would", "like", "to", "schedule", "a", "meeting", "for", "next", "week", "."] },
      { en: "Please keep me in the loop.", zh: "请随时通知我进展。", chunks: ["Please", "keep", "me", "in", "the", "loop", "."] },
      { en: "I appreciate your understanding.", zh: "感谢你的理解。", chunks: ["I", "appreciate", "your", "understanding", "."] },
    ]},
  ];

  // ── Course 3: 学术英语 ──
  const acadCourse = await prisma.course.create({
    data: {
      title: "学术英语精选",
      description: "精选学术论文和演讲中的经典表达，帮助你提升学术写作和口语能力。",
      level: "advanced",
      category: "academic",
      sortOrder: 3,
    },
  });

  const acadChapters = [
    { title: "学术写作", sentences: [
      { en: "This study aims to investigate the relationship between diet and health.", zh: "本研究旨在调查饮食与健康之间的关系。", chunks: ["This", "study", "aims", "to", "investigate", "the", "relationship", "between", "diet", "and", "health", "."] },
      { en: "The results indicate a significant correlation.", zh: "结果表明存在显著相关性。", chunks: ["The", "results", "indicate", "a", "significant", "correlation", "."] },
      { en: "Further research is needed to confirm these findings.", zh: "需要进一步的研究来证实这些发现。", chunks: ["Further", "research", "is", "needed", "to", "confirm", "these", "findings", "."] },
      { en: "It is widely acknowledged that climate change poses a serious threat.", zh: "人们普遍认为气候变化构成严重威胁。", chunks: ["It", "is", "widely", "acknowledged", "that", "climate", "change", "poses", "a", "serious", "threat", "."] },
      { en: "The methodology employed in this research is qualitative.", zh: "本研究采用的方法是定性的。", chunks: ["The", "methodology", "employed", "in", "this", "research", "is", "qualitative", "."] },
      { en: "In conclusion, the hypothesis was partially supported.", zh: "总之，假设得到了部分支持。", chunks: ["In", "conclusion", ",", "the", "hypothesis", "was", "partially", "supported", "."] },
      { en: "A comprehensive review of the literature was conducted.", zh: "我们对文献进行了全面回顾。", chunks: ["A", "comprehensive", "review", "of", "the", "literature", "was", "conducted", "."] },
      { en: "The sample size was limited to two hundred participants.", zh: "样本量限制为200名参与者。", chunks: ["The", "sample", "size", "was", "limited", "to", "two", "hundred", "participants", "."] },
      { en: "These findings have important implications for policy makers.", zh: "这些发现对政策制定者具有重要意义。", chunks: ["These", "findings", "have", "important", "implications", "for", "policy", "makers", "."] },
      { en: "The data was analyzed using statistical software.", zh: "数据使用统计软件进行了分析。", chunks: ["The", "data", "was", "analyzed", "using", "statistical", "software", "."] },
    ]},
  ];

  // Create chapters and sentences for all courses
  const allCourses = [
    { course: dailyCourse, chapters: dailyChapters, difficulty: 1 },
    { course: bizCourse, chapters: bizChapters, difficulty: 2 },
    { course: acadCourse, chapters: acadChapters, difficulty: 3 },
  ];

  for (const { course, chapters, difficulty } of allCourses) {
    for (let i = 0; i < chapters.length; i++) {
      const ch = chapters[i];
      const chapter = await prisma.chapter.create({
        data: { courseId: course.id, title: ch.title, sortOrder: i + 1 },
      });
      for (let j = 0; j < ch.sentences.length; j++) {
        const s = ch.sentences[j];
        await prisma.sentence.create({
          data: {
            chapterId: chapter.id,
            english: s.en,
            chinese: s.zh,
            chunks: JSON.stringify(s.chunks),
            difficulty,
            sortOrder: j + 1,
          },
        });
      }
    }
  }

  console.log("✅ 种子数据填充完成!");
  const totalChapters = dailyChapters.length + bizChapters.length + acadChapters.length;
  const totalSentences = dailyChapters.reduce((a, c) => a + c.sentences.length, 0)
    + bizChapters.reduce((a, c) => a + c.sentences.length, 0)
    + acadChapters.reduce((a, c) => a + c.sentences.length, 0);
  console.log(`   - ${3} 门课程`);
  console.log(`   - ${totalChapters} 个章节`);
  console.log(`   - ${totalSentences} 个句子`);
}

main()
  .catch((e) => {
    console.error("❌ 种子数据填充失败:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
