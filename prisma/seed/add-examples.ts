import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";
const adapter = new PrismaLibSql({ url: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Common example sentences for CET-4/6 words
const EXAMPLE_SENTENCES: Record<string, { en: string; zh: string }[]> = {
  abandon: [{ en: "They had to abandon the sinking ship.", zh: "他们不得不弃船逃生。" }, { en: "Never abandon your dreams.", zh: "永远不要放弃你的梦想。" }],
  absorb: [{ en: "Plants absorb nutrients from the soil.", zh: "植物从土壤中吸收养分。" }, { en: "I tried to absorb as much information as possible.", zh: "我试图尽可能多地吸收信息。" }],
  abstract: [{ en: "Beauty is an abstract concept.", zh: "美是一个抽象的概念。" }, { en: "Please write an abstract of your research paper.", zh: "请写一份研究报告的摘要。" }],
  access: [{ en: "Only authorized personnel have access to this area.", zh: "只有授权人员可以进入这个区域。" }, { en: "Students need access to online learning resources.", zh: "学生需要访问在线学习资源。" }],
  achieve: [{ en: "She worked hard to achieve her goals.", zh: "她努力工作以实现自己的目标。" }, { en: "The company achieved record profits this year.", zh: "公司今年实现了创纪录的利润。" }],
  acquire: [{ en: "It takes time to acquire new skills.", zh: "掌握新技能需要时间。" }, { en: "The museum acquired a valuable painting.", zh: "博物馆获得了一幅珍贵的画作。" }],
  adapt: [{ en: "Animals must adapt to survive in changing environments.", zh: "动物必须适应不断变化的环境才能生存。" }, { en: "The movie was adapted from a bestselling novel.", zh: "这部电影改编自一本畅销小说。" }],
  advance: [{ en: "Technology continues to advance at a rapid pace.", zh: "技术继续快速进步。" }, { en: "We need to make advance preparations for the conference.", zh: "我们需要为会议做提前准备。" }],
  benefit: [{ en: "Regular exercise has many health benefits.", zh: "定期锻炼对健康有很多好处。" }, { en: "Everyone will benefit from this new policy.", zh: "每个人都将从这项新政策中受益。" }],
  challenge: [{ en: "This math problem is a real challenge.", zh: "这道数学题是一个真正的挑战。" }, { en: "She challenged the traditional way of thinking.", zh: "她挑战了传统的思维方式。" }],
  community: [{ en: "The local community came together to help after the disaster.", zh: "灾难发生后，当地社区团结起来提供帮助。" }, { en: "Online communities have changed how we socialize.", zh: "在线社区改变了我们的社交方式。" }],
  complex: [{ en: "The human brain is incredibly complex.", zh: "人类大脑极其复杂。" }, { en: "They built a new shopping complex downtown.", zh: "他们在市中心建了一个新的购物中心。" }],
  contribute: [{ en: "Everyone can contribute to protecting the environment.", zh: "每个人都可以为保护环境做出贡献。" }, { en: "She contributed an article to the magazine.", zh: "她给杂志投了一篇文章。" }],
  critical: [{ en: "It is critical that we find a solution quickly.", zh: "我们尽快找到解决方案至关重要。" }, { en: "She is too critical of her own work.", zh: "她对自己的工作太挑剔了。" }],
  decline: [{ en: "The number of smokers has declined steadily.", zh: "吸烟者的数量稳步下降。" }, { en: "I had to decline his invitation due to work.", zh: "由于工作原因，我不得不拒绝他的邀请。" }],
  demonstrate: [{ en: "The experiment demonstrated the theory was correct.", zh: "实验证明了这个理论是正确的。" }, { en: "Thousands demonstrated against the new law.", zh: "数千人示威反对新法律。" }],
  diverse: [{ en: "Our team is culturally diverse.", zh: "我们的团队文化多元。" }, { en: "The region has a diverse range of wildlife.", zh: "该地区有各种各样的野生动物。" }],
  domestic: [{ en: "She prefers domestic travel to international travel.", zh: "比起国际旅行，她更喜欢国内旅行。" }, { en: "Domestic violence is a serious social issue.", zh: "家庭暴力是一个严重的社会问题。" }],
  dominate: [{ en: "One company dominates the smartphone market.", zh: "一家公司主导着智能手机市场。" }, { en: "She tends to dominate every conversation.", zh: "她往往主导每一次对话。" }],
  eliminate: [{ en: "We need to eliminate all sources of error.", zh: "我们需要消除所有的错误来源。" }, { en: "The team was eliminated in the first round.", zh: "这个团队在第一轮就被淘汰了。" }],
  embrace: [{ en: "We should embrace new technologies with an open mind.", zh: "我们应该以开放的心态拥抱新技术。" }, { en: "She gave her mother a warm embrace.", zh: "她给了母亲一个温暖的拥抱。" }],
  emerge: [{ en: "A new trend is emerging in the fashion industry.", zh: "时尚行业正在出现一种新趋势。" }, { en: "He emerged from the room looking exhausted.", zh: "他从房间里出来，看起来很疲惫。" }],
  enable: [{ en: "This scholarship enabled her to attend university.", zh: "这笔奖学金使她能够上大学。" }, { en: "The new software enables faster data processing.", zh: "新软件能够更快地处理数据。" }],
  encounter: [{ en: "We encountered many difficulties during the journey.", zh: "我们在旅途中遇到了许多困难。" }, { en: "It was a chance encounter that changed my life.", zh: "那是一次改变了我人生的偶然相遇。" }],
  encourage: [{ en: "Parents should encourage their children to read more.", zh: "父母应该鼓励孩子多读书。" }, { en: "The government is encouraging investment in renewable energy.", zh: "政府正在鼓励对可再生能源的投资。" }],
  engage: [{ en: "We need to engage more people in community activities.", zh: "我们需要让更多人参与社区活动。" }, { en: "The new movie really engaged the audience.", zh: "这部新电影真正吸引了观众。" }],
  enormous: [{ en: "The project has enormous potential for success.", zh: "这个项目有巨大的成功潜力。" }, { en: "The bridge is an enormous engineering achievement.", zh: "这座桥是一项巨大的工程成就。" }],
  ensure: [{ en: "Please ensure all doors are locked before leaving.", zh: "离开前请确保所有门都锁好了。" }, { en: "We must ensure equal opportunities for everyone.", zh: "我们必须确保每个人机会平等。" }],
  enterprise: [{ en: "She started her own enterprise at the age of 25.", zh: "她25岁时创办了自己的企业。" }, { en: "It was a bold enterprise that required courage.", zh: "这是一项需要勇气的大胆事业。" }],
  enthusiasm: [{ en: "His enthusiasm for learning is truly inspiring.", zh: "他学习的热情真的很鼓舞人心。" }, { en: "The proposal was met with little enthusiasm.", zh: "这个提议没有引起多少热情。" }],
  essential: [{ en: "Water is essential for all living things.", zh: "水是所有生物必不可少的。" }, { en: "It is essential that you arrive on time.", zh: "你准时到达至关重要。" }],
  establish: [{ en: "The company was established in 1990.", zh: "这家公司成立于1990年。" }, { en: "We need to establish clear rules from the start.", zh: "我们需要从一开始就建立明确的规则。" }],
  evidence: [{ en: "There is no evidence to support his claim.", zh: "没有证据支持他的说法。" }, { en: "Scientists have found new evidence of water on Mars.", zh: "科学家发现了火星上有水的新证据。" }],
  eventually: [{ en: "If you keep practicing, you will eventually succeed.", zh: "如果你继续练习，最终会成功。" }, { en: "The problem was eventually resolved after many discussions.", zh: "经过多次讨论，问题最终得到了解决。" }],
  expand: [{ en: "The company plans to expand into overseas markets.", zh: "公司计划扩展到海外市场。" }, { en: "Metals expand when heated and contract when cooled.", zh: "金属热胀冷缩。" }],
  explore: [{ en: "We spent the day exploring the ancient city.", zh: "我们花了一天时间探索这座古城。" }, { en: "Scientists are exploring new ways to treat the disease.", zh: "科学家正在探索治疗这种疾病的新方法。" }],
  feature: [{ en: "The new phone has many advanced features.", zh: "这款新手机有许多先进的功能。" }, { en: "The film features an all-star cast.", zh: "这部电影以全明星阵容为特色。" }],
  flexible: [{ en: "We offer flexible working hours for all employees.", zh: "我们为所有员工提供灵活的工作时间。" }, { en: "You need to be more flexible in your approach.", zh: "你的方法需要更灵活一些。" }],
  focus: [{ en: "You should focus on what's really important.", zh: "你应该专注于真正重要的事情。" }, { en: "The focus of today's meeting is cost reduction.", zh: "今天会议的重点是降低成本。" }],
  global: [{ en: "Climate change is a global challenge.", zh: "气候变化是一个全球性的挑战。" }, { en: "The company has a global network of offices.", zh: "公司在全球拥有办事处网络。" }],
  identify: [{ en: "Can you identify the person in this photo?", zh: "你能认出这张照片中的人吗？" }, { en: "We need to identify the root cause of the problem.", zh: "我们需要找出问题的根本原因。" }],
  implement: [{ en: "The government plans to implement new regulations next year.", zh: "政府计划明年实施新规定。" }, { en: "The plan is difficult to implement in practice.", zh: "这个计划在实践中很难实施。" }],
  influence: [{ en: "Social media has a huge influence on young people.", zh: "社交媒体对年轻人有巨大影响。" }, { en: "His work was greatly influenced by his travels.", zh: "他的作品深受旅行影响。" }],
  invest: [{ en: "The company plans to invest in new technology.", zh: "公司计划投资新技术。" }, { en: "Investing in education is investing in the future.", zh: "投资教育就是投资未来。" }],
  involve: [{ en: "The job involves a lot of international travel.", zh: "这份工作涉及很多国际旅行。" }, { en: "We want to involve more parents in school activities.", zh: "我们希望让更多家长参与学校活动。" }],
  launch: [{ en: "The company will launch its new product next week.", zh: "公司下周将推出新产品。" }, { en: "The rocket was successfully launched into space.", zh: "火箭成功发射进入太空。" }],
  maintain: [{ en: "It's important to maintain a healthy lifestyle.", zh: "保持健康的生活方式很重要。" }, { en: "The building is well maintained.", zh: "这栋建筑维护得很好。" }],
  massive: [{ en: "There has been a massive increase in demand.", zh: "需求出现了大幅增长。" }, { en: "The project requires a massive amount of funding.", zh: "这个项目需要大量资金。" }],
  negotiate: [{ en: "The union is negotiating with management over wages.", zh: "工会正在与管理层就工资问题进行谈判。" }, { en: "She is skilled at negotiating business deals.", zh: "她擅长谈判商业交易。" }],
  obtain: [{ en: "You need to obtain permission before entering.", zh: "你需要获得许可才能进入。" }, { en: "How can I obtain a copy of the report?", zh: "我怎样才能获得报告的副本？" }],
  opportunity: [{ en: "This is a great opportunity to learn new skills.", zh: "这是学习新技能的绝佳机会。" }, { en: "Don't miss this opportunity of a lifetime.", zh: "不要错过这个千载难逢的机会。" }],
  participate: [{ en: "All students are encouraged to participate in the discussion.", zh: "鼓励所有学生参与讨论。" }, { en: "She participated actively in the community project.", zh: "她积极参与了社区项目。" }],
  passion: [{ en: "She has a real passion for teaching.", zh: "她对教学有真正的热情。" }, { en: "He spoke with passion about environmental issues.", zh: "他充满激情地谈论环境问题。" }],
  potential: [{ en: "She has the potential to become a great leader.", zh: "她有潜力成为一位伟大的领导者。" }, { en: "We should consider the potential risks involved.", zh: "我们应该考虑所涉及的潜在风险。" }],
  predict: [{ en: "It's difficult to predict what will happen next.", zh: "很难预测接下来会发生什么。" }, { en: "Experts predict that the economy will grow by 3%.", zh: "专家预测经济将增长3%。" }],
  promote: [{ en: "The campaign promotes healthy eating habits.", zh: "这个活动宣传健康的饮食习惯。" }, { en: "She was promoted to manager after two years.", zh: "她两年后被提升为经理。" }],
  pursue: [{ en: "He decided to pursue a career in medicine.", zh: "他决定从事医学事业。" }, { en: "We should pursue every possible solution.", zh: "我们应该追求每一个可能的解决方案。" }],
  range: [{ en: "The store offers a wide range of products.", zh: "这家商店提供各种各样的产品。" }, { en: "Prices range from 10 to 100 dollars.", zh: "价格从10美元到100美元不等。" }],
  recover: [{ en: "It took her months to recover from the illness.", zh: "她花了几个月才从疾病中恢复过来。" }, { en: "The economy is slowly recovering from the crisis.", zh: "经济正在从危机中缓慢复苏。" }],
  reflect: [{ en: "The report reflects the current economic situation.", zh: "报告反映了当前的经济形势。" }, { en: "Take some time to reflect on what you've learned.", zh: "花点时间反思你学到了什么。" }],
  reject: [{ en: "The committee rejected the proposal.", zh: "委员会拒绝了这项提议。" }, { en: "She felt rejected by her friends.", zh: "她感觉被朋友们排斥了。" }],
  release: [{ en: "The band released their new album last month.", zh: "乐队上个月发行了新专辑。" }, { en: "The prisoner was released after 10 years.", zh: "囚犯在10年后被释放。" }],
  rely: [{ en: "Many people rely on public transportation every day.", zh: "许多人每天依赖公共交通。" }, { en: "You can rely on me to get the job done.", zh: "你可以依靠我来完成这项工作。" }],
  represent: [{ en: "This painting represents the artist's vision of the future.", zh: "这幅画代表了艺术家对未来的愿景。" }, { en: "Each color on the map represents a different region.", zh: "地图上的每种颜色代表不同的区域。" }],
  request: [{ en: "Your request for additional time has been approved.", zh: "你要求延长时间的请求已获批准。" }, { en: "I would like to request a copy of my medical records.", zh: "我想申请一份我的医疗记录副本。" }],
  require: [{ en: "This job requires a lot of patience.", zh: "这份工作需要很大的耐心。" }, { en: "All visitors are required to show identification.", zh: "所有访客都需要出示身份证明。" }],
  resolve: [{ en: "We need to resolve this issue as soon as possible.", zh: "我们需要尽快解决这个问题。" }, { en: "She resolved to study harder next semester.", zh: "她决心下学期更加努力学习。" }],
  resource: [{ en: "The country is rich in natural resources.", zh: "这个国家自然资源丰富。" }, { en: "We need to allocate more resources to education.", zh: "我们需要给教育分配更多资源。" }],
  respond: [{ en: "Please respond to the email by Friday.", zh: "请在周五前回复邮件。" }, { en: "The patient is responding well to treatment.", zh: "病人对治疗反应良好。" }],
  reveal: [{ en: "The investigation revealed several problems.", zh: "调查揭示了几个问题。" }, { en: "She refused to reveal her sources.", zh: "她拒绝透露信息来源。" }],
  revolution: [{ en: "The internet has caused a revolution in communication.", zh: "互联网引发了通信革命。" }, { en: "The industrial revolution changed society forever.", zh: "工业革命永远改变了社会。" }],
  sacrifice: [{ en: "She sacrificed her career for her family.", zh: "她为家庭牺牲了事业。" }, { en: "Success often requires personal sacrifice.", zh: "成功往往需要个人牺牲。" }],
  security: [{ en: "Airport security has been tightened recently.", zh: "最近机场安保已经加强。" }, { en: "We need to ensure data security for all users.", zh: "我们需要确保所有用户的数据安全。" }],
  significant: [{ en: "There has been a significant increase in sales.", zh: "销售额出现了显著增长。" }, { en: "This discovery is of great significance to science.", zh: "这个发现对科学具有重要意义。" }],
  specific: [{ en: "Can you be more specific about your needs?", zh: "你能更具体地说明你的需求吗？" }, { en: "Each task has specific instructions to follow.", zh: "每个任务都有具体的指示要遵循。" }],
  strategy: [{ en: "We need a new strategy for entering the market.", zh: "我们需要一个进入市场的新策略。" }, { en: "The coach discussed the team's strategy before the game.", zh: "教练在赛前讨论了球队的策略。" }],
  sufficient: [{ en: "Do we have sufficient evidence to prove this?", zh: "我们有足够的证据证明这一点吗？" }, { en: "One meal a day is not sufficient for a growing child.", zh: "一天一顿饭对一个正在成长的孩子来说是不够的。" }],
  survive: [{ en: "Only two people survived the plane crash.", zh: "只有两人在空难中生还。" }, { en: "Small businesses are struggling to survive in the current economy.", zh: "在当前经济形势下，小企业正在艰难求生。" }],
  symbol: [{ en: "The dove is a symbol of peace.", zh: "鸽子是和平的象征。" }, { en: "The ring was a symbol of their friendship.", zh: "戒指是他们友谊的象征。" }],
  target: [{ en: "Our sales target for this quarter is very ambitious.", zh: "我们这个季度的销售目标非常宏大。" }, { en: "The campaign targets young people aged 18 to 25.", zh: "这个活动针对18至25岁的年轻人。" }],
  tradition: [{ en: "It is our tradition to celebrate this festival every year.", zh: "每年庆祝这个节日是我们的传统。" }, { en: "The company has a long tradition of innovation.", zh: "这家公司有着悠久的创新传统。" }],
  transfer: [{ en: "I need to transfer money to my savings account.", zh: "我需要把钱转到我的储蓄账户。" }, { en: "She was transferred to the London office.", zh: "她被调到了伦敦办事处。" }],
  transform: [{ en: "The internet has transformed the way we work.", zh: "互联网改变了我们的工作方式。" }, { en: "The old factory was transformed into an art gallery.", zh: "旧工厂被改造成了一个艺术画廊。" }],
  ultimate: [{ en: "Our ultimate goal is to eliminate poverty completely.", zh: "我们的最终目标是彻底消除贫困。" }, { en: "Who has the ultimate responsibility for this decision?", zh: "谁对这个决定负有最终责任？" }],
  undergo: [{ en: "The patient will undergo surgery tomorrow.", zh: "病人明天将接受手术。" }, { en: "The city is undergoing rapid development.", zh: "这座城市正在经历快速发展。" }],
  unique: [{ en: "Every person has a unique set of fingerprints.", zh: "每个人都有独特的指纹。" }, { en: "This opportunity is unique — don't miss it.", zh: "这个机会独一无二——不要错过。" }],
  universal: [{ en: "Access to education should be a universal right.", zh: "接受教育应该是一项普遍权利。" }, { en: "This rule is universal and applies to everyone.", zh: "这个规则是普遍适用的，适用于每个人。" }],
  version: [{ en: "The latest version of the app includes many new features.", zh: "最新版本的应用程序包含许多新功能。" }, { en: "Can you tell me your version of what happened?", zh: "你能告诉我你对发生的事情的说法吗？" }],
  vision: [{ en: "She has a clear vision for the company's future.", zh: "她对公司的未来有清晰的愿景。" }, { en: "His vision was affected by the accident.", zh: "他的视力因事故受到影响。" }],
  vital: [{ en: "Good communication is vital for teamwork.", zh: "良好的沟通对团队合作至关重要。" }, { en: "The heart performs a vital function in the body.", zh: "心脏在身体中执行着至关重要的功能。" }],
  volume: [{ en: "Please turn down the volume on your phone.", zh: "请把手机音量调低。" }, { en: "The volume of traffic on this road has increased.", zh: "这条路上的交通量增加了。" }],
  welfare: [{ en: "The government should prioritize social welfare.", zh: "政府应该优先考虑社会福利。" }, { en: "We are concerned about the welfare of the animals.", zh: "我们关心动物的福利。" }],
  widespread: [{ en: "The disease has become widespread in the region.", zh: "这种疾病在该地区广泛传播。" }, { en: "There is widespread support for the new policy.", zh: "新政策得到了广泛支持。" }],
  witness: [{ en: "She was the only witness to the crime.", zh: "她是犯罪的唯一目击者。" }, { en: "We are witnessing a major shift in technology.", zh: "我们正在见证技术的重大转变。" }],
};

async function main() {
  console.log("📝 Adding example sentences to vocabulary...\n");

  let updated = 0;
  for (const [word, examples] of Object.entries(EXAMPLE_SENTENCES)) {
    // Find the sentence and update its wordData
    const sentences = await prisma.sentence.findMany({
      where: { english: word },
      select: { id: true, wordData: true },
    });

    for (const s of sentences) {
      const wd = (s.wordData as any) || { meanings: [] };
      const meanings = wd.meanings || [];
      if (meanings.length > 0) {
        meanings[0].example = examples[0]?.en || "";
        meanings[0].exampleTranslation = examples[0]?.zh || "";
        if (meanings.length > 1 && examples.length > 1) {
          meanings[1].example = examples[1]?.en || "";
          meanings[1].exampleTranslation = examples[1]?.zh || "";
        }
      }
      // Also add examples array at root level
      wd.examples = examples;

      await prisma.sentence.update({
        where: { id: s.id },
        data: { wordData: JSON.parse(JSON.stringify(wd)) },
      });
      updated++;
    }
  }

  console.log(`🎉 Done! ${updated} sentences enriched with examples.`);
}

main().catch(e => { console.error("❌", e); process.exit(1); }).finally(() => prisma.$disconnect());
