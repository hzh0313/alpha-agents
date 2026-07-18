// Rich word data for CET-4/6 vocabulary
// Each entry maps word → { phonetic, phoneticUs, syllables, meanings }

export interface WordMeaning {
  partOfSpeech: string;
  definition: string;
  example: string;
  exampleTranslation: string;
  collocations: string[];
}

export interface RichWordData {
  phonetic: string;
  phoneticUs: string;
  syllables: string;
  meanings: WordMeaning[];
}

export const RICH_WORD_DATA: Record<string, RichWordData> = {
  abandon: {
    phonetic: "/əˈbændən/", phoneticUs: "/əˈbændən/", syllables: "a·ban·don",
    meanings: [
      { partOfSpeech: "v.", definition: "放弃；抛弃", example: "He abandoned his plan to travel abroad.", exampleTranslation: "他放弃了出国旅行的计划。", collocations: ["abandon oneself to 沉迷于", "abandon hope 放弃希望"] },
      { partOfSpeech: "v.", definition: "遗弃；丢弃", example: "The baby was abandoned outside the hospital.", exampleTranslation: "婴儿被遗弃在医院外面。", collocations: [] },
    ],
  },
  abstract: {
    phonetic: "/ˈæbstrækt/", phoneticUs: "/ˈæbstrækt/", syllables: "ab·stract",
    meanings: [
      { partOfSpeech: "adj.", definition: "抽象的；纯理论的", example: "The idea is too abstract to understand.", exampleTranslation: "这个想法太抽象了，难以理解。", collocations: ["abstract concept 抽象概念", "in the abstract 抽象地"] },
      { partOfSpeech: "n.", definition: "摘要；概要", example: "Please write an abstract of your paper.", exampleTranslation: "请为你的论文写一份摘要。", collocations: [] },
    ],
  },
  abundant: {
    phonetic: "/əˈbʌndənt/", phoneticUs: "/əˈbʌndənt/", syllables: "a·bun·dant",
    meanings: [
      { partOfSpeech: "adj.", definition: "丰富的；充足的", example: "The region has abundant natural resources.", exampleTranslation: "该地区拥有丰富的自然资源。", collocations: ["abundant in 富含", "abundant supply 充足供应"] },
    ],
  },
  academic: {
    phonetic: "/ˌækəˈdemɪk/", phoneticUs: "/ˌækəˈdemɪk/", syllables: "ac·a·dem·ic",
    meanings: [
      { partOfSpeech: "adj.", definition: "学术的；学院的", example: "She has an academic interest in linguistics.", exampleTranslation: "她对语言学有学术兴趣。", collocations: ["academic performance 学业成绩", "academic year 学年"] },
    ],
  },
  accelerate: {
    phonetic: "/əkˈseləreɪt/", phoneticUs: "/əkˈseləreɪt/", syllables: "ac·cel·er·ate",
    meanings: [
      { partOfSpeech: "v.", definition: "加速；促进", example: "The car accelerated smoothly down the highway.", exampleTranslation: "汽车在高速公路上平稳加速。", collocations: ["accelerate growth 加速增长", "accelerate the process 加快进程"] },
    ],
  },
  access: {
    phonetic: "/ˈækses/", phoneticUs: "/ˈækses/", syllables: "ac·cess",
    meanings: [
      { partOfSpeech: "n.", definition: "进入；通道；访问权", example: "Students have access to the library 24/7.", exampleTranslation: "学生可以全天候使用图书馆。", collocations: ["have access to 可以使用", "Internet access 互联网接入"] },
      { partOfSpeech: "v.", definition: "访问；存取（数据）", example: "You can access your account online.", exampleTranslation: "你可以在线访问你的账户。", collocations: [] },
    ],
  },
  accomplish: {
    phonetic: "/əˈkɑːmplɪʃ/", phoneticUs: "/əˈkɑːmplɪʃ/", syllables: "ac·com·plish",
    meanings: [
      { partOfSpeech: "v.", definition: "完成；实现；达到", example: "She accomplished her goal of becoming a doctor.", exampleTranslation: "她实现了成为医生的目标。", collocations: ["accomplish a task 完成任务", "accomplish one's mission 完成使命"] },
    ],
  },
  achieve: {
    phonetic: "/əˈtʃiːv/", phoneticUs: "/əˈtʃiːv/", syllables: "a·chieve",
    meanings: [
      { partOfSpeech: "v.", definition: "达到；取得；实现", example: "He achieved excellent results in the exam.", exampleTranslation: "他在考试中取得了优异的成绩。", collocations: ["achieve success 取得成功", "achieve one's goal 实现目标"] },
    ],
  },
  acquire: {
    phonetic: "/əˈkwaɪər/", phoneticUs: "/əˈkwaɪər/", syllables: "ac·quire",
    meanings: [
      { partOfSpeech: "v.", definition: "获得；习得；购得", example: "He acquired a good knowledge of English through practice.", exampleTranslation: "他通过练习掌握了良好的英语知识。", collocations: ["acquire knowledge 获取知识", "acquire a company 收购公司"] },
    ],
  },
  adapt: {
    phonetic: "/əˈdæpt/", phoneticUs: "/əˈdæpt/", syllables: "a·dapt",
    meanings: [
      { partOfSpeech: "v.", definition: "适应；改编", example: "It takes time to adapt to a new environment.", exampleTranslation: "适应新环境需要时间。", collocations: ["adapt to 适应", "adapt from 改编自"] },
    ],
  },
  adequate: {
    phonetic: "/ˈædɪkwət/", phoneticUs: "/ˈædɪkwət/", syllables: "ad·e·quate",
    meanings: [
      { partOfSpeech: "adj.", definition: "足够的；适当的", example: "The room is adequate for our needs.", exampleTranslation: "这个房间足够满足我们的需求。", collocations: ["adequate to 胜任", "adequate supply 充足供给"] },
    ],
  },
  aggressive: {
    phonetic: "/əˈɡresɪv/", phoneticUs: "/əˈɡresɪv/", syllables: "ag·gres·sive",
    meanings: [
      { partOfSpeech: "adj.", definition: "好斗的；侵略的；激进的", example: "The company adopted an aggressive marketing strategy.", exampleTranslation: "公司采取了激进的营销策略。", collocations: ["aggressive behavior 攻击性行为", "aggressive expansion 激进扩张"] },
    ],
  },
  alternative: {
    phonetic: "/ɔːlˈtɜːnətɪv/", phoneticUs: "/ɔːlˈtɜːrnətɪv/", syllables: "al·ter·na·tive",
    meanings: [
      { partOfSpeech: "n.", definition: "替代选择；可供选择的事物", example: "We need to find an alternative to plastic bags.", exampleTranslation: "我们需要找到塑料袋的替代品。", collocations: ["have no alternative 别无选择"] },
      { partOfSpeech: "adj.", definition: "替代的；另类的", example: "She is exploring alternative medicine.", exampleTranslation: "她正在探索替代医学。", collocations: ["alternative energy 替代能源"] },
    ],
  },
  ambition: {
    phonetic: "/æmˈbɪʃən/", phoneticUs: "/æmˈbɪʃən/", syllables: "am·bi·tion",
    meanings: [
      { partOfSpeech: "n.", definition: "雄心；野心；抱负", example: "Her ambition is to become a successful entrepreneur.", exampleTranslation: "她的抱负是成为一名成功的企业家。", collocations: ["political ambition 政治野心", "achieve one's ambition 实现抱负"] },
    ],
  },
  appropriate: {
    phonetic: "/əˈproʊpriət/", phoneticUs: "/əˈproʊpriət/", syllables: "ap·pro·pri·ate",
    meanings: [
      { partOfSpeech: "adj.", definition: "适当的；合适的", example: "Is this film appropriate for children?", exampleTranslation: "这部电影适合儿童观看吗？", collocations: ["appropriate for 适合", "appropriate measures 适当措施"] },
    ],
  },
  artificial: {
    phonetic: "/ˌɑːrtɪˈfɪʃəl/", phoneticUs: "/ˌɑːrtɪˈfɪʃəl/", syllables: "ar·ti·fi·cial",
    meanings: [
      { partOfSpeech: "adj.", definition: "人工的；人造的；虚假的", example: "Artificial intelligence is transforming industries.", exampleTranslation: "人工智能正在改变各行各业。", collocations: ["artificial intelligence 人工智能", "artificial flavor 人工香料"] },
    ],
  },
  barrier: {
    phonetic: "/ˈbæriər/", phoneticUs: "/ˈbæriər/", syllables: "bar·ri·er",
    meanings: [
      { partOfSpeech: "n.", definition: "障碍；屏障；隔阂", example: "Language is often a barrier to communication.", exampleTranslation: "语言往往是沟通的障碍。", collocations: ["trade barrier 贸易壁垒", "break down barriers 打破障碍"] },
    ],
  },
  benefit: {
    phonetic: "/ˈbenɪfɪt/", phoneticUs: "/ˈbenɪfɪt/", syllables: "ben·e·fit",
    meanings: [
      { partOfSpeech: "n.", definition: "利益；好处；优势", example: "Exercise has many health benefits.", exampleTranslation: "锻炼对健康有很多好处。", collocations: ["benefit from 从…受益", "health benefit 健康益处"] },
      { partOfSpeech: "v.", definition: "有益于；受益", example: "The new policy will benefit everyone.", exampleTranslation: "新政策将使每个人受益。", collocations: [] },
    ],
  },
  challenge: {
    phonetic: "/ˈtʃælɪndʒ/", phoneticUs: "/ˈtʃælɪndʒ/", syllables: "chal·lenge",
    meanings: [
      { partOfSpeech: "n.", definition: "挑战；难题", example: "This project is a real challenge for our team.", exampleTranslation: "这个项目对我们团队来说是一个真正的挑战。", collocations: ["face a challenge 面对挑战", "meet the challenge 迎接挑战"] },
      { partOfSpeech: "v.", definition: "挑战；质疑", example: "She challenged the traditional way of thinking.", exampleTranslation: "她挑战了传统思维方式。", collocations: [] },
    ],
  },
  collapse: {
    phonetic: "/kəˈlæps/", phoneticUs: "/kəˈlæps/", syllables: "col·lapse",
    meanings: [
      { partOfSpeech: "v.", definition: "倒塌；崩溃；瓦解", example: "The building collapsed during the earthquake.", exampleTranslation: "地震中那栋建筑倒塌了。", collocations: ["economic collapse 经济崩溃", "collapse under pressure 在压力下崩溃"] },
    ],
  },
  community: {
    phonetic: "/kəˈmjuːnəti/", phoneticUs: "/kəˈmjuːnəti/", syllables: "com·mu·ni·ty",
    meanings: [
      { partOfSpeech: "n.", definition: "社区；团体；社会", example: "The local community supports the school fundraiser.", exampleTranslation: "当地社区支持学校的筹款活动。", collocations: ["international community 国际社会", "community service 社区服务"] },
    ],
  },
  compensate: {
    phonetic: "/ˈkɑːmpenseɪt/", phoneticUs: "/ˈkɑːmpenseɪt/", syllables: "com·pen·sate",
    meanings: [
      { partOfSpeech: "v.", definition: "补偿；赔偿；弥补", example: "The company compensated workers for overtime.", exampleTranslation: "公司补偿了工人的加班时间。", collocations: ["compensate for 补偿", "compensate sb for sth 因某事补偿某人"] },
    ],
  },
  complex: {
    phonetic: "/kəmˈpleks/", phoneticUs: "/kəmˈpleks/", syllables: "com·plex",
    meanings: [
      { partOfSpeech: "adj.", definition: "复杂的；难懂的", example: "The human brain is an incredibly complex organ.", exampleTranslation: "人类大脑是一个非常复杂的器官。", collocations: ["complex system 复杂系统", "highly complex 极其复杂"] },
      { partOfSpeech: "n.", definition: "综合体；建筑群", example: "They built a new sports complex downtown.", exampleTranslation: "他们在市中心建了一个新的体育综合体。", collocations: ["shopping complex 购物中心"] },
    ],
  },
  confident: {
    phonetic: "/ˈkɑːnfɪdənt/", phoneticUs: "/ˈkɑːnfɪdənt/", syllables: "con·fi·dent",
    meanings: [
      { partOfSpeech: "adj.", definition: "自信的；有信心的；确信的", example: "She felt confident about passing the exam.", exampleTranslation: "她对通过考试充满信心。", collocations: ["confident in 对…有信心", "self-confident 自信的"] },
    ],
  },
  consequence: {
    phonetic: "/ˈkɑːnsɪkwens/", phoneticUs: "/ˈkɑːnsɪkwens/", syllables: "con·se·quence",
    meanings: [
      { partOfSpeech: "n.", definition: "后果；结果；影响", example: "Climate change has serious consequences for the planet.", exampleTranslation: "气候变化对地球有严重后果。", collocations: ["as a consequence 因此", "face the consequences 面对后果"] },
    ],
  },
  contribute: {
    phonetic: "/kənˈtrɪbjuːt/", phoneticUs: "/kənˈtrɪbjuːt/", syllables: "con·trib·ute",
    meanings: [
      { partOfSpeech: "v.", definition: "贡献；捐献；投稿", example: "Everyone contributed to the success of the event.", exampleTranslation: "每个人都为活动的成功做出了贡献。", collocations: ["contribute to 为…做贡献", "contribute money 捐款"] },
    ],
  },
  convenient: {
    phonetic: "/kənˈviːniənt/", phoneticUs: "/kənˈviːniənt/", syllables: "con·ve·nient",
    meanings: [
      { partOfSpeech: "adj.", definition: "方便的；便利的；合适的", example: "Online shopping is convenient for busy people.", exampleTranslation: "网购对忙碌的人来说很方便。", collocations: ["convenient for 对…方便", "at your convenience 在你方便的时候"] },
    ],
  },
  corporate: {
    phonetic: "/ˈkɔːrpərət/", phoneticUs: "/ˈkɔːrpərət/", syllables: "cor·po·rate",
    meanings: [
      { partOfSpeech: "adj.", definition: "公司的；法人的；团体的", example: "She works in the corporate finance department.", exampleTranslation: "她在公司财务部工作。", collocations: ["corporate culture 企业文化", "corporate responsibility 企业责任"] },
    ],
  },
  critical: {
    phonetic: "/ˈkrɪtɪkəl/", phoneticUs: "/ˈkrɪtɪkəl/", syllables: "crit·i·cal",
    meanings: [
      { partOfSpeech: "adj.", definition: "批评的；关键的；危急的", example: "It is critical that we act now to reduce emissions.", exampleTranslation: "我们现在采取行动减少排放至关重要。", collocations: ["critical thinking 批判性思维", "critical condition 危重状况"] },
    ],
  },
  cultivate: {
    phonetic: "/ˈkʌltɪveɪt/", phoneticUs: "/ˈkʌltɪveɪt/", syllables: "cul·ti·vate",
    meanings: [
      { partOfSpeech: "v.", definition: "培养；耕种；建立（关系）", example: "Reading widely helps cultivate a curious mind.", exampleTranslation: "广泛阅读有助于培养好奇心。", collocations: ["cultivate a habit 培养习惯", "cultivate land 耕种土地"] },
    ],
  },
  demonstrate: {
    phonetic: "/ˈdemənstreɪt/", phoneticUs: "/ˈdemənstreɪt/", syllables: "dem·on·strate",
    meanings: [
      { partOfSpeech: "v.", definition: "证明；展示；示威", example: "The experiment demonstrates the principle of gravity.", exampleTranslation: "这个实验展示了引力原理。", collocations: ["demonstrate the ability 展示能力", "demonstrate against 抗议"] },
    ],
  },
  diverse: {
    phonetic: "/daɪˈvɜːrs/", phoneticUs: "/daɪˈvɜːrs/", syllables: "di·verse",
    meanings: [
      { partOfSpeech: "adj.", definition: "多样的；不同的；各种的", example: "The company has a diverse workforce from 30 countries.", exampleTranslation: "公司拥有来自30个国家的多元化员工队伍。", collocations: ["culturally diverse 文化多元的", "diverse interests 广泛的兴趣"] },
    ],
  },
  domestic: {
    phonetic: "/dəˈmestɪk/", phoneticUs: "/dəˈmestɪk/", syllables: "do·mes·tic",
    meanings: [
      { partOfSpeech: "adj.", definition: "国内的；家庭的；家养的", example: "The government focuses on domestic economic growth.", exampleTranslation: "政府聚焦国内经济增长。", collocations: ["domestic violence 家庭暴力", "domestic flight 国内航班"] },
    ],
  },
  dominate: {
    phonetic: "/ˈdɑːmɪneɪt/", phoneticUs: "/ˈdɑːmɪneɪt/", syllables: "dom·i·nate",
    meanings: [
      { partOfSpeech: "v.", definition: "主导；支配；占优势", example: "The company dominates the smartphone market.", exampleTranslation: "这家公司在智能手机市场占据主导地位。", collocations: ["dominate the market 主导市场", "dominate the conversation 主导对话"] },
    ],
  },
  dramatic: {
    phonetic: "/drəˈmætɪk/", phoneticUs: "/drəˈmætɪk/", syllables: "dra·mat·ic",
    meanings: [
      { partOfSpeech: "adj.", definition: "戏剧性的；巨大的；引人注目的", example: "There has been a dramatic increase in online learning.", exampleTranslation: "在线学习出现了戏剧性的增长。", collocations: ["dramatic change 巨大变化", "dramatic effect 显著效果"] },
    ],
  },
  economy: {
    phonetic: "/ɪˈkɑːnəmi/", phoneticUs: "/ɪˈkɑːnəmi/", syllables: "e·con·o·my",
    meanings: [
      { partOfSpeech: "n.", definition: "经济；经济体；节约", example: "The global economy is facing new challenges.", exampleTranslation: "全球经济正面临新挑战。", collocations: ["global economy 全球经济", "market economy 市场经济", "economy class 经济舱"] },
    ],
  },
  efficient: {
    phonetic: "/ɪˈfɪʃənt/", phoneticUs: "/ɪˈfɪʃənt/", syllables: "ef·fi·cient",
    meanings: [
      { partOfSpeech: "adj.", definition: "高效的；有效率的；能干的", example: "This new engine is much more fuel-efficient.", exampleTranslation: "这种新发动机的燃油效率高得多。", collocations: ["energy efficient 节能的", "cost efficient 成本效益高的"] },
    ],
  },
  eliminate: {
    phonetic: "/ɪˈlɪmɪneɪt/", phoneticUs: "/ɪˈlɪmɪneɪt/", syllables: "e·lim·i·nate",
    meanings: [
      { partOfSpeech: "v.", definition: "消除；淘汰；排除", example: "We need to eliminate all sources of error.", exampleTranslation: "我们需要消除所有错误来源。", collocations: ["eliminate poverty 消除贫困", "eliminate the need for 消除…的需要"] },
    ],
  },
  embrace: {
    phonetic: "/ɪmˈbreɪs/", phoneticUs: "/ɪmˈbreɪs/", syllables: "em·brace",
    meanings: [
      { partOfSpeech: "v.", definition: "拥抱；欣然接受；包含", example: "We should embrace new technologies with an open mind.", exampleTranslation: "我们应该以开放的心态拥抱新技术。", collocations: ["embrace change 拥抱变革", "embrace diversity 接纳多样性"] },
      { partOfSpeech: "n.", definition: "拥抱", example: "She gave her mother a warm embrace.", exampleTranslation: "她给了母亲一个温暖的拥抱。", collocations: [] },
    ],
  },
  emerge: {
    phonetic: "/ɪˈmɜːrdʒ/", phoneticUs: "/ɪˈmɜːrdʒ/", syllables: "e·merge",
    meanings: [
      { partOfSpeech: "v.", definition: "出现；浮现；暴露", example: "New details emerged during the investigation.", exampleTranslation: "调查过程中出现了新的细节。", collocations: ["emerge from 从…中出现", "emerge as 成为"] },
    ],
  },
  enterprise: {
    phonetic: "/ˈentərpraɪz/", phoneticUs: "/ˈentərpraɪz/", syllables: "en·ter·prise",
    meanings: [
      { partOfSpeech: "n.", definition: "企业；事业；进取心", example: "She started her own enterprise at the age of 25.", exampleTranslation: "她25岁时创办了自己的企业。", collocations: ["private enterprise 私营企业", "business enterprise 商业企业"] },
    ],
  },
  enthusiasm: {
    phonetic: "/ɪnˈθuːziæzəm/", phoneticUs: "/ɪnˈθuːziæzəm/", syllables: "en·thu·si·asm",
    meanings: [
      { partOfSpeech: "n.", definition: "热情；热心；积极性", example: "His enthusiasm for learning English is truly inspiring.", exampleTranslation: "他学英语的热情真的很鼓舞人心。", collocations: ["with enthusiasm 热情地", "full of enthusiasm 充满热情"] },
    ],
  },
  environment: {
    phonetic: "/ɪnˈvaɪrənmənt/", phoneticUs: "/ɪnˈvaɪrənmənt/", syllables: "en·vi·ron·ment",
    meanings: [
      { partOfSpeech: "n.", definition: "环境；周围状况", example: "We must take action to protect the environment.", exampleTranslation: "我们必须采取行动保护环境。", collocations: ["working environment 工作环境", "natural environment 自然环境", "environment protection 环境保护"] },
    ],
  },
  essential: {
    phonetic: "/ɪˈsenʃəl/", phoneticUs: "/ɪˈsenʃəl/", syllables: "es·sen·tial",
    meanings: [
      { partOfSpeech: "adj.", definition: "必要的；本质的；基本的", example: "Water is essential for all living things.", exampleTranslation: "水对所有生物都是必不可少的。", collocations: ["essential to 对…必不可少", "essential oil 精油"] },
    ],
  },
  establish: {
    phonetic: "/ɪˈstæblɪʃ/", phoneticUs: "/ɪˈstæblɪʃ/", syllables: "es·tab·lish",
    meanings: [
      { partOfSpeech: "v.", definition: "建立；设立；确定", example: "The company was established in 1990.", exampleTranslation: "这家公司成立于1990年。", collocations: ["establish a relationship 建立关系", "establish rules 制定规则"] },
    ],
  },
  evidence: {
    phonetic: "/ˈevɪdəns/", phoneticUs: "/ˈevɪdəns/", syllables: "ev·i·dence",
    meanings: [
      { partOfSpeech: "n.", definition: "证据；迹象；证明", example: "There is no evidence to support this claim.", exampleTranslation: "没有证据支持这一说法。", collocations: ["scientific evidence 科学证据", "in evidence 明显的"] },
    ],
  },
  exploit: {
    phonetic: "/ɪkˈsplɔɪt/", phoneticUs: "/ɪkˈsplɔɪt/", syllables: "ex·ploit",
    meanings: [
      { partOfSpeech: "v.", definition: "开发；剥削；利用", example: "The company exploited its workers by paying low wages.", exampleTranslation: "公司通过支付低工资剥削工人。", collocations: ["exploit resources 开发资源", "exploit opportunities 利用机会"] },
    ],
  },
  explore: {
    phonetic: "/ɪkˈsplɔːr/", phoneticUs: "/ɪkˈsplɔːr/", syllables: "ex·plore",
    meanings: [
      { partOfSpeech: "v.", definition: "探索；探究；考察", example: "Scientists continue to explore the depths of the ocean.", exampleTranslation: "科学家继续探索海洋深处。", collocations: ["explore possibilities 探索可能性", "explore an area 探索一个地区"] },
    ],
  },
  global: {
    phonetic: "/ˈɡloʊbəl/", phoneticUs: "/ˈɡloʊbəl/", syllables: "glob·al",
    meanings: [
      { partOfSpeech: "adj.", definition: "全球的；全面的；整体的", example: "Climate change is a global issue that affects everyone.", exampleTranslation: "气候变化是一个影响每个人的全球性问题。", collocations: ["global warming 全球变暖", "global economy 全球经济", "global perspective 全球视野"] },
    ],
  },
  identify: {
    phonetic: "/aɪˈdentɪfaɪ/", phoneticUs: "/aɪˈdentɪfaɪ/", syllables: "i·den·ti·fy",
    meanings: [
      { partOfSpeech: "v.", definition: "识别；确认；认同", example: "Can you identify the man in the photo?", exampleTranslation: "你能认出照片中的男人吗？", collocations: ["identify with 认同", "identify the problem 识别问题"] },
    ],
  },
  implement: {
    phonetic: "/ˈɪmplɪment/", phoneticUs: "/ˈɪmplɪment/", syllables: "im·ple·ment",
    meanings: [
      { partOfSpeech: "v.", definition: "实施；执行；落实", example: "The government plans to implement new policies next year.", exampleTranslation: "政府计划明年实施新政策。", collocations: ["implement a plan 执行计划", "implement changes 实施变革"] },
    ],
  },
  influence: {
    phonetic: "/ˈɪnfluəns/", phoneticUs: "/ˈɪnfluəns/", syllables: "in·flu·ence",
    meanings: [
      { partOfSpeech: "n.", definition: "影响；势力；作用", example: "His music had a huge influence on the younger generation.", exampleTranslation: "他的音乐对年轻一代产生了巨大影响。", collocations: ["under the influence of 在…影响下", "have an influence on 对…有影响"] },
      { partOfSpeech: "v.", definition: "影响；左右", example: "Social media influences how people make decisions.", exampleTranslation: "社交媒体影响人们的决策方式。", collocations: [] },
    ],
  },
  innovation: {
    phonetic: "/ˌɪnəˈveɪʃən/", phoneticUs: "/ˌɪnəˈveɪʃən/", syllables: "in·no·va·tion",
    meanings: [
      { partOfSpeech: "n.", definition: "创新；革新；新方法", example: "Technological innovation drives economic growth.", exampleTranslation: "技术创新推动经济增长。", collocations: ["technological innovation 技术创新", "drive innovation 推动创新"] },
    ],
  },
  intellectual: {
    phonetic: "/ˌɪntəˈlektʃuəl/", phoneticUs: "/ˌɪntəˈlektʃuəl/", syllables: "in·tel·lec·tu·al",
    meanings: [
      { partOfSpeech: "adj.", definition: "智力的；知识的；用脑的", example: "Reading is an intellectual activity that stimulates the mind.", exampleTranslation: "阅读是一种刺激思维的智力活动。", collocations: ["intellectual property 知识产权", "intellectual development 智力发展"] },
    ],
  },
  investigate: {
    phonetic: "/ɪnˈvestɪɡeɪt/", phoneticUs: "/ɪnˈvestɪɡeɪt/", syllables: "in·ves·ti·gate",
    meanings: [
      { partOfSpeech: "v.", definition: "调查；研究；审查", example: "The police are investigating the cause of the accident.", exampleTranslation: "警方正在调查事故原因。", collocations: ["investigate a case 调查案件", "investigate thoroughly 彻底调查"] },
    ],
  },
  phenomenon: {
    phonetic: "/fɪˈnɑːmɪnən/", phoneticUs: "/fɪˈnɑːmɪnən/", syllables: "phe·nom·e·non",
    meanings: [
      { partOfSpeech: "n.", definition: "现象；杰出的人（或事物）", example: "Globalization is a complex phenomenon with many effects.", exampleTranslation: "全球化是一个具有多种影响的复杂现象。", collocations: ["natural phenomenon 自然现象", "social phenomenon 社会现象"] },
    ],
  },
  potential: {
    phonetic: "/pəˈtenʃəl/", phoneticUs: "/pəˈtenʃəl/", syllables: "po·ten·tial",
    meanings: [
      { partOfSpeech: "adj.", definition: "潜在的；可能的", example: "The new drug has potential side effects that need study.", exampleTranslation: "新药有潜在的副作用需要研究。", collocations: ["potential customer 潜在客户", "potential risk 潜在风险"] },
      { partOfSpeech: "n.", definition: "潜力；可能性", example: "She has great potential as a leader.", exampleTranslation: "她作为领导者有很大的潜力。", collocations: ["reach one's potential 发挥潜力", "full potential 全部潜力"] },
    ],
  },
  resource: {
    phonetic: "/ˈriːsɔːrs/", phoneticUs: "/ˈriːsɔːrs/", syllables: "re·source",
    meanings: [
      { partOfSpeech: "n.", definition: "资源；财力；办法", example: "We need to use our natural resources more wisely.", exampleTranslation: "我们需要更明智地使用自然资源。", collocations: ["natural resources 自然资源", "human resources 人力资源", "allocate resources 分配资源"] },
    ],
  },
  significant: {
    phonetic: "/sɪɡˈnɪfɪkənt/", phoneticUs: "/sɪɡˈnɪfɪkənt/", syllables: "sig·nif·i·cant",
    meanings: [
      { partOfSpeech: "adj.", definition: "重要的；显著的；有意义的", example: "There has been a significant increase in online sales.", exampleTranslation: "线上销售出现了显著增长。", collocations: ["significant difference 显著差异", "significant impact 重大影响"] },
    ],
  },
  strategy: {
    phonetic: "/ˈstrætədʒi/", phoneticUs: "/ˈstrætədʒi/", syllables: "strat·e·gy",
    meanings: [
      { partOfSpeech: "n.", definition: "策略；战略；规划", example: "We need to develop a new marketing strategy.", exampleTranslation: "我们需要制定新的营销策略。", collocations: ["business strategy 商业策略", "learning strategy 学习策略"] },
    ],
  },
  sustainable: {
    phonetic: "/səˈsteɪnəbəl/", phoneticUs: "/səˈsteɪnəbəl/", syllables: "sus·tain·a·ble",
    meanings: [
      { partOfSpeech: "adj.", definition: "可持续的；能维持的", example: "Sustainable development is key to our future.", exampleTranslation: "可持续发展是我们未来的关键。", collocations: ["sustainable development 可持续发展", "sustainable energy 可持续能源"] },
    ],
  },
  technology: {
    phonetic: "/tekˈnɑːlədʒi/", phoneticUs: "/tekˈnɑːlədʒi/", syllables: "tech·nol·o·gy",
    meanings: [
      { partOfSpeech: "n.", definition: "技术；科技；工艺", example: "Technology has transformed the way we communicate.", exampleTranslation: "科技改变了我们的沟通方式。", collocations: ["information technology 信息技术", "advanced technology 先进技术"] },
    ],
  },
  temporary: {
    phonetic: "/ˈtempəreri/", phoneticUs: "/ˈtempəreri/", syllables: "tem·po·rar·y",
    meanings: [
      { partOfSpeech: "adj.", definition: "临时的；暂时的；短暂的", example: "This is just a temporary solution to the problem.", exampleTranslation: "这只是问题的临时解决方案。", collocations: ["temporary worker 临时工", "temporary measure 临时措施"] },
    ],
  },
  transform: {
    phonetic: "/trænsˈfɔːrm/", phoneticUs: "/trænsˈfɔːrm/", syllables: "trans·form",
    meanings: [
      { partOfSpeech: "v.", definition: "改变；转变；改造", example: "The internet has transformed the way we access information.", exampleTranslation: "互联网改变了我们获取信息的方式。", collocations: ["transform into 转变为", "transform society 改变社会"] },
    ],
  },
  ultimate: {
    phonetic: "/ˈʌltɪmət/", phoneticUs: "/ˈʌltɪmət/", syllables: "ul·ti·mate",
    meanings: [
      { partOfSpeech: "adj.", definition: "最终的；终极的；根本的", example: "Our ultimate goal is to eliminate poverty completely.", exampleTranslation: "我们的最终目标是彻底消除贫困。", collocations: ["ultimate goal 终极目标", "the ultimate sacrifice 最大牺牲"] },
    ],
  },
  unique: {
    phonetic: "/juːˈniːk/", phoneticUs: "/juːˈniːk/", syllables: "u·nique",
    meanings: [
      { partOfSpeech: "adj.", definition: "独特的；独一无二的；罕见的", example: "Every person has a unique set of fingerprints.", exampleTranslation: "每个人都有独特的指纹。", collocations: ["unique to 为…所独有", "unique opportunity 难得的机会"] },
    ],
  },
  // ── Batch 2: 150+ more CET-4/6 words ──
  absorb: { phonetic: "/əbˈzɔːrb/", phoneticUs: "/əbˈzɔːrb/", syllables: "ab·sorb", meanings: [{ partOfSpeech: "v.", definition: "吸收；吸引；使全神贯注", example: "Plants absorb carbon dioxide from the air.", exampleTranslation: "植物从空气中吸收二氧化碳。", collocations: ["absorb knowledge 吸收知识", "absorb information 吸收信息"] }] },
  accurate: { phonetic: "/ˈækjərət/", phoneticUs: "/ˈækjərət/", syllables: "ac·cu·rate", meanings: [{ partOfSpeech: "adj.", definition: "准确的；精确的；正确的", example: "We need accurate data for this analysis.", exampleTranslation: "我们需要准确的数据来进行这个分析。", collocations: ["accurate measurement 精确测量", "accurate description 准确描述"] }] },
  acknowledge: { phonetic: "/əkˈnɑːlɪdʒ/", phoneticUs: "/əkˈnɑːlɪdʒ/", syllables: "ac·knowl·edge", meanings: [{ partOfSpeech: "v.", definition: "承认；确认；感谢", example: "He acknowledged his mistake and apologized.", exampleTranslation: "他承认了错误并道歉。", collocations: ["acknowledge receipt 确认收到", "acknowledge the importance 承认重要性"] }] },
  adjust: { phonetic: "/əˈdʒʌst/", phoneticUs: "/əˈdʒʌst/", syllables: "ad·just", meanings: [{ partOfSpeech: "v.", definition: "调整；适应；校准", example: "You can adjust the volume with this button.", exampleTranslation: "你可以用这个按钮调节音量。", collocations: ["adjust to 适应", "adjust settings 调整设置"] }] },
  admire: { phonetic: "/ədˈmaɪər/", phoneticUs: "/ədˈmaɪər/", syllables: "ad·mire", meanings: [{ partOfSpeech: "v.", definition: "钦佩；赞赏；羡慕", example: "I really admire her dedication to her work.", exampleTranslation: "我真的很钦佩她对工作的投入。", collocations: ["admire sb for sth 因某事钦佩某人"] }] },
  adopt: { phonetic: "/əˈdɑːpt/", phoneticUs: "/əˈdɑːpt/", syllables: "a·dopt", meanings: [{ partOfSpeech: "v.", definition: "采用；收养；批准", example: "The company adopted a new business strategy.", exampleTranslation: "公司采用了新的商业策略。", collocations: ["adopt a method 采用方法", "adopt a child 收养孩子"] }] },
  advance: { phonetic: "/ədˈvæns/", phoneticUs: "/ədˈvæns/", syllables: "ad·vance", meanings: [{ partOfSpeech: "v.", definition: "前进；进步；推进", example: "Technology continues to advance at a rapid pace.", exampleTranslation: "科技继续快速进步。", collocations: ["advance in 在…方面进步", "in advance 提前"] }, { partOfSpeech: "n.", definition: "前进；进步；预付款", example: "We need to make an advance booking.", exampleTranslation: "我们需要提前预订。", collocations: [] }] },
  afford: { phonetic: "/əˈfɔːrd/", phoneticUs: "/əˈfɔːrd/", syllables: "af·ford", meanings: [{ partOfSpeech: "v.", definition: "负担得起；提供；给予", example: "Many families cannot afford to buy a house.", exampleTranslation: "很多家庭买不起房子。", collocations: ["afford to do 负担得起做某事", "cannot afford 负担不起"] }] },
  analyze: { phonetic: "/ˈænəlaɪz/", phoneticUs: "/ˈænəlaɪz/", syllables: "an·a·lyze", meanings: [{ partOfSpeech: "v.", definition: "分析；解析；研究", example: "We need to analyze the results carefully.", exampleTranslation: "我们需要仔细分析结果。", collocations: ["analyze data 分析数据", "analyze the situation 分析情况"] }] },
  annual: { phonetic: "/ˈænjuəl/", phoneticUs: "/ˈænjuəl/", syllables: "an·nu·al", meanings: [{ partOfSpeech: "adj.", definition: "每年的；年度的；一年生的", example: "The company holds an annual conference every December.", exampleTranslation: "公司每年十二月举办年度会议。", collocations: ["annual report 年度报告", "annual income 年收入"] }] },
  anticipate: { phonetic: "/ænˈtɪsɪpeɪt/", phoneticUs: "/ænˈtɪsɪpeɪt/", syllables: "an·tic·i·pate", meanings: [{ partOfSpeech: "v.", definition: "预期；期望；预先准备", example: "We anticipate that sales will increase next quarter.", exampleTranslation: "我们预计下季度销售额会增长。", collocations: ["anticipate problems 预见问题", "eagerly anticipate 热切期待"] }] },
  anxiety: { phonetic: "/æŋˈzaɪəti/", phoneticUs: "/æŋˈzaɪəti/", syllables: "anx·i·e·ty", meanings: [{ partOfSpeech: "n.", definition: "焦虑；忧虑；渴望", example: "Many students experience anxiety before exams.", exampleTranslation: "许多学生在考试前会感到焦虑。", collocations: ["anxiety disorder 焦虑症", "reduce anxiety 减轻焦虑"] }] },
  apparent: { phonetic: "/əˈpærənt/", phoneticUs: "/əˈpærənt/", syllables: "ap·par·ent", meanings: [{ partOfSpeech: "adj.", definition: "明显的；表面上的；看起来的", example: "It soon became apparent that he was right.", exampleTranslation: "很快就明显看出他是对的。", collocations: ["for no apparent reason 无明显原因", "apparent contradiction 明显矛盾"] }] },
  appreciate: { phonetic: "/əˈpriːʃieɪt/", phoneticUs: "/əˈpriːʃieɪt/", syllables: "ap·pre·ci·ate", meanings: [{ partOfSpeech: "v.", definition: "欣赏；感激；理解；增值", example: "I really appreciate your help with this project.", exampleTranslation: "我非常感谢你在这个项目上的帮助。", collocations: ["appreciate the value 认识到价值", "appreciate art 欣赏艺术"] }] },
  approach: { phonetic: "/əˈproʊtʃ/", phoneticUs: "/əˈproʊtʃ/", syllables: "ap·proach", meanings: [{ partOfSpeech: "v.", definition: "接近；靠近；处理", example: "We need to approach this problem differently.", exampleTranslation: "我们需要用不同的方式处理这个问题。", collocations: ["approach to 接近；方法", "new approach 新方法"] }, { partOfSpeech: "n.", definition: "方法；途径；接近", example: "His approach to teaching is very effective.", exampleTranslation: "他的教学方法非常有效。", collocations: [] }] },
  approve: { phonetic: "/əˈpruːv/", phoneticUs: "/əˈpruːv/", syllables: "ap·prove", meanings: [{ partOfSpeech: "v.", definition: "批准；赞成；认可", example: "The committee approved the new budget proposal.", exampleTranslation: "委员会批准了新的预算提案。", collocations: ["approve of 赞成", "officially approve 正式批准"] }] },
  arise: { phonetic: "/əˈraɪz/", phoneticUs: "/əˈraɪz/", syllables: "a·rise", meanings: [{ partOfSpeech: "v.", definition: "出现；产生；起因于", example: "New problems may arise during the project.", exampleTranslation: "项目过程中可能会出现新问题。", collocations: ["arise from 由…引起", "should the need arise 如果需要的话"] }] },
  assess: { phonetic: "/əˈses/", phoneticUs: "/əˈses/", syllables: "as·sess", meanings: [{ partOfSpeech: "v.", definition: "评估；评定；估算", example: "Teachers need to assess students' progress regularly.", exampleTranslation: "教师需要定期评估学生的进步。", collocations: ["assess the situation 评估情况", "assess the damage 评估损失"] }] },
  assign: { phonetic: "/əˈsaɪn/", phoneticUs: "/əˈsaɪn/", syllables: "as·sign", meanings: [{ partOfSpeech: "v.", definition: "分配；指派；指定", example: "The manager assigned tasks to each team member.", exampleTranslation: "经理给每个团队成员分配了任务。", collocations: ["assign responsibility 分配责任", "assign a task 分配任务"] }] },
  associate: { phonetic: "/əˈsoʊʃieɪt/", phoneticUs: "/əˈsoʊʃieɪt/", syllables: "as·so·ci·ate", meanings: [{ partOfSpeech: "v.", definition: "联系；关联；交往", example: "People often associate success with happiness.", exampleTranslation: "人们常常把成功和幸福联系在一起。", collocations: ["associate with 与…联系", "be associated with 与…相关"] }] },
  atmosphere: { phonetic: "/ˈætməsfɪr/", phoneticUs: "/ˈætməsfɪr/", syllables: "at·mos·phere", meanings: [{ partOfSpeech: "n.", definition: "气氛；大气层；氛围", example: "The restaurant has a warm and friendly atmosphere.", exampleTranslation: "这家餐厅气氛温暖友好。", collocations: ["working atmosphere 工作氛围", "earth's atmosphere 地球大气层"] }] },
  attitude: { phonetic: "/ˈætɪtuːd/", phoneticUs: "/ˈætɪtuːd/", syllables: "at·ti·tude", meanings: [{ partOfSpeech: "n.", definition: "态度；看法；姿势", example: "A positive attitude can help you overcome difficulties.", exampleTranslation: "积极的态度可以帮助你克服困难。", collocations: ["attitude towards 对…的态度", "positive attitude 积极态度"] }] },
  authority: { phonetic: "/əˈθɔːrəti/", phoneticUs: "/əˈθɔːrəti/", syllables: "au·thor·i·ty", meanings: [{ partOfSpeech: "n.", definition: "权威；当局；权力", example: "Only the manager has the authority to sign contracts.", exampleTranslation: "只有经理有权签署合同。", collocations: ["local authorities 地方当局", "have the authority to 有权做"] }] },
  available: { phonetic: "/əˈveɪləbəl/", phoneticUs: "/əˈveɪləbəl/", syllables: "a·vail·a·ble", meanings: [{ partOfSpeech: "adj.", definition: "可用的；有效的；空闲的", example: "The new version of the app is now available for download.", exampleTranslation: "新版本的应用程序现在可以下载了。", collocations: ["available for 可用于", "make available 使可用"] }] },
  balance: { phonetic: "/ˈbæləns/", phoneticUs: "/ˈbæləns/", syllables: "bal·ance", meanings: [{ partOfSpeech: "n.", definition: "平衡；余额；均衡", example: "It's important to find a balance between work and life.", exampleTranslation: "找到工作和生活的平衡很重要。", collocations: ["work-life balance 工作生活平衡", "keep a balance 保持平衡"] }, { partOfSpeech: "v.", definition: "使平衡；权衡", example: "You need to balance the risks and benefits.", exampleTranslation: "你需要权衡风险和收益。", collocations: [] }] },
  bitter: { phonetic: "/ˈbɪtər/", phoneticUs: "/ˈbɪtər/", syllables: "bit·ter", meanings: [{ partOfSpeech: "adj.", definition: "苦的；痛苦的；激烈的", example: "The medicine has a very bitter taste.", exampleTranslation: "这药有很苦的味道。", collocations: ["bitter experience 痛苦经历", "bitter cold 严寒"] }] },
  bond: { phonetic: "/bɑːnd/", phoneticUs: "/bɑːnd/", syllables: "bond", meanings: [{ partOfSpeech: "n.", definition: "纽带；债券；联系", example: "There is a strong bond between the mother and her child.", exampleTranslation: "母亲和孩子之间有着牢固的纽带。", collocations: ["emotional bond 情感纽带", "government bond 政府债券"] }] },
  border: { phonetic: "/ˈbɔːrdər/", phoneticUs: "/ˈbɔːrdər/", syllables: "bor·der", meanings: [{ partOfSpeech: "n.", definition: "边界；边缘；国境", example: "The river forms a natural border between the two countries.", exampleTranslation: "这条河形成了两国之间的天然边界。", collocations: ["cross the border 跨越边界", "border control 边境管制"] }] },
  brand: { phonetic: "/brænd/", phoneticUs: "/brænd/", syllables: "brand", meanings: [{ partOfSpeech: "n.", definition: "品牌；商标；类型", example: "Apple is one of the most valuable brands in the world.", exampleTranslation: "苹果是全球最有价值的品牌之一。", collocations: ["brand image 品牌形象", "brand loyalty 品牌忠诚度"] }] },
  budget: { phonetic: "/ˈbʌdʒɪt/", phoneticUs: "/ˈbʌdʒɪt/", syllables: "bud·get", meanings: [{ partOfSpeech: "n.", definition: "预算；经费", example: "We need to stay within the budget for this project.", exampleTranslation: "我们需要控制在这个项目的预算内。", collocations: ["budget deficit 预算赤字", "on a budget 预算有限"] }] },
  calculate: { phonetic: "/ˈkælkjuleɪt/", phoneticUs: "/ˈkælkjuleɪt/", syllables: "cal·cu·late", meanings: [{ partOfSpeech: "v.", definition: "计算；估计；打算", example: "We need to calculate the total cost of the project.", exampleTranslation: "我们需要计算项目的总成本。", collocations: ["calculate the risk 计算风险", "calculate accurately 精确计算"] }] },
  campaign: { phonetic: "/kæmˈpeɪn/", phoneticUs: "/kæmˈpeɪn/", syllables: "cam·paign", meanings: [{ partOfSpeech: "n.", definition: "运动；战役；活动", example: "The election campaign lasted for three months.", exampleTranslation: "选举活动持续了三个月。", collocations: ["marketing campaign 营销活动", "political campaign 政治运动"] }] },
  capable: { phonetic: "/ˈkeɪpəbəl/", phoneticUs: "/ˈkeɪpəbəl/", syllables: "ca·pa·ble", meanings: [{ partOfSpeech: "adj.", definition: "有能力的；能干的；能够的", example: "She is a highly capable leader with years of experience.", exampleTranslation: "她是一位经验丰富、能力很强的领导者。", collocations: ["capable of 能够", "highly capable 能力强的"] }] },
  capacity: { phonetic: "/kəˈpæsəti/", phoneticUs: "/kəˈpæsəti/", syllables: "ca·pac·i·ty", meanings: [{ partOfSpeech: "n.", definition: "能力；容量；职位", example: "The stadium has a seating capacity of 50,000.", exampleTranslation: "这个体育场可容纳5万人。", collocations: ["production capacity 生产能力", "at full capacity 满负荷"] }] },
  career: { phonetic: "/kəˈrɪr/", phoneticUs: "/kəˈrɪr/", syllables: "ca·reer", meanings: [{ partOfSpeech: "n.", definition: "职业；生涯；事业", example: "She decided to change her career path at the age of 35.", exampleTranslation: "她35岁时决定改变职业道路。", collocations: ["career development 职业发展", "career opportunity 职业机会"] }] },
  category: { phonetic: "/ˈkætəɡɔːri/", phoneticUs: "/ˈkætəɡɔːri/", syllables: "cat·e·go·ry", meanings: [{ partOfSpeech: "n.", definition: "类别；种类；范畴", example: "The books are organized into different categories.", exampleTranslation: "这些书按不同类别排列。", collocations: ["fall into a category 归入某一类", "category management 品类管理"] }] },
  cease: { phonetic: "/siːs/", phoneticUs: "/siːs/", syllables: "cease", meanings: [{ partOfSpeech: "v.", definition: "停止；终止；结束", example: "The company ceased operations after 20 years.", exampleTranslation: "该公司在运营20年后停止了经营。", collocations: ["cease to exist 不复存在", "cease fire 停火"] }] },
  character: { phonetic: "/ˈkærəktər/", phoneticUs: "/ˈkærəktər/", syllables: "char·ac·ter", meanings: [{ partOfSpeech: "n.", definition: "性格；角色；字符；品质", example: "Hard work builds strong character.", exampleTranslation: "努力工作造就坚强的品格。", collocations: ["main character 主角", "moral character 道德品质"] }] },
  circumstance: { phonetic: "/ˈsɜːrkəmstæns/", phoneticUs: "/ˈsɜːrkəmstæns/", syllables: "cir·cum·stance", meanings: [{ partOfSpeech: "n.", definition: "环境；情况；条件", example: "Under no circumstances should you lie to the police.", exampleTranslation: "在任何情况下你都不应该对警察撒谎。", collocations: ["under the circumstances 在这种情况下", "financial circumstances 财务状况"] }] },
  claim: { phonetic: "/kleɪm/", phoneticUs: "/kleɪm/", syllables: "claim", meanings: [{ partOfSpeech: "v.", definition: "声称；要求；索赔", example: "He claims that he saw the accident happen.", exampleTranslation: "他声称亲眼看到事故发生。", collocations: ["claim responsibility 声称负责", "insurance claim 保险索赔"] }, { partOfSpeech: "n.", definition: "主张；要求；声明", example: "The company denied all claims of wrongdoing.", exampleTranslation: "公司否认了所有不当行为的指控。", collocations: [] }] },
  climate: { phonetic: "/ˈklaɪmət/", phoneticUs: "/ˈklaɪmət/", syllables: "cli·mate", meanings: [{ partOfSpeech: "n.", definition: "气候；氛围；趋势", example: "Climate change is one of the biggest challenges we face.", exampleTranslation: "气候变化是我们面临的最大挑战之一。", collocations: ["climate change 气候变化", "business climate 商业环境"] }] },
  command: { phonetic: "/kəˈmænd/", phoneticUs: "/kəˈmænd/", syllables: "com·mand", meanings: [{ partOfSpeech: "n.", definition: "命令；指挥；掌握", example: "She has a good command of three languages.", exampleTranslation: "她精通三种语言。", collocations: ["take command 指挥", "command line 命令行"] }, { partOfSpeech: "v.", definition: "命令；指挥；博得", example: "The officer commanded his troops to retreat.", exampleTranslation: "军官命令他的部队撤退。", collocations: [] }] },
  commit: { phonetic: "/kəˈmɪt/", phoneticUs: "/kəˈmɪt/", syllables: "com·mit", meanings: [{ partOfSpeech: "v.", definition: "犯（罪）；承诺；投入", example: "He committed himself to finishing the project on time.", exampleTranslation: "他承诺按时完成项目。", collocations: ["commit a crime 犯罪", "commit to 致力于"] }] },
  communicate: { phonetic: "/kəˈmjuːnɪkeɪt/", phoneticUs: "/kəˈmjuːnɪkeɪt/", syllables: "com·mu·ni·cate", meanings: [{ partOfSpeech: "v.", definition: "交流；沟通；传达", example: "It's important to communicate your ideas clearly.", exampleTranslation: "清晰地传达你的想法很重要。", collocations: ["communicate with 与…交流", "communicate effectively 有效沟通"] }] },
  compare: { phonetic: "/kəmˈper/", phoneticUs: "/kəmˈper/", syllables: "com·pare", meanings: [{ partOfSpeech: "v.", definition: "比较；对比；比喻", example: "Let's compare the prices before making a decision.", exampleTranslation: "我们做决定之前先比较一下价格。", collocations: ["compare with 与…相比", "compare to 比作"] }] },
  compete: { phonetic: "/kəmˈpiːt/", phoneticUs: "/kəmˈpiːt/", syllables: "com·pete", meanings: [{ partOfSpeech: "v.", definition: "竞争；比赛；对抗", example: "Over fifty companies are competing for the contract.", exampleTranslation: "五十多家公司在争夺这份合同。", collocations: ["compete with 与…竞争", "compete for 争夺"] }] },
  complain: { phonetic: "/kəmˈpleɪn/", phoneticUs: "/kəmˈpleɪn/", syllables: "com·plain", meanings: [{ partOfSpeech: "v.", definition: "抱怨；投诉；发牢骚", example: "Customers complained about the poor service.", exampleTranslation: "顾客抱怨服务质量差。", collocations: ["complain about 抱怨", "complain to 向…投诉"] }] },
  concentrate: { phonetic: "/ˈkɑːnsəntreɪt/", phoneticUs: "/ˈkɑːnsəntreɪt/", syllables: "con·cen·trate", meanings: [{ partOfSpeech: "v.", definition: "集中；专注；浓缩", example: "I need to concentrate on finishing this report.", exampleTranslation: "我需要集中精力完成这份报告。", collocations: ["concentrate on 专注于", "concentrate one's efforts 集中努力"] }] },
  concept: { phonetic: "/ˈkɑːnsept/", phoneticUs: "/ˈkɑːnsept/", syllables: "con·cept", meanings: [{ partOfSpeech: "n.", definition: "概念；观念；想法", example: "The concept of time is different in various cultures.", exampleTranslation: "时间的概念在不同文化中是不同的。", collocations: ["basic concept 基本概念", "new concept 新概念"] }] },
  concern: { phonetic: "/kənˈsɜːrn/", phoneticUs: "/kənˈsɜːrn/", syllables: "con·cern", meanings: [{ partOfSpeech: "n.", definition: "关心；担忧；涉及的事情", example: "Environmental protection is a major concern for everyone.", exampleTranslation: "环境保护是每个人的重大关切。", collocations: ["concern about 对…的担忧", "show concern 表示关心"] }, { partOfSpeech: "v.", definition: "涉及；关心；使担忧", example: "This issue concerns all of us.", exampleTranslation: "这个问题关系到我们所有人。", collocations: [] }] },
  conflict: { phonetic: "/ˈkɑːnflɪkt/", phoneticUs: "/ˈkɑːnflɪkt/", syllables: "con·flict", meanings: [{ partOfSpeech: "n.", definition: "冲突；矛盾；斗争", example: "The two countries are trying to resolve the conflict peacefully.", exampleTranslation: "两国正试图和平解决冲突。", collocations: ["armed conflict 武装冲突", "conflict of interest 利益冲突"] }, { partOfSpeech: "v.", definition: "冲突；抵触", example: "His views conflict with those of his colleagues.", exampleTranslation: "他的观点与同事的观点相冲突。", collocations: [] }] },
  conscious: { phonetic: "/ˈkɑːnʃəs/", phoneticUs: "/ˈkɑːnʃəs/", syllables: "con·scious", meanings: [{ partOfSpeech: "adj.", definition: "有意识的；清醒的；注意到的", example: "She was conscious of the fact that everyone was watching her.", exampleTranslation: "她意识到每个人都在看着她。", collocations: ["be conscious of 意识到", "environmentally conscious 有环保意识的"] }] },
  constant: { phonetic: "/ˈkɑːnstənt/", phoneticUs: "/ˈkɑːnstənt/", syllables: "con·stant", meanings: [{ partOfSpeech: "adj.", definition: "不断的；恒定的；不变的", example: "The constant noise from the construction site was annoying.", exampleTranslation: "建筑工地不断传来的噪音很烦人。", collocations: ["constant change 不断变化", "constant temperature 恒温"] }] },
  construct: { phonetic: "/kənˈstrʌkt/", phoneticUs: "/kənˈstrʌkt/", syllables: "con·struct", meanings: [{ partOfSpeech: "v.", definition: "建造；构建；创建", example: "They are constructing a new bridge across the river.", exampleTranslation: "他们正在河上建造一座新桥。", collocations: ["construct a building 建造建筑", "construct an argument 构建论点"] }] },
  consume: { phonetic: "/kənˈsuːm/", phoneticUs: "/kənˈsuːm/", syllables: "con·sume", meanings: [{ partOfSpeech: "v.", definition: "消耗；消费；吃；喝", example: "This device consumes a lot of electricity.", exampleTranslation: "这个设备耗电很大。", collocations: ["consume resources 消耗资源", "consume energy 消耗能量"] }] },
  contain: { phonetic: "/kənˈteɪn/", phoneticUs: "/kənˈteɪn/", syllables: "con·tain", meanings: [{ partOfSpeech: "v.", definition: "包含；容纳；控制", example: "The report contains important information about the project.", exampleTranslation: "这份报告包含有关项目的重要信息。", collocations: ["contain information 包含信息", "contain oneself 控制自己"] }] },
  contract: { phonetic: "/ˈkɑːntrækt/", phoneticUs: "/ˈkɑːntrækt/", syllables: "con·tract", meanings: [{ partOfSpeech: "n.", definition: "合同；合约；契约", example: "Both parties signed the contract yesterday.", exampleTranslation: "双方昨天签署了合同。", collocations: ["sign a contract 签订合同", "employment contract 雇佣合同"] }, { partOfSpeech: "v.", definition: "收缩；签合同", example: "Metals contract when they cool down.", exampleTranslation: "金属冷却时会收缩。", collocations: [] }] },
  controversy: { phonetic: "/ˈkɑːntrəvɜːrsi/", phoneticUs: "/ˈkɑːntrəvɜːrsi/", syllables: "con·tro·ver·sy", meanings: [{ partOfSpeech: "n.", definition: "争论；争议；论战", example: "The new policy has caused a lot of controversy.", exampleTranslation: "新政策引起了很多争议。", collocations: ["cause controversy 引起争议", "political controversy 政治争议"] }] },
  convince: { phonetic: "/kənˈvɪns/", phoneticUs: "/kənˈvɪns/", syllables: "con·vince", meanings: [{ partOfSpeech: "v.", definition: "说服；使信服；使确信", example: "We need to convince investors that this is a good opportunity.", exampleTranslation: "我们需要说服投资者这是一个好机会。", collocations: ["convince sb of sth 使某人信服某事", "convince sb to do 说服某人做"] }] },
  cooperate: { phonetic: "/koʊˈɑːpəreɪt/", phoneticUs: "/koʊˈɑːpəreɪt/", syllables: "co·op·er·ate", meanings: [{ partOfSpeech: "v.", definition: "合作；协作；配合", example: "The two companies agreed to cooperate on the new product.", exampleTranslation: "两家公司同意在新产品上合作。", collocations: ["cooperate with 与…合作", "cooperate closely 紧密合作"] }] },
  crash: { phonetic: "/kræʃ/", phoneticUs: "/kræʃ/", syllables: "crash", meanings: [{ partOfSpeech: "n.", definition: "碰撞；崩溃；坠毁", example: "The stock market crash of 2008 affected the global economy.", exampleTranslation: "2008年的股市崩盘影响了全球经济。", collocations: ["car crash 车祸", "system crash 系统崩溃"] }, { partOfSpeech: "v.", definition: "碰撞；崩溃；坠毁", example: "The computer crashed and I lost all my work.", exampleTranslation: "电脑崩溃了，我所有的工作都丢了。", collocations: [] }] },
  criminal: { phonetic: "/ˈkrɪmɪnəl/", phoneticUs: "/ˈkrɪmɪnəl/", syllables: "crim·i·nal", meanings: [{ partOfSpeech: "adj.", definition: "犯罪的；刑事的；罪犯的", example: "He has a criminal record for theft.", exampleTranslation: "他有盗窃的犯罪记录。", collocations: ["criminal law 刑法", "criminal behavior 犯罪行为"] }, { partOfSpeech: "n.", definition: "罪犯；犯人", example: "The police arrested the criminal within 24 hours.", exampleTranslation: "警察在24小时内逮捕了罪犯。", collocations: [] }] },
  crisis: { phonetic: "/ˈkraɪsɪs/", phoneticUs: "/ˈkraɪsɪs/", syllables: "cri·sis", meanings: [{ partOfSpeech: "n.", definition: "危机；紧要关头；转折点", example: "The country is facing an economic crisis.", exampleTranslation: "这个国家正面临经济危机。", collocations: ["financial crisis 金融危机", "crisis management 危机管理"] }] },
  crucial: { phonetic: "/ˈkruːʃəl/", phoneticUs: "/ˈkruːʃəl/", syllables: "cru·cial", meanings: [{ partOfSpeech: "adj.", definition: "关键的；至关重要的；决定性的", example: "Getting enough sleep is crucial for your health.", exampleTranslation: "充足的睡眠对你的健康至关重要。", collocations: ["crucial role 关键作用", "crucial factor 关键因素"] }] },
  debate: { phonetic: "/dɪˈbeɪt/", phoneticUs: "/dɪˈbeɪt/", syllables: "de·bate", meanings: [{ partOfSpeech: "n.", definition: "辩论；争论；讨论", example: "There's an ongoing debate about the effectiveness of this policy.", exampleTranslation: "关于这个政策的有效性正在进行辩论。", collocations: ["public debate 公开辩论", "debate over 关于…的争论"] }, { partOfSpeech: "v.", definition: "辩论；争论；考虑", example: "We debated whether to accept the offer.", exampleTranslation: "我们讨论了是否接受这个提议。", collocations: [] }] },
  decade: { phonetic: "/ˈdekeɪd/", phoneticUs: "/ˈdekeɪd/", syllables: "dec·ade", meanings: [{ partOfSpeech: "n.", definition: "十年；十年期间", example: "The city has changed dramatically over the past decade.", exampleTranslation: "过去十年间这座城市发生了巨大的变化。", collocations: ["over the past decade 过去十年", "decades of experience 数十年的经验"] }] },
  decline: { phonetic: "/dɪˈklaɪn/", phoneticUs: "/dɪˈklaɪn/", syllables: "de·cline", meanings: [{ partOfSpeech: "v.", definition: "下降；减少；拒绝；衰落", example: "Sales declined by 15% compared to last year.", exampleTranslation: "销售额比去年下降了15%。", collocations: ["decline an offer 拒绝提议", "sharp decline 急剧下降"] }, { partOfSpeech: "n.", definition: "下降；衰退", example: "There has been a decline in the number of new students.", exampleTranslation: "新生人数出现了下降。", collocations: [] }] },
  defend: { phonetic: "/dɪˈfend/", phoneticUs: "/dɪˈfend/", syllables: "de·fend", meanings: [{ partOfSpeech: "v.", definition: "防御；保护；辩护", example: "Everyone has the right to defend themselves.", exampleTranslation: "每个人都有权为自己辩护。", collocations: ["defend against 防御", "defend one's rights 捍卫权利"] }] },
  define: { phonetic: "/dɪˈfaɪn/", phoneticUs: "/dɪˈfaɪn/", syllables: "de·fine", meanings: [{ partOfSpeech: "v.", definition: "定义；界定；明确", example: "How do you define success in your life?", exampleTranslation: "你如何定义生活中的成功？", collocations: ["define clearly 明确界定", "define the role 定义角色"] }] },
  deliver: { phonetic: "/dɪˈlɪvər/", phoneticUs: "/dɪˈlɪvər/", syllables: "de·liv·er", meanings: [{ partOfSpeech: "v.", definition: "递送；交付；发表；接生", example: "The package will be delivered within three business days.", exampleTranslation: "包裹将在三个工作日内送达。", collocations: ["deliver a speech 发表演讲", "deliver results 交付成果"] }] },
  deserve: { phonetic: "/dɪˈzɜːrv/", phoneticUs: "/dɪˈzɜːrv/", syllables: "de·serve", meanings: [{ partOfSpeech: "v.", definition: "值得；应得；应受", example: "You deserve a holiday after working so hard.", exampleTranslation: "你工作这么努力，应该休个假。", collocations: ["deserve attention 值得关注", "deserve better 值得更好"] }] },
  despite: { phonetic: "/dɪˈspaɪt/", phoneticUs: "/dɪˈspaɪt/", syllables: "de·spite", meanings: [{ partOfSpeech: "prep.", definition: "尽管；不管；虽然", example: "Despite the rain, the game continued as planned.", exampleTranslation: "尽管下雨，比赛仍按计划进行。", collocations: ["despite the fact that 尽管事实是"] }] },
  destination: { phonetic: "/ˌdestɪˈneɪʃən/", phoneticUs: "/ˌdestɪˈneɪʃən/", syllables: "des·ti·na·tion", meanings: [{ partOfSpeech: "n.", definition: "目的地；终点；目标", example: "Our final destination is the capital city.", exampleTranslation: "我们的最终目的地是首都。", collocations: ["tourist destination 旅游目的地", "final destination 最终目的地"] }] },
  detect: { phonetic: "/dɪˈtekt/", phoneticUs: "/dɪˈtekt/", syllables: "de·tect", meanings: [{ partOfSpeech: "v.", definition: "发现；探测；察觉", example: "The system can detect any unusual activity.", exampleTranslation: "系统可以检测到任何异常活动。", collocations: ["detect changes 检测变化", "detect early signs 发现早期迹象"] }] },
  determine: { phonetic: "/dɪˈtɜːrmɪn/", phoneticUs: "/dɪˈtɜːrmɪn/", syllables: "de·ter·mine", meanings: [{ partOfSpeech: "v.", definition: "决定；确定；下决心", example: "Age shouldn't determine your ability to learn new skills.", exampleTranslation: "年龄不应该决定你学习新技能的能力。", collocations: ["determine the outcome 决定结果", "be determined to 决心"] }] },
  device: { phonetic: "/dɪˈvaɪs/", phoneticUs: "/dɪˈvaɪs/", syllables: "de·vice", meanings: [{ partOfSpeech: "n.", definition: "设备；装置；手段", example: "Smartphones have become an essential device for modern life.", exampleTranslation: "智能手机已成为现代生活必不可少的设备。", collocations: ["mobile device 移动设备", "electronic device 电子设备"] }] },
  discipline: { phonetic: "/ˈdɪsɪplɪn/", phoneticUs: "/ˈdɪsɪplɪn/", syllables: "dis·ci·pline", meanings: [{ partOfSpeech: "n.", definition: "纪律；学科；训练", example: "Learning a language requires discipline and regular practice.", exampleTranslation: "学习语言需要纪律和定期练习。", collocations: ["self-discipline 自律", "academic discipline 学科"] }] },
  discount: { phonetic: "/ˈdɪskaʊnt/", phoneticUs: "/ˈdɪskaʊnt/", syllables: "dis·count", meanings: [{ partOfSpeech: "n.", definition: "折扣；优惠", example: "Students can get a 20% discount on all books.", exampleTranslation: "学生购买所有书籍可享受八折优惠。", collocations: ["offer a discount 提供折扣", "discount rate 贴现率"] }] },
  display: { phonetic: "/dɪˈspleɪ/", phoneticUs: "/dɪˈspleɪ/", syllables: "dis·play", meanings: [{ partOfSpeech: "v.", definition: "展示；显示；陈列", example: "The museum displays artifacts from ancient civilizations.", exampleTranslation: "博物馆展示了古代文明的文物。", collocations: ["display information 显示信息", "on display 展出中"] }, { partOfSpeech: "n.", definition: "展示；显示器", example: "The artwork is now on public display.", exampleTranslation: "这件艺术品现在公开展出。", collocations: [] }] },
  distinct: { phonetic: "/dɪˈstɪŋkt/", phoneticUs: "/dɪˈstɪŋkt/", syllables: "dis·tinct", meanings: [{ partOfSpeech: "adj.", definition: "明显的；不同的；独特的", example: "There are three distinct types of customers in this market.", exampleTranslation: "这个市场上有三种不同类型的客户。", collocations: ["distinct from 与…不同", "distinct advantage 明显优势"] }] },
  distribute: { phonetic: "/dɪˈstrɪbjuːt/", phoneticUs: "/dɪˈstrɪbjuːt/", syllables: "dis·trib·ute", meanings: [{ partOfSpeech: "v.", definition: "分配；分布；分发", example: "The charity distributes food to families in need.", exampleTranslation: "该慈善机构向有需要的家庭分发食物。", collocations: ["distribute evenly 均匀分布", "distribute resources 分配资源"] }] },
  document: { phonetic: "/ˈdɑːkjumənt/", phoneticUs: "/ˈdɑːkjumənt/", syllables: "doc·u·ment", meanings: [{ partOfSpeech: "n.", definition: "文件；文档；证件", example: "Please sign the document and return it by email.", exampleTranslation: "请签署文件并通过电子邮件返回。", collocations: ["official document 官方文件", "legal document 法律文件"] }, { partOfSpeech: "v.", definition: "记录；记载", example: "Researchers documented the effects of the new drug.", exampleTranslation: "研究人员记录了新药的效果。", collocations: [] }] },
  durable: { phonetic: "/ˈdʊrəbəl/", phoneticUs: "/ˈdʊrəbəl/", syllables: "du·ra·ble", meanings: [{ partOfSpeech: "adj.", definition: "耐用的；持久的；经久的", example: "This brand is known for its durable products.", exampleTranslation: "这个品牌以其耐用的产品而闻名。", collocations: ["durable goods 耐用品", "durable material 耐用材料"] }] },
  dynamic: { phonetic: "/daɪˈnæmɪk/", phoneticUs: "/daɪˈnæmɪk/", syllables: "dy·nam·ic", meanings: [{ partOfSpeech: "adj.", definition: "动态的；充满活力的；不断变化的", example: "The tech industry is a dynamic and fast-changing field.", exampleTranslation: "科技行业是一个充满活力且快速变化的领域。", collocations: ["dynamic environment 动态环境", "dynamic personality 充满活力的个性"] }] },
  elaborate: { phonetic: "/ɪˈlæbərət/", phoneticUs: "/ɪˈlæbərət/", syllables: "e·lab·o·rate", meanings: [{ partOfSpeech: "adj.", definition: "详细的；精心制作的；复杂的", example: "The team came up with an elaborate plan for the launch.", exampleTranslation: "团队为发布制定了一个精心设计的计划。", collocations: ["elaborate design 精心设计"] }, { partOfSpeech: "v.", definition: "详细说明；阐述", example: "Could you elaborate on your proposal?", exampleTranslation: "你能详细说明一下你的建议吗？", collocations: [] }] },
  element: { phonetic: "/ˈelɪmənt/", phoneticUs: "/ˈelɪmənt/", syllables: "el·e·ment", meanings: [{ partOfSpeech: "n.", definition: "元素；要素；成分", example: "Trust is a key element of any successful relationship.", exampleTranslation: "信任是任何成功关系的关键要素。", collocations: ["key element 关键要素", "chemical element 化学元素"] }] },
  emotion: { phonetic: "/ɪˈmoʊʃən/", phoneticUs: "/ɪˈmoʊʃən/", syllables: "e·mo·tion", meanings: [{ partOfSpeech: "n.", definition: "情感；情绪；感情", example: "Music can express emotions that words cannot describe.", exampleTranslation: "音乐可以表达文字无法描述的情感。", collocations: ["express emotion 表达情感", "emotional intelligence 情商"] }] },
  emphasis: { phonetic: "/ˈemfəsɪs/", phoneticUs: "/ˈemfəsɪs/", syllables: "em·pha·sis", meanings: [{ partOfSpeech: "n.", definition: "强调；重点；重视", example: "The school places great emphasis on creative thinking.", exampleTranslation: "这所学校非常重视创造性思维。", collocations: ["put emphasis on 强调", "place emphasis on 重视"] }] },
  employ: { phonetic: "/ɪmˈplɔɪ/", phoneticUs: "/ɪmˈplɔɪ/", syllables: "em·ploy", meanings: [{ partOfSpeech: "v.", definition: "雇用；使用；利用", example: "The company employs over 5,000 people worldwide.", exampleTranslation: "该公司在全球雇用了5000多名员工。", collocations: ["employ a method 使用方法", "employ workers 雇用工人"] }] },
  enable: { phonetic: "/ɪˈneɪbəl/", phoneticUs: "/ɪˈneɪbəl/", syllables: "en·a·ble", meanings: [{ partOfSpeech: "v.", definition: "使能够；使可能；授权", example: "This scholarship enabled her to attend university.", exampleTranslation: "这笔奖学金使她能够上大学。", collocations: ["enable sb to do 使某人能够做", "enable access 允许访问"] }] },
  encounter: { phonetic: "/ɪnˈkaʊntər/", phoneticUs: "/ɪnˈkaʊntər/", syllables: "en·coun·ter", meanings: [{ partOfSpeech: "v.", definition: "遭遇；遇到；邂逅", example: "We encountered some unexpected problems during the trip.", exampleTranslation: "我们在旅途中遇到了一些意外的问题。", collocations: ["encounter difficulties 遇到困难", "encounter resistance 遇到阻力"] }] },
  encourage: { phonetic: "/ɪnˈkɜːrɪdʒ/", phoneticUs: "/ɪnˈkɜːrɪdʒ/", syllables: "en·cour·age", meanings: [{ partOfSpeech: "v.", definition: "鼓励；激励；促进", example: "Teachers should encourage students to ask questions.", exampleTranslation: "教师应该鼓励学生提问。", collocations: ["encourage participation 鼓励参与", "encourage innovation 鼓励创新"] }] },
  engage: { phonetic: "/ɪnˈɡeɪdʒ/", phoneticUs: "/ɪnˈɡeɪdʒ/", syllables: "en·gage", meanings: [{ partOfSpeech: "v.", definition: "参与；从事；吸引；订婚", example: "We need to engage more young people in community service.", exampleTranslation: "我们需要让更多年轻人参与社区服务。", collocations: ["engage in 参与", "engage with 与…互动"] }] },
  enormous: { phonetic: "/ɪˈnɔːrməs/", phoneticUs: "/ɪˈnɔːrməs/", syllables: "e·nor·mous", meanings: [{ partOfSpeech: "adj.", definition: "巨大的；庞大的；极大的", example: "The project has enormous potential for growth.", exampleTranslation: "这个项目有巨大的增长潜力。", collocations: ["enormous amount 大量", "enormous impact 巨大影响"] }] },
  ensure: { phonetic: "/ɪnˈʃʊr/", phoneticUs: "/ɪnˈʃʊr/", syllables: "en·sure", meanings: [{ partOfSpeech: "v.", definition: "确保；保证；使安全", example: "Please ensure that all doors are locked before leaving.", exampleTranslation: "离开前请确保所有门都锁好了。", collocations: ["ensure safety 确保安全", "ensure compliance 确保合规"] }] },
  evaluate: { phonetic: "/ɪˈvæljueɪt/", phoneticUs: "/ɪˈvæljueɪt/", syllables: "e·val·u·ate", meanings: [{ partOfSpeech: "v.", definition: "评价；评估；估价", example: "We need to evaluate the effectiveness of the new system.", exampleTranslation: "我们需要评估新系统的有效性。", collocations: ["evaluate performance 评估表现", "evaluate the impact 评估影响"] }] },
  eventually: { phonetic: "/ɪˈventʃuəli/", phoneticUs: "/ɪˈventʃuəli/", syllables: "e·ven·tu·al·ly", meanings: [{ partOfSpeech: "adv.", definition: "最终；终于；总有一天", example: "If you keep practicing, you will eventually master it.", exampleTranslation: "如果你坚持练习，最终会掌握它。", collocations: [] }] },
  exaggerate: { phonetic: "/ɪɡˈzædʒəreɪt/", phoneticUs: "/ɪɡˈzædʒəreɪt/", syllables: "ex·ag·ger·ate", meanings: [{ partOfSpeech: "v.", definition: "夸大；夸张；言过其实", example: "He tends to exaggerate his achievements.", exampleTranslation: "他倾向于夸大自己的成就。", collocations: ["exaggerate the importance 夸大重要性"] }] },
  exception: { phonetic: "/ɪkˈsepʃən/", phoneticUs: "/ɪkˈsepʃən/", syllables: "ex·cep·tion", meanings: [{ partOfSpeech: "n.", definition: "例外；除外；异议", example: "With the exception of Tom, everyone passed the exam.", exampleTranslation: "除了汤姆，每个人都通过了考试。", collocations: ["without exception 毫无例外", "make an exception 破例"] }] },
  excessive: { phonetic: "/ɪkˈsesɪv/", phoneticUs: "/ɪkˈsesɪv/", syllables: "ex·ces·sive", meanings: [{ partOfSpeech: "adj.", definition: "过度的；过多的；极度的", example: "Excessive use of social media can affect your mental health.", exampleTranslation: "过度使用社交媒体会影响你的心理健康。", collocations: ["excessive consumption 过度消费", "excessive force 过度武力"] }] },
  executive: { phonetic: "/ɪɡˈzekjətɪv/", phoneticUs: "/ɪɡˈzekjətɪv/", syllables: "ex·ec·u·tive", meanings: [{ partOfSpeech: "n.", definition: "主管；高管；行政部门", example: "The company's executive team meets every Monday.", exampleTranslation: "公司的高管团队每周一开会。", collocations: ["chief executive 首席执行官", "executive power 行政权"] }, { partOfSpeech: "adj.", definition: "行政的；管理的；高级的", example: "She holds an executive position at the bank.", exampleTranslation: "她在银行担任管理职位。", collocations: [] }] },
  expand: { phonetic: "/ɪkˈspænd/", phoneticUs: "/ɪkˈspænd/", syllables: "ex·pand", meanings: [{ partOfSpeech: "v.", definition: "扩展；膨胀；扩大", example: "The company plans to expand its business overseas.", exampleTranslation: "公司计划将业务扩展到海外。", collocations: ["expand rapidly 迅速扩张", "expand one's knowledge 扩展知识"] }] },
  expense: { phonetic: "/ɪkˈspens/", phoneticUs: "/ɪkˈspens/", syllables: "ex·pense", meanings: [{ partOfSpeech: "n.", definition: "花费；代价；开支", example: "Travel expenses can be reimbursed by the company.", exampleTranslation: "差旅费可以由公司报销。", collocations: ["at the expense of 以…为代价", "living expenses 生活开支"] }] },
  extend: { phonetic: "/ɪkˈstend/", phoneticUs: "/ɪkˈstend/", syllables: "ex·tend", meanings: [{ partOfSpeech: "v.", definition: "延伸；扩展；延长；提供", example: "We decided to extend the deadline by one week.", exampleTranslation: "我们决定将截止日期延长一周。", collocations: ["extend a helping hand 伸出援手", "extend beyond 超出"] }] },
  external: { phonetic: "/ɪkˈstɜːrnəl/", phoneticUs: "/ɪkˈstɜːrnəl/", syllables: "ex·ter·nal", meanings: [{ partOfSpeech: "adj.", definition: "外部的；外面的；外界的", example: "External factors such as the economy can affect our sales.", exampleTranslation: "经济等外部因素会影响我们的销售。", collocations: ["external environment 外部环境", "external pressure 外部压力"] }] },
  extraordinary: { phonetic: "/ɪkˈstrɔːrdəneri/", phoneticUs: "/ɪkˈstrɔːrdəneri/", syllables: "ex·tra·or·di·nar·y", meanings: [{ partOfSpeech: "adj.", definition: "非凡的；特别的；卓越的", example: "She has shown extraordinary courage in facing her illness.", exampleTranslation: "她在面对疾病时表现出非凡的勇气。", collocations: ["extraordinary achievement 非凡成就", "extraordinary circumstances 特殊情况"] }] },
  extreme: { phonetic: "/ɪkˈstriːm/", phoneticUs: "/ɪkˈstriːm/", syllables: "ex·treme", meanings: [{ partOfSpeech: "adj.", definition: "极端的；极度的；极限的", example: "Extreme weather events are becoming more frequent.", exampleTranslation: "极端天气事件变得越来越频繁。", collocations: ["extreme sports 极限运动", "extreme caution 极端谨慎"] }, { partOfSpeech: "n.", definition: "极端；极限", example: "He went from one extreme to the other.", exampleTranslation: "他从一个极端走向另一个极端。", collocations: [] }] },
  facility: { phonetic: "/fəˈsɪləti/", phoneticUs: "/fəˈsɪləti/", syllables: "fa·cil·i·ty", meanings: [{ partOfSpeech: "n.", definition: "设施；设备；场所", example: "The hotel has excellent sports facilities.", exampleTranslation: "这家酒店有很好的体育设施。", collocations: ["public facilities 公共设施", "healthcare facility 医疗机构"] }] },
  factor: { phonetic: "/ˈfæktər/", phoneticUs: "/ˈfæktər/", syllables: "fac·tor", meanings: [{ partOfSpeech: "n.", definition: "因素；要素；因子", example: "Cost is an important factor in any business decision.", exampleTranslation: "成本是任何商业决策的重要因素。", collocations: ["key factor 关键因素", "risk factor 风险因素"] }] },
  fade: { phonetic: "/feɪd/", phoneticUs: "/feɪd/", syllables: "fade", meanings: [{ partOfSpeech: "v.", definition: "褪色；逐渐消失；减弱", example: "The color of the curtains has faded over time.", exampleTranslation: "窗帘的颜色随着时间的推移已经褪色。", collocations: ["fade away 逐渐消失", "fade out 淡出"] }] },
  faith: { phonetic: "/feɪθ/", phoneticUs: "/feɪθ/", syllables: "faith", meanings: [{ partOfSpeech: "n.", definition: "信仰；信心；信任", example: "We have faith in our team's ability to succeed.", exampleTranslation: "我们相信我们的团队有能力取得成功。", collocations: ["have faith in 对…有信心", "in good faith 善意地"] }] },
  fashion: { phonetic: "/ˈfæʃən/", phoneticUs: "/ˈfæʃən/", syllables: "fash·ion", meanings: [{ partOfSpeech: "n.", definition: "时尚；时装；方式", example: "The fashion industry is constantly changing.", exampleTranslation: "时尚行业在不断变化。", collocations: ["fashion show 时装秀", "in fashion 流行中"] }] },
  feature: { phonetic: "/ˈfiːtʃər/", phoneticUs: "/ˈfiːtʃər/", syllables: "fea·ture", meanings: [{ partOfSpeech: "n.", definition: "特征；特色；功能", example: "The new phone has many advanced features.", exampleTranslation: "这款新手机有许多先进功能。", collocations: ["key feature 主要特征", "safety feature 安全特性"] }, { partOfSpeech: "v.", definition: "以…为特色；特写", example: "The film features an all-star cast.", exampleTranslation: "这部电影以全明星阵容为特色。", collocations: [] }] },
  finance: { phonetic: "/ˈfaɪnæns/", phoneticUs: "/ˈfaɪnæns/", syllables: "fi·nance", meanings: [{ partOfSpeech: "n.", definition: "金融；财政；资金", example: "She works in the finance department of a large company.", exampleTranslation: "她在一家大公司财务部门工作。", collocations: ["public finance 公共财政", "finance minister 财政部长"] }, { partOfSpeech: "v.", definition: "为…提供资金", example: "The project is financed by the government.", exampleTranslation: "这个项目由政府资助。", collocations: [] }] },
  flexible: { phonetic: "/ˈfleksɪbəl/", phoneticUs: "/ˈfleksɪbəl/", syllables: "flex·i·ble", meanings: [{ partOfSpeech: "adj.", definition: "灵活的；柔韧的；可变通的", example: "We offer flexible working hours for all employees.", exampleTranslation: "我们为所有员工提供灵活的工作时间。", collocations: ["flexible approach 灵活的方法", "flexible schedule 灵活的时间表"] }] },
  flourish: { phonetic: "/ˈflɜːrɪʃ/", phoneticUs: "/ˈflɜːrɪʃ/", syllables: "flour·ish", meanings: [{ partOfSpeech: "v.", definition: "繁荣；兴旺；茁壮成长", example: "Small businesses have flourished in this area recently.", exampleTranslation: "最近这个地区的小企业蓬勃发展。", collocations: ["flourish in 在…中繁荣", "continue to flourish 继续繁荣"] }] },
  focus: { phonetic: "/ˈfoʊkəs/", phoneticUs: "/ˈfoʊkəs/", syllables: "fo·cus", meanings: [{ partOfSpeech: "v.", definition: "集中；聚焦；专注", example: "You need to focus on what's most important.", exampleTranslation: "你需要专注于最重要的事情。", collocations: ["focus on 专注于", "focus attention 集中注意力"] }, { partOfSpeech: "n.", definition: "焦点；中心；重点", example: "The focus of the meeting is budget planning.", exampleTranslation: "会议的重点是预算规划。", collocations: [] }] },
  forecast: { phonetic: "/ˈfɔːrkæst/", phoneticUs: "/ˈfɔːrkæst/", syllables: "fore·cast", meanings: [{ partOfSpeech: "n.", definition: "预报；预测；展望", example: "The weather forecast says it will rain tomorrow.", exampleTranslation: "天气预报说明天会下雨。", collocations: ["economic forecast 经济预测", "weather forecast 天气预报"] }] },
  foundation: { phonetic: "/faʊnˈdeɪʃən/", phoneticUs: "/faʊnˈdeɪʃən/", syllables: "foun·da·tion", meanings: [{ partOfSpeech: "n.", definition: "基础；基金会；地基", example: "Education is the foundation of a successful society.", exampleTranslation: "教育是成功社会的基础。", collocations: ["lay the foundation 奠定基础", "charitable foundation 慈善基金会"] }] },
  frequent: { phonetic: "/ˈfriːkwənt/", phoneticUs: "/ˈfriːkwənt/", syllables: "fre·quent", meanings: [{ partOfSpeech: "adj.", definition: "频繁的；经常的；常见的", example: "Frequent exercise can reduce the risk of heart disease.", exampleTranslation: "经常锻炼可以降低心脏病的风险。", collocations: ["frequent flyer 常旅客", "frequent visitor 常客"] }] },
  fulfill: { phonetic: "/fʊlˈfɪl/", phoneticUs: "/fʊlˈfɪl/", syllables: "ful·fill", meanings: [{ partOfSpeech: "v.", definition: "实现；履行；满足", example: "He fulfilled his dream of becoming a pilot.", exampleTranslation: "他实现了成为飞行员的梦想。", collocations: ["fulfill a requirement 满足要求", "fulfill one's potential 发挥潜力"] }] },
  fundamental: { phonetic: "/ˌfʌndəˈmentəl/", phoneticUs: "/ˌfʌndəˈmentəl/", syllables: "fun·da·men·tal", meanings: [{ partOfSpeech: "adj.", definition: "基本的；基础的；根本的", example: "Freedom of speech is a fundamental human right.", exampleTranslation: "言论自由是一项基本人权。", collocations: ["fundamental principle 基本原则", "fundamental change 根本性变化"] }] },
  generous: { phonetic: "/ˈdʒenərəs/", phoneticUs: "/ˈdʒenərəs/", syllables: "gen·er·ous", meanings: [{ partOfSpeech: "adj.", definition: "慷慨的；大方的；宽厚的", example: "She is always generous with her time and advice.", exampleTranslation: "她总是慷慨地付出时间和建议。", collocations: ["generous donation 慷慨捐赠", "generous offer 慷慨的提议"] }] },
  genuine: { phonetic: "/ˈdʒenjuɪn/", phoneticUs: "/ˈdʒenjuɪn/", syllables: "gen·u·ine", meanings: [{ partOfSpeech: "adj.", definition: "真正的；真诚的；真实的", example: "He showed a genuine interest in helping others.", exampleTranslation: "他表现出对帮助他人的真诚兴趣。", collocations: ["genuine concern 真诚的关心", "genuine leather 真皮"] }] },
  guarantee: { phonetic: "/ˌɡærənˈtiː/", phoneticUs: "/ˌɡærənˈtiː/", syllables: "guar·an·tee", meanings: [{ partOfSpeech: "n.", definition: "保证；担保；保修", example: "The product comes with a three-year guarantee.", exampleTranslation: "该产品提供三年保修。", collocations: ["money-back guarantee 退款保证", "quality guarantee 质量保证"] }, { partOfSpeech: "v.", definition: "保证；担保", example: "I can't guarantee that the plan will work.", exampleTranslation: "我不能保证这个计划一定有效。", collocations: [] }] },
  hesitate: { phonetic: "/ˈhezɪteɪt/", phoneticUs: "/ˈhezɪteɪt/", syllables: "hes·i·tate", meanings: [{ partOfSpeech: "v.", definition: "犹豫；迟疑；不情愿", example: "Don't hesitate to contact us if you need help.", exampleTranslation: "如果需要帮助，请不要犹豫联系我们。", collocations: ["hesitate to do 犹豫做某事", "without hesitating 毫不犹豫"] }] },
  highlight: { phonetic: "/ˈhaɪlaɪt/", phoneticUs: "/ˈhaɪlaɪt/", syllables: "high·light", meanings: [{ partOfSpeech: "v.", definition: "强调；突出；使注意", example: "The report highlights several important issues.", exampleTranslation: "该报告强调了几个重要问题。", collocations: ["highlight the importance 强调重要性", "highlight differences 突出差异"] }, { partOfSpeech: "n.", definition: "亮点；最精彩的部分", example: "The highlight of the trip was visiting the Great Wall.", exampleTranslation: "这次旅行的亮点是参观长城。", collocations: [] }] },
  horizon: { phonetic: "/həˈraɪzən/", phoneticUs: "/həˈraɪzən/", syllables: "ho·ri·zon", meanings: [{ partOfSpeech: "n.", definition: "地平线；眼界；范围", example: "Traveling broadens your horizons and opens your mind.", exampleTranslation: "旅行拓宽你的视野，打开你的思维。", collocations: ["broaden one's horizons 开阔眼界", "on the horizon 即将到来"] }] },
  incident: { phonetic: "/ˈɪnsɪdənt/", phoneticUs: "/ˈɪnsɪdənt/", syllables: "in·ci·dent", meanings: [{ partOfSpeech: "n.", definition: "事件；事故；冲突", example: "The police are investigating the incident.", exampleTranslation: "警方正在调查这起事件。", collocations: ["isolated incident 孤立事件", "security incident 安全事件"] }] },
  indicate: { phonetic: "/ˈɪndɪkeɪt/", phoneticUs: "/ˈɪndɪkeɪt/", syllables: "in·di·cate", meanings: [{ partOfSpeech: "v.", definition: "表明；指示；显示", example: "Research indicates that exercise improves mental health.", exampleTranslation: "研究表明锻炼可以改善心理健康。", collocations: ["indicate clearly 明确表明", "as indicated above 如上所述"] }] },
  individual: { phonetic: "/ˌɪndɪˈvɪdʒuəl/", phoneticUs: "/ˌɪndɪˈvɪdʒuəl/", syllables: "in·di·vid·u·al", meanings: [{ partOfSpeech: "n.", definition: "个人；个体", example: "Each individual has the right to express their opinion.", exampleTranslation: "每个人都有表达自己意见的权利。", collocations: ["individual needs 个人需求"] }, { partOfSpeech: "adj.", definition: "个人的；个体的；独特的", example: "We provide individual attention to each student.", exampleTranslation: "我们对每个学生给予个别关注。", collocations: [] }] },
  inevitable: { phonetic: "/ɪnˈevɪtəbəl/", phoneticUs: "/ɪnˈevɪtəbəl/", syllables: "in·ev·i·ta·ble", meanings: [{ partOfSpeech: "adj.", definition: "不可避免的；必然发生的", example: "Change is an inevitable part of life.", exampleTranslation: "变化是生活中不可避免的一部分。", collocations: ["inevitable consequence 不可避免的后果"] }] },
  innocent: { phonetic: "/ˈɪnəsənt/", phoneticUs: "/ˈɪnəsənt/", syllables: "in·no·cent", meanings: [{ partOfSpeech: "adj.", definition: "无辜的；天真的；清白的", example: "The evidence proved that he was innocent.", exampleTranslation: "证据证明他是无辜的。", collocations: ["innocent people 无辜的人们", "innocent until proven guilty 无罪推定"] }] },
  install: { phonetic: "/ɪnˈstɔːl/", phoneticUs: "/ɪnˈstɔːl/", syllables: "in·stall", meanings: [{ partOfSpeech: "v.", definition: "安装；设置；使就职", example: "You need to install the latest software update.", exampleTranslation: "你需要安装最新的软件更新。", collocations: ["install equipment 安装设备", "install an app 安装应用"] }] },
  institution: { phonetic: "/ˌɪnstɪˈtuːʃən/", phoneticUs: "/ˌɪnstɪˈtuːʃən/", syllables: "in·sti·tu·tion", meanings: [{ partOfSpeech: "n.", definition: "机构；制度；协会", example: "Harvard is one of the most prestigious educational institutions in the world.", exampleTranslation: "哈佛是世界上最负盛名的教育机构之一。", collocations: ["financial institution 金融机构", "educational institution 教育机构"] }] },
  insurance: { phonetic: "/ɪnˈʃʊrəns/", phoneticUs: "/ɪnˈʃʊrəns/", syllables: "in·sur·ance", meanings: [{ partOfSpeech: "n.", definition: "保险；保险费；保障", example: "You should have health insurance before traveling abroad.", exampleTranslation: "出国旅行前你应该购买健康保险。", collocations: ["insurance company 保险公司", "car insurance 汽车保险"] }] },
  intense: { phonetic: "/ɪnˈtens/", phoneticUs: "/ɪnˈtens/", syllables: "in·tense", meanings: [{ partOfSpeech: "adj.", definition: "强烈的；激烈的；紧张的", example: "The competition for the scholarship is very intense.", exampleTranslation: "奖学金的竞争非常激烈。", collocations: ["intense pressure 巨大压力", "intense competition 激烈竞争"] }] },
  interact: { phonetic: "/ˌɪntərˈækt/", phoneticUs: "/ˌɪntərˈækt/", syllables: "in·ter·act", meanings: [{ partOfSpeech: "v.", definition: "互动；相互作用；交流", example: "Children learn language by interacting with others.", exampleTranslation: "儿童通过与他人互动来学习语言。", collocations: ["interact with 与…互动", "interact directly 直接互动"] }] },
  interpret: { phonetic: "/ɪnˈtɜːrprɪt/", phoneticUs: "/ɪnˈtɜːrprɪt/", syllables: "in·ter·pret", meanings: [{ partOfSpeech: "v.", definition: "解释；口译；理解", example: "How do you interpret the results of this experiment?", exampleTranslation: "你如何解释这个实验的结果？", collocations: ["interpret data 解读数据", "interpret the law 解释法律"] }] },
  invest: { phonetic: "/ɪnˈvest/", phoneticUs: "/ɪnˈvest/", syllables: "in·vest", meanings: [{ partOfSpeech: "v.", definition: "投资；投入（时间/精力）", example: "The company plans to invest heavily in research and development.", exampleTranslation: "公司计划大力投资研发。", collocations: ["invest in 投资于", "invest time 投入时间"] }] },
  involve: { phonetic: "/ɪnˈvɑːlv/", phoneticUs: "/ɪnˈvɑːlv/", syllables: "in·volve", meanings: [{ partOfSpeech: "v.", definition: "涉及；包含；使参与", example: "The project involves a lot of detailed work.", exampleTranslation: "这个项目涉及很多细致的工作。", collocations: ["involve in 参与", "get involved 参与进来"] }] },
  isolate: { phonetic: "/ˈaɪsəleɪt/", phoneticUs: "/ˈaɪsəleɪt/", syllables: "i·so·late", meanings: [{ partOfSpeech: "v.", definition: "隔离；孤立；分离", example: "They isolated the virus for further study.", exampleTranslation: "他们分离出病毒以便进一步研究。", collocations: ["isolate from 与…隔离", "feel isolated 感到孤立"] }] },
  issue: { phonetic: "/ˈɪʃuː/", phoneticUs: "/ˈɪʃuː/", syllables: "is·sue", meanings: [{ partOfSpeech: "n.", definition: "问题；议题；发行", example: "Climate change is a pressing global issue.", exampleTranslation: "气候变化是一个紧迫的全球问题。", collocations: ["key issue 关键问题", "issue a statement 发表声明"] }, { partOfSpeech: "v.", definition: "发布；发行", example: "The company will issue a formal apology tomorrow.", exampleTranslation: "公司明天将发布正式道歉。", collocations: [] }] },
  justify: { phonetic: "/ˈdʒʌstɪfaɪ/", phoneticUs: "/ˈdʒʌstɪfaɪ/", syllables: "jus·ti·fy", meanings: [{ partOfSpeech: "v.", definition: "证明…正当；为…辩护", example: "How do you justify spending so much money on this?", exampleTranslation: "你如何证明花这么多钱在这上面是合理的？", collocations: ["justify the cost 证明成本合理", "justify one's actions 为自己行为辩护"] }] },
  launch: { phonetic: "/lɔːntʃ/", phoneticUs: "/lɔːntʃ/", syllables: "launch", meanings: [{ partOfSpeech: "v.", definition: "发射；发起；推出", example: "The company will launch its new product line next month.", exampleTranslation: "公司下个月将推出新的产品线。", collocations: ["launch a campaign 发起活动", "launch a rocket 发射火箭"] }, { partOfSpeech: "n.", definition: "发射；发布；启动", example: "The product launch was a huge success.", exampleTranslation: "产品发布取得了巨大成功。", collocations: [] }] },
  liberal: { phonetic: "/ˈlɪbərəl/", phoneticUs: "/ˈlɪbərəl/", syllables: "lib·er·al", meanings: [{ partOfSpeech: "adj.", definition: "自由的；开明的；慷慨的", example: "He has very liberal views on education.", exampleTranslation: "他对教育有非常开明的看法。", collocations: ["liberal arts 文科", "liberal democracy 自由民主"] }] },
  maintain: { phonetic: "/meɪnˈteɪn/", phoneticUs: "/meɪnˈteɪn/", syllables: "main·tain", meanings: [{ partOfSpeech: "v.", definition: "保持；维护；坚持；抚养", example: "It's important to maintain a healthy lifestyle.", exampleTranslation: "保持健康的生活方式很重要。", collocations: ["maintain contact 保持联系", "maintain order 维持秩序"] }] },
  manufacture: { phonetic: "/ˌmænjuˈfæktʃər/", phoneticUs: "/ˌmænjuˈfæktʃər/", syllables: "man·u·fac·ture", meanings: [{ partOfSpeech: "v.", definition: "制造；生产；捏造", example: "The company manufactures electronic components for smartphones.", exampleTranslation: "该公司生产智能手机的电子元件。", collocations: ["manufactured goods 制成品", "manufacturing industry 制造业"] }] },
  massive: { phonetic: "/ˈmæsɪv/", phoneticUs: "/ˈmæsɪv/", syllables: "mas·sive", meanings: [{ partOfSpeech: "adj.", definition: "大量的；巨大的；大规模的", example: "There has been a massive increase in demand.", exampleTranslation: "需求出现了大幅增长。", collocations: ["massive scale 大规模", "on a massive scale 大规模地"] }] },
  mental: { phonetic: "/ˈmentəl/", phoneticUs: "/ˈmentəl/", syllables: "men·tal", meanings: [{ partOfSpeech: "adj.", definition: "心理的；精神的；智力的", example: "Mental health is just as important as physical health.", exampleTranslation: "心理健康和身体健康同样重要。", collocations: ["mental health 心理健康", "mental illness 精神疾病"] }] },
  mild: { phonetic: "/maɪld/", phoneticUs: "/maɪld/", syllables: "mild", meanings: [{ partOfSpeech: "adj.", definition: "温和的；轻微的；不严重的", example: "We had a mild winter this year with very little snow.", exampleTranslation: "今年冬天很温和，雪很少。", collocations: ["mild climate 温和的气候", "mild symptoms 轻微症状"] }] },
  minimum: { phonetic: "/ˈmɪnɪməm/", phoneticUs: "/ˈmɪnɪməm/", syllables: "min·i·mum", meanings: [{ partOfSpeech: "adj.", definition: "最小的；最低的；最低限度的", example: "The minimum wage will increase next year.", exampleTranslation: "明年最低工资将提高。", collocations: ["minimum requirement 最低要求", "minimum standard 最低标准"] }, { partOfSpeech: "n.", definition: "最小值；最低限度", example: "We need a minimum of ten people to start the project.", exampleTranslation: "我们需要至少十个人才能启动这个项目。", collocations: [] }] },
  mission: { phonetic: "/ˈmɪʃən/", phoneticUs: "/ˈmɪʃən/", syllables: "mis·sion", meanings: [{ partOfSpeech: "n.", definition: "使命；任务；代表团", example: "Our mission is to provide quality education for all.", exampleTranslation: "我们的使命是为所有人提供优质教育。", collocations: ["mission statement 使命宣言", "accomplish a mission 完成任务"] }] },
  monitor: { phonetic: "/ˈmɑːnɪtər/", phoneticUs: "/ˈmɑːnɪtər/", syllables: "mon·i·tor", meanings: [{ partOfSpeech: "v.", definition: "监控；监视；监测", example: "We need to monitor the progress of the project closely.", exampleTranslation: "我们需要密切监控项目进展。", collocations: ["monitor performance 监控表现", "monitor closely 密切监控"] }, { partOfSpeech: "n.", definition: "显示器；监视器；班长", example: "The patient is connected to a heart monitor.", exampleTranslation: "病人连接着心脏监测器。", collocations: [] }] },
  mutual: { phonetic: "/ˈmjuːtʃuəl/", phoneticUs: "/ˈmjuːtʃuəl/", syllables: "mu·tu·al", meanings: [{ partOfSpeech: "adj.", definition: "相互的；共同的；彼此的", example: "The partnership is based on mutual trust and respect.", exampleTranslation: "这种伙伴关系建立在相互信任和尊重的基础上。", collocations: ["mutual understanding 相互理解", "mutual benefit 互利"] }] },
  negotiate: { phonetic: "/nɪˈɡoʊʃieɪt/", phoneticUs: "/nɪˈɡoʊʃieɪt/", syllables: "ne·go·ti·ate", meanings: [{ partOfSpeech: "v.", definition: "谈判；协商；商议", example: "The union is negotiating a new contract with the company.", exampleTranslation: "工会正在与公司谈判新合同。", collocations: ["negotiate a deal 商谈交易", "negotiate with 与…谈判"] }] },
  numerous: { phonetic: "/ˈnuːmərəs/", phoneticUs: "/ˈnuːmərəs/", syllables: "nu·mer·ous", meanings: [{ partOfSpeech: "adj.", definition: "许多的；大量的；为数众多的", example: "Numerous studies have confirmed the benefits of meditation.", exampleTranslation: "许多研究已经证实了冥想的好处。", collocations: ["numerous occasions 多次", "numerous problems 很多问题"] }] },
  obtain: { phonetic: "/əbˈteɪn/", phoneticUs: "/əbˈteɪn/", syllables: "ob·tain", meanings: [{ partOfSpeech: "v.", definition: "获得；得到；存在", example: "You need to obtain permission before using the data.", exampleTranslation: "使用这些数据前你需要获得许可。", collocations: ["obtain information 获取信息", "obtain approval 获得批准"] }] },
  obvious: { phonetic: "/ˈɑːbviəs/", phoneticUs: "/ˈɑːbviəs/", syllables: "ob·vi·ous", meanings: [{ partOfSpeech: "adj.", definition: "明显的；显然的；易理解的", example: "It was obvious that she was upset about something.", exampleTranslation: "很明显她因为什么事不开心。", collocations: ["obvious reason 明显的原因", "obvious choice 显而易见的选择"] }] },
  occasion: { phonetic: "/əˈkeɪʒən/", phoneticUs: "/əˈkeɪʒən/", syllables: "oc·ca·sion", meanings: [{ partOfSpeech: "n.", definition: "场合；时机；机会", example: "This is a special occasion that deserves celebration.", exampleTranslation: "这是一个值得庆祝的特殊场合。", collocations: ["on occasion 偶尔", "special occasion 特殊场合"] }] },
  opponent: { phonetic: "/əˈpoʊnənt/", phoneticUs: "/əˈpoʊnənt/", syllables: "op·po·nent", meanings: [{ partOfSpeech: "n.", definition: "对手；反对者；敌手", example: "He defeated his opponent in the final round.", exampleTranslation: "他在最后一轮击败了对手。", collocations: ["political opponent 政治对手", "worthy opponent 值得尊敬的对手"] }] },
  opportunity: { phonetic: "/ˌɑːpərˈtuːnəti/", phoneticUs: "/ˌɑːpərˈtuːnəti/", syllables: "op·por·tu·ni·ty", meanings: [{ partOfSpeech: "n.", definition: "机会；时机；机遇", example: "This internship is a great opportunity to gain experience.", exampleTranslation: "这次实习是获得经验的绝佳机会。", collocations: ["seize the opportunity 抓住机会", "job opportunity 工作机会", "equal opportunity 平等机会"] }] },
  oppose: { phonetic: "/əˈpoʊz/", phoneticUs: "/əˈpoʊz/", syllables: "op·pose", meanings: [{ partOfSpeech: "v.", definition: "反对；对抗；抵制", example: "Many local residents oppose the construction plan.", exampleTranslation: "许多当地居民反对这个建设计划。", collocations: ["oppose strongly 强烈反对", "oppose the idea 反对这个想法"] }] },
  option: { phonetic: "/ˈɑːpʃən/", phoneticUs: "/ˈɑːpʃən/", syllables: "op·tion", meanings: [{ partOfSpeech: "n.", definition: "选择；选项；选择权", example: "We have several options to consider for the venue.", exampleTranslation: "关于场地我们有多个选项需要考虑。", collocations: ["have no option 别无选择", "available options 可用选项"] }] },
  ordinary: { phonetic: "/ˈɔːrdəneri/", phoneticUs: "/ˈɔːrdəneri/", syllables: "or·di·nar·y", meanings: [{ partOfSpeech: "adj.", definition: "普通的；平常的；平凡的", example: "She lives an ordinary life in a small town.", exampleTranslation: "她在一个小镇过着平凡的生活。", collocations: ["ordinary people 普通人", "out of the ordinary 不寻常"] }] },
  organization: { phonetic: "/ˌɔːrɡənɪˈzeɪʃən/", phoneticUs: "/ˌɔːrɡənɪˈzeɪʃən/", syllables: "or·gan·i·za·tion", meanings: [{ partOfSpeech: "n.", definition: "组织；机构；团体", example: "She works for a non-profit organization.", exampleTranslation: "她在一家非营利组织工作。", collocations: ["international organization 国际组织", "non-governmental organization 非政府组织"] }] },
  original: { phonetic: "/əˈrɪdʒɪnəl/", phoneticUs: "/əˈrɪdʒɪnəl/", syllables: "o·rig·i·nal", meanings: [{ partOfSpeech: "adj.", definition: "原始的；独创的；最初的", example: "This is the original manuscript of the novel.", exampleTranslation: "这是这部小说的原始手稿。", collocations: ["original idea 原创想法", "original version 原始版本"] }, { partOfSpeech: "n.", definition: "原版；原作", example: "The copy is good but the original is better.", exampleTranslation: "复制品不错，但原作更好。", collocations: [] }] },
  overcome: { phonetic: "/ˌoʊvərˈkʌm/", phoneticUs: "/ˌoʊvərˈkʌm/", syllables: "o·ver·come", meanings: [{ partOfSpeech: "v.", definition: "克服；战胜；解决", example: "She had to overcome many obstacles to achieve her goals.", exampleTranslation: "她不得不克服许多障碍来实现她的目标。", collocations: ["overcome difficulties 克服困难", "overcome fear 克服恐惧"] }] },
  participate: { phonetic: "/pɑːrˈtɪsɪpeɪt/", phoneticUs: "/pɑːrˈtɪsɪpeɪt/", syllables: "par·tic·i·pate", meanings: [{ partOfSpeech: "v.", definition: "参与；参加；分享", example: "Everyone is encouraged to participate in the discussion.", exampleTranslation: "鼓励每个人参与讨论。", collocations: ["participate in 参加", "actively participate 积极参与"] }] },
  passion: { phonetic: "/ˈpæʃən/", phoneticUs: "/ˈpæʃən/", syllables: "pas·sion", meanings: [{ partOfSpeech: "n.", definition: "热情；激情；热爱", example: "She has a real passion for teaching young children.", exampleTranslation: "她对教育幼儿有真正的热情。", collocations: ["passion for 对…的热情", "with passion 充满激情地"] }] },
  perceive: { phonetic: "/pərˈsiːv/", phoneticUs: "/pərˈsiːv/", syllables: "per·ceive", meanings: [{ partOfSpeech: "v.", definition: "感知；察觉；理解", example: "People perceive risk in different ways.", exampleTranslation: "人们以不同的方式感知风险。", collocations: ["perceive as 视为", "widely perceived 普遍认为"] }] },
  perform: { phonetic: "/pərˈfɔːrm/", phoneticUs: "/pərˈfɔːrm/", syllables: "per·form", meanings: [{ partOfSpeech: "v.", definition: "执行；表演；表现", example: "The team performed well under pressure.", exampleTranslation: "团队在压力下表现出色。", collocations: ["perform a task 执行任务", "perform well 表现良好"] }] },
  permanent: { phonetic: "/ˈpɜːrmənənt/", phoneticUs: "/ˈpɜːrmənənt/", syllables: "per·ma·nent", meanings: [{ partOfSpeech: "adj.", definition: "永久的；永恒的；长期的", example: "Are you looking for a permanent position or a temporary one?", exampleTranslation: "你在找长期职位还是临时职位？", collocations: ["permanent resident 永久居民", "permanent damage 永久性损害"] }] },
  perspective: { phonetic: "/pərˈspektɪv/", phoneticUs: "/pərˈspektɪv/", syllables: "per·spec·tive", meanings: [{ partOfSpeech: "n.", definition: "观点；视角；透视法", example: "Try to see the problem from a different perspective.", exampleTranslation: "试着从不同的角度看待这个问题。", collocations: ["different perspective 不同视角", "historical perspective 历史视角"] }] },
  policy: { phonetic: "/ˈpɑːləsi/", phoneticUs: "/ˈpɑːləsi/", syllables: "pol·i·cy", meanings: [{ partOfSpeech: "n.", definition: "政策；方针；保险单", example: "The government introduced a new education policy.", exampleTranslation: "政府出台了新的教育政策。", collocations: ["foreign policy 外交政策", "public policy 公共政策"] }] },
  portion: { phonetic: "/ˈpɔːrʃən/", phoneticUs: "/ˈpɔːrʃən/", syllables: "por·tion", meanings: [{ partOfSpeech: "n.", definition: "部分；一份；份额", example: "A large portion of the budget is spent on healthcare.", exampleTranslation: "预算的很大一部分花在了医疗保健上。", collocations: ["a portion of 一部分", "large portion 大部分"] }] },
  precious: { phonetic: "/ˈpreʃəs/", phoneticUs: "/ˈpreʃəs/", syllables: "pre·cious", meanings: [{ partOfSpeech: "adj.", definition: "珍贵的；宝贵的；珍爱的", example: "Time is the most precious resource we have.", exampleTranslation: "时间是我们拥有的最宝贵的资源。", collocations: ["precious metal 贵金属", "precious moment 珍贵时刻"] }] },
  predict: { phonetic: "/prɪˈdɪkt/", phoneticUs: "/prɪˈdɪkt/", syllables: "pre·dict", meanings: [{ partOfSpeech: "v.", definition: "预测；预言；预报", example: "It's difficult to predict what will happen next.", exampleTranslation: "很难预测接下来会发生什么。", collocations: ["predict the future 预测未来", "accurately predict 准确预测"] }] },
  preserve: { phonetic: "/prɪˈzɜːrv/", phoneticUs: "/prɪˈzɜːrv/", syllables: "pre·serve", meanings: [{ partOfSpeech: "v.", definition: "保存；保护；维护", example: "We need to preserve these historic buildings for future generations.", exampleTranslation: "我们需要为子孙后代保护这些历史建筑。", collocations: ["preserve the environment 保护环境", "preserve tradition 维护传统"] }] },
  previous: { phonetic: "/ˈpriːviəs/", phoneticUs: "/ˈpriːviəs/", syllables: "pre·vi·ous", meanings: [{ partOfSpeech: "adj.", definition: "之前的；以前的；先前的", example: "In my previous job, I worked as a marketing manager.", exampleTranslation: "在我之前的工作中，我担任市场经理。", collocations: ["previous experience 以前的经验", "previous year 前一年"] }] },
  primary: { phonetic: "/ˈpraɪmeri/", phoneticUs: "/ˈpraɪmeri/", syllables: "pri·mar·y", meanings: [{ partOfSpeech: "adj.", definition: "主要的；初级的；基本的", example: "The primary goal of education is to develop critical thinking.", exampleTranslation: "教育的主要目标是培养批判性思维。", collocations: ["primary school 小学", "primary concern 首要关切"] }] },
  principle: { phonetic: "/ˈprɪnsɪpəl/", phoneticUs: "/ˈprɪnsɪpəl/", syllables: "prin·ci·ple", meanings: [{ partOfSpeech: "n.", definition: "原则；原理；准则", example: "Honesty is one of the fundamental principles of journalism.", exampleTranslation: "诚实是新闻工作的基本原则之一。", collocations: ["in principle 原则上", "basic principle 基本原则"] }] },
  priority: { phonetic: "/praɪˈɔːrəti/", phoneticUs: "/praɪˈɔːrəti/", syllables: "pri·or·i·ty", meanings: [{ partOfSpeech: "n.", definition: "优先权；重点；优先事项", example: "Education should be a top priority for the government.", exampleTranslation: "教育应该是政府的头等优先事项。", collocations: ["top priority 首要任务", "give priority to 优先考虑"] }] },
  procedure: { phonetic: "/prəˈsiːdʒər/", phoneticUs: "/prəˈsiːdʒər/", syllables: "pro·ce·dure", meanings: [{ partOfSpeech: "n.", definition: "程序；步骤；手续", example: "Please follow the correct procedure for filing a complaint.", exampleTranslation: "请按照正确程序提交投诉。", collocations: ["standard procedure 标准程序", "emergency procedure 紧急程序"] }] },
  professional: { phonetic: "/prəˈfeʃənəl/", phoneticUs: "/prəˈfeʃənəl/", syllables: "pro·fes·sion·al", meanings: [{ partOfSpeech: "adj.", definition: "专业的；职业的；娴熟的", example: "We expect professional behavior from all employees.", exampleTranslation: "我们期望所有员工表现出专业行为。", collocations: ["professional development 职业发展", "professional advice 专业建议"] }, { partOfSpeech: "n.", definition: "专业人士；专家", example: "You should consult a legal professional about this.", exampleTranslation: "关于这件事你应该咨询法律专业人士。", collocations: [] }] },
  profit: { phonetic: "/ˈprɑːfɪt/", phoneticUs: "/ˈprɑːfɪt/", syllables: "prof·it", meanings: [{ partOfSpeech: "n.", definition: "利润；收益；好处", example: "The company's profits increased by 25% this year.", exampleTranslation: "公司今年的利润增长了25%。", collocations: ["net profit 净利润", "make a profit 盈利"] }, { partOfSpeech: "v.", definition: "获益；受益", example: "We can profit from our experience in this area.", exampleTranslation: "我们可以从这个领域的经验中获益。", collocations: [] }] },
  promote: { phonetic: "/prəˈmoʊt/", phoneticUs: "/prəˈmoʊt/", syllables: "pro·mote", meanings: [{ partOfSpeech: "v.", definition: "促进；推广；晋升", example: "The government is taking steps to promote renewable energy.", exampleTranslation: "政府正在采取措施推广可再生能源。", collocations: ["promote growth 促进增长", "get promoted 晋升"] }] },
  propose: { phonetic: "/prəˈpoʊz/", phoneticUs: "/prəˈpoʊz/", syllables: "pro·pose", meanings: [{ partOfSpeech: "v.", definition: "提议；建议；求婚", example: "I propose we meet again next week to discuss further.", exampleTranslation: "我建议我们下周再见面进一步讨论。", collocations: ["propose a plan 提出计划", "propose a solution 提出解决方案"] }] },
  prospect: { phonetic: "/ˈprɑːspekt/", phoneticUs: "/ˈprɑːspekt/", syllables: "pros·pect", meanings: [{ partOfSpeech: "n.", definition: "前景；展望；可能性", example: "The job offers good prospects for career advancement.", exampleTranslation: "这份工作有良好的职业发展前景。", collocations: ["future prospects 未来前景", "in prospect 有望"] }] },
  purchase: { phonetic: "/ˈpɜːrtʃəs/", phoneticUs: "/ˈpɜːrtʃəs/", syllables: "pur·chase", meanings: [{ partOfSpeech: "v.", definition: "购买；采购；获得", example: "You can purchase tickets online or at the door.", exampleTranslation: "你可以在线或在门口购买门票。", collocations: ["purchase online 在线购买", "purchase price 购买价"] }, { partOfSpeech: "n.", definition: "购买；购买的物品", example: "She made several purchases at the store.", exampleTranslation: "她在商店买了几样东西。", collocations: [] }] },
  pursue: { phonetic: "/pərˈsuː/", phoneticUs: "/pərˈsuː/", syllables: "pur·sue", meanings: [{ partOfSpeech: "v.", definition: "追求；追赶；从事", example: "He decided to pursue a career in medicine.", exampleTranslation: "他决定从事医学事业。", collocations: ["pursue one's dream 追求梦想", "pursue a goal 追求目标"] }] },
  range: { phonetic: "/reɪndʒ/", phoneticUs: "/reɪndʒ/", syllables: "range", meanings: [{ partOfSpeech: "n.", definition: "范围；幅度；山脉", example: "The store offers a wide range of products.", exampleTranslation: "这家商店提供各种各样的产品。", collocations: ["wide range 广泛的范围", "price range 价格范围"] }, { partOfSpeech: "v.", definition: "范围从…到…；排列", example: "Prices range from $10 to $100.", exampleTranslation: "价格从10美元到100美元不等。", collocations: [] }] },
  rapid: { phonetic: "/ˈræpɪd/", phoneticUs: "/ˈræpɪd/", syllables: "rap·id", meanings: [{ partOfSpeech: "adj.", definition: "迅速的；快速的；急促的", example: "The company has experienced rapid growth in the past year.", exampleTranslation: "该公司在过去一年经历了快速增长。", collocations: ["rapid change 快速变化", "rapid development 快速发展"] }] },
  recall: { phonetic: "/rɪˈkɔːl/", phoneticUs: "/rɪˈkɔːl/", syllables: "re·call", meanings: [{ partOfSpeech: "v.", definition: "回忆；召回；收回", example: "I can't recall where I put my keys.", exampleTranslation: "我回忆不起来把钥匙放在哪里了。", collocations: ["recall vividly 清晰地回忆", "product recall 产品召回"] }] },
  recognize: { phonetic: "/ˈrekəɡnaɪz/", phoneticUs: "/ˈrekəɡnaɪz/", syllables: "rec·og·nize", meanings: [{ partOfSpeech: "v.", definition: "认出；承认；认可", example: "I didn't recognize you with your new hairstyle!", exampleTranslation: "你换了新发型我都没认出你！", collocations: ["recognize the importance 认识到重要性", "widely recognized 广泛认可"] }] },
  recommend: { phonetic: "/ˌrekəˈmend/", phoneticUs: "/ˌrekəˈmend/", syllables: "rec·om·mend", meanings: [{ partOfSpeech: "v.", definition: "推荐；建议；劝告", example: "I would recommend this book to anyone interested in history.", exampleTranslation: "我会推荐这本书给任何对历史感兴趣的人。", collocations: ["highly recommend 强烈推荐", "recommend against 建议不要"] }] },
  recover: { phonetic: "/rɪˈkʌvər/", phoneticUs: "/rɪˈkʌvər/", syllables: "re·cov·er", meanings: [{ partOfSpeech: "v.", definition: "恢复；康复；找回", example: "It took her several months to recover from the surgery.", exampleTranslation: "她花了几个月才从手术中恢复过来。", collocations: ["recover from 从…中恢复", "fully recover 完全康复"] }] },
  reflect: { phonetic: "/rɪˈflekt/", phoneticUs: "/rɪˈflekt/", syllables: "re·flect", meanings: [{ partOfSpeech: "v.", definition: "反映；反射；思考", example: "The report reflects the current situation of the industry.", exampleTranslation: "这份报告反映了行业的现状。", collocations: ["reflect on 反思", "reflect reality 反映现实"] }] },
  regulate: { phonetic: "/ˈreɡjuleɪt/", phoneticUs: "/ˈreɡjuleɪt/", syllables: "reg·u·late", meanings: [{ partOfSpeech: "v.", definition: "调节；管理；控制", example: "The government needs to regulate the use of artificial intelligence.", exampleTranslation: "政府需要规范人工智能的使用。", collocations: ["regulate the market 监管市场", "regulate temperature 调节温度"] }] },
  reject: { phonetic: "/rɪˈdʒekt/", phoneticUs: "/rɪˈdʒekt/", syllables: "re·ject", meanings: [{ partOfSpeech: "v.", definition: "拒绝；排斥；驳回", example: "The committee rejected the proposal due to budget concerns.", exampleTranslation: "由于预算问题，委员会拒绝了该提案。", collocations: ["reject an offer 拒绝提议", "reject outright 断然拒绝"] }] },
  relate: { phonetic: "/rɪˈleɪt/", phoneticUs: "/rɪˈleɪt/", syllables: "re·late", meanings: [{ partOfSpeech: "v.", definition: "联系；叙述；相关", example: "This theory relates to what we discussed last week.", exampleTranslation: "这个理论与我们上周讨论的内容有关。", collocations: ["relate to 与…有关", "relate closely 密切相关"] }] },
  relax: { phonetic: "/rɪˈlæks/", phoneticUs: "/rɪˈlæks/", syllables: "re·lax", meanings: [{ partOfSpeech: "v.", definition: "放松；休息；放宽", example: "Listening to music helps me relax after work.", exampleTranslation: "下班后听音乐帮助我放松。", collocations: ["relax rules 放宽规定", "relax and enjoy 放松享受"] }] },
  release: { phonetic: "/rɪˈliːs/", phoneticUs: "/rɪˈliːs/", syllables: "re·lease", meanings: [{ partOfSpeech: "v.", definition: "释放；发布；解除", example: "The company plans to release a new version of the app.", exampleTranslation: "公司计划发布新版本的应用程序。", collocations: ["release a statement 发布声明", "release pressure 释放压力"] }, { partOfSpeech: "n.", definition: "释放；发布；发行的作品", example: "The film's release date has been postponed.", exampleTranslation: "电影的上映日期被推迟了。", collocations: [] }] },
  rely: { phonetic: "/rɪˈlaɪ/", phoneticUs: "/rɪˈlaɪ/", syllables: "re·ly", meanings: [{ partOfSpeech: "v.", definition: "依赖；依靠；信赖", example: "Many people rely on public transportation every day.", exampleTranslation: "许多人每天都依赖公共交通。", collocations: ["rely on 依赖", "rely heavily 严重依赖"] }] },
  remarkable: { phonetic: "/rɪˈmɑːrkəbəl/", phoneticUs: "/rɪˈmɑːrkəbəl/", syllables: "re·mark·a·ble", meanings: [{ partOfSpeech: "adj.", definition: "显著的；非凡的；引人注目的", example: "She has made remarkable progress in her English studies.", exampleTranslation: "她的英语学习取得了显著的进步。", collocations: ["remarkable achievement 非凡成就", "remarkable similarity 惊人相似"] }] },
  represent: { phonetic: "/ˌreprɪˈzent/", phoneticUs: "/ˌreprɪˈzent/", syllables: "rep·re·sent", meanings: [{ partOfSpeech: "v.", definition: "代表；表示；象征", example: "This painting represents the artist's view of modern society.", exampleTranslation: "这幅画代表了艺术家对现代社会的看法。", collocations: ["represent interests 代表利益", "well represented 充分代表"] }] },
  reputation: { phonetic: "/ˌrepjuˈteɪʃən/", phoneticUs: "/ˌrepjuˈteɪʃən/", syllables: "rep·u·ta·tion", meanings: [{ partOfSpeech: "n.", definition: "名声；声誉；名誉", example: "The company has built a strong reputation for quality service.", exampleTranslation: "该公司因优质服务建立了良好的声誉。", collocations: ["damage one's reputation 损害名誉", "good reputation 良好声誉"] }] },
  request: { phonetic: "/rɪˈkwest/", phoneticUs: "/rɪˈkwest/", syllables: "re·quest", meanings: [{ partOfSpeech: "n.", definition: "请求；要求；申请", example: "Your request for additional funding has been approved.", exampleTranslation: "你申请额外资金的请求已获批准。", collocations: ["make a request 提出请求", "upon request 根据要求"] }, { partOfSpeech: "v.", definition: "请求；要求", example: "We requested more information from the supplier.", exampleTranslation: "我们向供应商请求更多信息。", collocations: [] }] },
  require: { phonetic: "/rɪˈkwaɪər/", phoneticUs: "/rɪˈkwaɪər/", syllables: "re·quire", meanings: [{ partOfSpeech: "v.", definition: "需要；要求；命令", example: "This job requires a lot of patience and attention to detail.", exampleTranslation: "这份工作需要极大的耐心和对细节的关注。", collocations: ["require assistance 需要帮助", "as required 按要求"] }] },
  reserve: { phonetic: "/rɪˈzɜːrv/", phoneticUs: "/rɪˈzɜːrv/", syllables: "re·serve", meanings: [{ partOfSpeech: "v.", definition: "保留；预订；储备", example: "I'd like to reserve a table for two tonight.", exampleTranslation: "我想预订今晚两人桌。", collocations: ["reserve the right 保留权利", "reserve a seat 预订座位"] }, { partOfSpeech: "n.", definition: "储备；保护区；保留", example: "The country has large reserves of oil and gas.", exampleTranslation: "这个国家拥有大量的石油和天然气储备。", collocations: [] }] },
  resist: { phonetic: "/rɪˈzɪst/", phoneticUs: "/rɪˈzɪst/", syllables: "re·sist", meanings: [{ partOfSpeech: "v.", definition: "抵抗；抵制；抗拒", example: "It's hard to resist the temptation of chocolate.", exampleTranslation: "很难抗拒巧克力的诱惑。", collocations: ["resist temptation 抵制诱惑", "cannot resist 无法抗拒"] }] },
  resolve: { phonetic: "/rɪˈzɑːlv/", phoneticUs: "/rɪˈzɑːlv/", syllables: "re·solve", meanings: [{ partOfSpeech: "v.", definition: "解决；决心；解析", example: "We need to resolve this issue as soon as possible.", exampleTranslation: "我们需要尽快解决这个问题。", collocations: ["resolve a conflict 解决冲突", "resolve differences 解决分歧"] }, { partOfSpeech: "n.", definition: "决心；坚决", example: "She showed great resolve in overcoming her difficulties.", exampleTranslation: "她在克服困难时表现出巨大的决心。", collocations: [] }] },
  responsible: { phonetic: "/rɪˈspɑːnsɪbəl/", phoneticUs: "/rɪˈspɑːnsɪbəl/", syllables: "re·spon·si·ble", meanings: [{ partOfSpeech: "adj.", definition: "负责的；有责任的；可靠的", example: "Who is responsible for this mess?", exampleTranslation: "谁对这个烂摊子负责？", collocations: ["responsible for 对…负责", "socially responsible 有社会责任的"] }] },
  reveal: { phonetic: "/rɪˈviːl/", phoneticUs: "/rɪˈviːl/", syllables: "re·veal", meanings: [{ partOfSpeech: "v.", definition: "揭示；展现；揭露", example: "The investigation revealed several serious problems.", exampleTranslation: "调查揭示了几个严重问题。", collocations: ["reveal details 披露细节", "reveal the truth 揭示真相"] }] },
  revolution: { phonetic: "/ˌrevəˈluːʃən/", phoneticUs: "/ˌrevəˈluːʃən/", syllables: "rev·o·lu·tion", meanings: [{ partOfSpeech: "n.", definition: "革命；变革；彻底改变", example: "The internet has caused a revolution in communication.", exampleTranslation: "互联网在通信领域引发了一场革命。", collocations: ["industrial revolution 工业革命", "digital revolution 数字革命"] }] },
  risk: { phonetic: "/rɪsk/", phoneticUs: "/rɪsk/", syllables: "risk", meanings: [{ partOfSpeech: "n.", definition: "风险；危险；冒险", example: "Investing in stocks always involves some risk.", exampleTranslation: "投资股票总是涉及一些风险。", collocations: ["take a risk 冒险", "at risk 处于危险中"] }, { partOfSpeech: "v.", definition: "冒…的风险", example: "He risked his life to save the drowning child.", exampleTranslation: "他冒着生命危险救出了溺水的孩子。", collocations: [] }] },
  rival: { phonetic: "/ˈraɪvəl/", phoneticUs: "/ˈraɪvəl/", syllables: "ri·val", meanings: [{ partOfSpeech: "n.", definition: "竞争对手；对手", example: "The two companies have been fierce rivals for decades.", exampleTranslation: "这两家公司几十年来一直是激烈的竞争对手。", collocations: ["rival company 竞争对手公司", "main rival 主要对手"] }] },
  routine: { phonetic: "/ruːˈtiːn/", phoneticUs: "/ruːˈtiːn/", syllables: "rou·tine", meanings: [{ partOfSpeech: "n.", definition: "常规；例行公事；日常", example: "Exercise should be part of your daily routine.", exampleTranslation: "锻炼应该成为你日常生活的一部分。", collocations: ["daily routine 日常", "break the routine 打破常规"] }] },
  sacrifice: { phonetic: "/ˈsækrɪfaɪs/", phoneticUs: "/ˈsækrɪfaɪs/", syllables: "sac·ri·fice", meanings: [{ partOfSpeech: "v.", definition: "牺牲；献祭；放弃", example: "She sacrificed her career to take care of her family.", exampleTranslation: "她为了照顾家庭牺牲了自己的事业。", collocations: ["sacrifice for 为…牺牲", "make sacrifices 做出牺牲"] }, { partOfSpeech: "n.", definition: "牺牲；祭品", example: "Success often requires personal sacrifice.", exampleTranslation: "成功往往需要个人牺牲。", collocations: [] }] },
  security: { phonetic: "/sɪˈkjʊrəti/", phoneticUs: "/sɪˈkjʊrəti/", syllables: "se·cu·ri·ty", meanings: [{ partOfSpeech: "n.", definition: "安全；保障；保安", example: "Airport security has been tightened recently.", exampleTranslation: "最近机场安保已经加强。", collocations: ["national security 国家安全", "job security 工作保障"] }] },
  sensitive: { phonetic: "/ˈsensɪtɪv/", phoneticUs: "/ˈsensɪtɪv/", syllables: "sen·si·tive", meanings: [{ partOfSpeech: "adj.", definition: "敏感的；灵敏的；体贴的", example: "Some people are very sensitive to criticism.", exampleTranslation: "有些人对批评非常敏感。", collocations: ["sensitive information 敏感信息", "sensitive to 对…敏感"] }] },
  severe: { phonetic: "/sɪˈvɪr/", phoneticUs: "/sɪˈvɪr/", syllables: "se·vere", meanings: [{ partOfSpeech: "adj.", definition: "严重的；严厉的；剧烈的", example: "The region is experiencing severe drought.", exampleTranslation: "该地区正在经历严重干旱。", collocations: ["severe weather 恶劣天气", "severe punishment 严厉惩罚"] }] },
  shelter: { phonetic: "/ˈʃeltər/", phoneticUs: "/ˈʃeltər/", syllables: "shel·ter", meanings: [{ partOfSpeech: "n.", definition: "庇护所；遮蔽处；收容所", example: "The refugees are in need of food and shelter.", exampleTranslation: "难民需要食物和住所。", collocations: ["take shelter 躲避", "homeless shelter 无家可归者收容所"] }] },
  shift: { phonetic: "/ʃɪft/", phoneticUs: "/ʃɪft/", syllables: "shift", meanings: [{ partOfSpeech: "n.", definition: "转变；轮班；移动", example: "There has been a shift in public opinion on this issue.", exampleTranslation: "公众对这个问题的看法发生了转变。", collocations: ["night shift 夜班", "paradigm shift 范式转变"] }, { partOfSpeech: "v.", definition: "转移；改变；换挡", example: "We need to shift our focus to the new project.", exampleTranslation: "我们需要把重点转移到新项目上。", collocations: [] }] },
  solve: { phonetic: "/sɑːlv/", phoneticUs: "/sɑːlv/", syllables: "solve", meanings: [{ partOfSpeech: "v.", definition: "解决；解答；破解", example: "We need to find a way to solve this problem quickly.", exampleTranslation: "我们需要找到快速解决这个问题的方法。", collocations: ["solve a problem 解决问题", "solve a mystery 解开谜团"] }] },
  source: { phonetic: "/sɔːrs/", phoneticUs: "/sɔːrs/", syllables: "source", meanings: [{ partOfSpeech: "n.", definition: "来源；源头；出处", example: "Solar energy is a clean and renewable source of power.", exampleTranslation: "太阳能是一种清洁的可再生能源。", collocations: ["reliable source 可靠来源", "source of income 收入来源"] }] },
  specific: { phonetic: "/spəˈsɪfɪk/", phoneticUs: "/spəˈsɪfɪk/", syllables: "spe·cif·ic", meanings: [{ partOfSpeech: "adj.", definition: "具体的；特定的；明确的", example: "Can you be more specific about what you need?", exampleTranslation: "你能更具体地说明你需要什么吗？", collocations: ["specific example 具体例子", "specific to 特定于"] }] },
  status: { phonetic: "/ˈsteɪtəs/", phoneticUs: "/ˈsteɪtəs/", syllables: "sta·tus", meanings: [{ partOfSpeech: "n.", definition: "地位；状态；身份", example: "What's the current status of the project?", exampleTranslation: "这个项目目前的状态是什么？", collocations: ["social status 社会地位", "marital status 婚姻状况"] }] },
  stress: { phonetic: "/stres/", phoneticUs: "/stres/", syllables: "stress", meanings: [{ partOfSpeech: "n.", definition: "压力；强调；重音", example: "Too much stress can lead to serious health problems.", exampleTranslation: "压力过大会导致严重的健康问题。", collocations: ["under stress 在压力下", "stress management 压力管理"] }, { partOfSpeech: "v.", definition: "强调；使紧张", example: "I want to stress that this is very important.", exampleTranslation: "我想强调这非常重要。", collocations: [] }] },
  structure: { phonetic: "/ˈstrʌktʃər/", phoneticUs: "/ˈstrʌktʃər/", syllables: "struc·ture", meanings: [{ partOfSpeech: "n.", definition: "结构；构造；体系", example: "The company has a very flat organizational structure.", exampleTranslation: "这家公司有非常扁平的组织结构。", collocations: ["social structure 社会结构", "organizational structure 组织结构"] }] },
  submit: { phonetic: "/səbˈmɪt/", phoneticUs: "/səbˈmɪt/", syllables: "sub·mit", meanings: [{ partOfSpeech: "v.", definition: "提交；呈递；屈服", example: "Please submit your application before the deadline.", exampleTranslation: "请在截止日期前提交申请。", collocations: ["submit a report 提交报告", "submit to 屈服于"] }] },
  sufficient: { phonetic: "/səˈfɪʃənt/", phoneticUs: "/səˈfɪʃənt/", syllables: "suf·fi·cient", meanings: [{ partOfSpeech: "adj.", definition: "足够的；充分的", example: "Do you have sufficient evidence to support your claim?", exampleTranslation: "你有足够的证据来支持你的主张吗？", collocations: ["sufficient time 足够的时间", "sufficient evidence 充分证据"] }] },
  superior: { phonetic: "/suːˈpɪriər/", phoneticUs: "/suːˈpɪriər/", syllables: "su·pe·ri·or", meanings: [{ partOfSpeech: "adj.", definition: "优越的；上级的；更好的", example: "This brand is superior to its competitors in quality.", exampleTranslation: "这个品牌在质量上优于其竞争对手。", collocations: ["superior to 优于", "superior quality 优越品质"] }] },
  supply: { phonetic: "/səˈplaɪ/", phoneticUs: "/səˈplaɪ/", syllables: "sup·ply", meanings: [{ partOfSpeech: "v.", definition: "供应；提供；补给", example: "The company supplies equipment to hospitals nationwide.", exampleTranslation: "该公司向全国医院供应设备。", collocations: ["supply chain 供应链", "supply and demand 供求"] }, { partOfSpeech: "n.", definition: "供应；供给；补给品", example: "There is a limited supply of fresh water in the area.", exampleTranslation: "该地区淡水供应有限。", collocations: [] }] },
  surround: { phonetic: "/səˈraʊnd/", phoneticUs: "/səˈraʊnd/", syllables: "sur·round", meanings: [{ partOfSpeech: "v.", definition: "围绕；包围；环绕", example: "The house is surrounded by beautiful gardens.", exampleTranslation: "这所房子被美丽的花园环绕。", collocations: ["surrounded by 被…包围", "surround oneself with 与…为伴"] }] },
  survive: { phonetic: "/sərˈvaɪv/", phoneticUs: "/sərˈvaɪv/", syllables: "sur·vive", meanings: [{ partOfSpeech: "v.", definition: "生存；幸存；活下来", example: "Only two people survived the plane crash.", exampleTranslation: "只有两人在空难中幸存。", collocations: ["survive and thrive 生存和发展", "barely survive 勉强存活"] }] },
  suspect: { phonetic: "/səˈspekt/", phoneticUs: "/səˈspekt/", syllables: "sus·pect", meanings: [{ partOfSpeech: "v.", definition: "怀疑；猜想；不信任", example: "The police suspect that the fire was started deliberately.", exampleTranslation: "警方怀疑火灾是蓄意引发的。", collocations: ["suspect sb of 怀疑某人", "strongly suspect 强烈怀疑"] }, { partOfSpeech: "n.", definition: "嫌疑犯；可疑分子", example: "The suspect was arrested early this morning.", exampleTranslation: "嫌疑犯今天清晨被逮捕。", collocations: [] }] },
  symbol: { phonetic: "/ˈsɪmbəl/", phoneticUs: "/ˈsɪmbəl/", syllables: "sym·bol", meanings: [{ partOfSpeech: "n.", definition: "符号；象征；标志", example: "The dove is a symbol of peace and hope.", exampleTranslation: "鸽子是和平与希望的象征。", collocations: ["status symbol 身份象征", "national symbol 国家象征"] }] },
  target: { phonetic: "/ˈtɑːrɡɪt/", phoneticUs: "/ˈtɑːrɡɪt/", syllables: "tar·get", meanings: [{ partOfSpeech: "n.", definition: "目标；对象；靶子", example: "Our sales target for this quarter is very ambitious.", exampleTranslation: "我们这个季度的销售目标非常宏大。", collocations: ["target audience 目标受众", "meet the target 达到目标"] }, { partOfSpeech: "v.", definition: "瞄准；针对", example: "The campaign targets young people aged 18 to 25.", exampleTranslation: "这个活动针对18至25岁的年轻人。", collocations: [] }] },
  threaten: { phonetic: "/ˈθretən/", phoneticUs: "/ˈθretən/", syllables: "threat·en", meanings: [{ partOfSpeech: "v.", definition: "威胁；恐吓；预示", example: "Pollution threatens the survival of many species.", exampleTranslation: "污染威胁着许多物种的生存。", collocations: ["threaten with 以…威胁", "threaten to do 威胁要做"] }] },
  transfer: { phonetic: "/trænsˈfɜːr/", phoneticUs: "/trænsˈfɜːr/", syllables: "trans·fer", meanings: [{ partOfSpeech: "v.", definition: "转移；转让；调动", example: "She transferred to the London office last year.", exampleTranslation: "她去年调到了伦敦办事处。", collocations: ["transfer money 转账", "transfer data 传输数据"] }, { partOfSpeech: "n.", definition: "转移；转让；换乘", example: "The transfer of ownership was completed yesterday.", exampleTranslation: "所有权转让昨天完成。", collocations: [] }] },
  tremendous: { phonetic: "/trɪˈmendəs/", phoneticUs: "/trɪˈmendəs/", syllables: "tre·men·dous", meanings: [{ partOfSpeech: "adj.", definition: "巨大的；极好的；惊人的", example: "The project was a tremendous success.", exampleTranslation: "这个项目取得了巨大的成功。", collocations: ["tremendous effort 巨大的努力", "tremendous impact 巨大的影响"] }] },
  undergo: { phonetic: "/ˌʌndərˈɡoʊ/", phoneticUs: "/ˌʌndərˈɡoʊ/", syllables: "un·der·go", meanings: [{ partOfSpeech: "v.", definition: "经历；遭受；接受", example: "The building is undergoing major renovations.", exampleTranslation: "这栋建筑正在进行大修。", collocations: ["undergo surgery 接受手术", "undergo change 经历变化"] }] },
  universal: { phonetic: "/ˌjuːnɪˈvɜːrsəl/", phoneticUs: "/ˌjuːnɪˈvɜːrsəl/", syllables: "u·ni·ver·sal", meanings: [{ partOfSpeech: "adj.", definition: "普遍的；宇宙的；通用的", example: "Access to clean water should be a universal right.", exampleTranslation: "获得清洁水应该是一项普遍权利。", collocations: ["universal truth 普遍真理", "universal healthcare 全民医保"] }] },
  version: { phonetic: "/ˈvɜːrʒən/", phoneticUs: "/ˈvɜːrʒən/", syllables: "ver·sion", meanings: [{ partOfSpeech: "n.", definition: "版本；变体；说法", example: "The latest version of the software includes many new features.", exampleTranslation: "最新版本的软件包含许多新功能。", collocations: ["final version 最终版本", "trial version 试用版"] }] },
  victim: { phonetic: "/ˈvɪktɪm/", phoneticUs: "/ˈvɪktɪm/", syllables: "vic·tim", meanings: [{ partOfSpeech: "n.", definition: "受害者；牺牲品；受灾者", example: "The charity provides support for victims of domestic violence.", exampleTranslation: "该慈善机构为家庭暴力受害者提供支持。", collocations: ["fall victim to 成为…的受害者", "innocent victim 无辜受害者"] }] },
  vital: { phonetic: "/ˈvaɪtəl/", phoneticUs: "/ˈvaɪtəl/", syllables: "vi·tal", meanings: [{ partOfSpeech: "adj.", definition: "至关重要的；生命的；必需的", example: "Communication is vital to the success of any team.", exampleTranslation: "沟通对任何团队的成功都至关重要。", collocations: ["vital role 至关重要的作用", "vital importance 至关重要"] }] },
  volume: { phonetic: "/ˈvɑːljuːm/", phoneticUs: "/ˈvɑːljuːm/", syllables: "vol·ume", meanings: [{ partOfSpeech: "n.", definition: "容量；音量；体积；卷", example: "Please turn down the volume on the TV.", exampleTranslation: "请把电视的音量调低。", collocations: ["volume control 音量控制", "sales volume 销售量"] }] },
  welfare: { phonetic: "/ˈwelfer/", phoneticUs: "/ˈwelfer/", syllables: "wel·fare", meanings: [{ partOfSpeech: "n.", definition: "福利；幸福；保障", example: "The government has increased spending on social welfare.", exampleTranslation: "政府增加了社会福利支出。", collocations: ["social welfare 社会福利", "animal welfare 动物福利"] }] },
  witness: { phonetic: "/ˈwɪtnəs/", phoneticUs: "/ˈwɪtnəs/", syllables: "wit·ness", meanings: [{ partOfSpeech: "n.", definition: "目击者；证人；见证人", example: "The police are looking for witnesses to the accident.", exampleTranslation: "警方正在寻找事故的目击者。", collocations: ["bear witness 作证", "key witness 关键证人"] }, { partOfSpeech: "v.", definition: "目击；见证；经历", example: "We are witnessing a major shift in technology.", exampleTranslation: "我们正在见证一场重大技术变革。", collocations: [] }] },
};
