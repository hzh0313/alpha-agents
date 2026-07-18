import "dotenv/config";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { phonetics } from "./phonetics";

const DATABASE_URL = process.env.DATABASE_URL || "file:./prisma/dev.db";
const adapter = new PrismaLibSql({ url: DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Fisher-Yates shuffle
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Shuffle ensuring adjacent words have different first letters
function shuffleDiverse(arr: string[]): string[] {
  const shuffled = shuffle(arr);
  // Swap adjacent same-first-letter pairs
  for (let i = 0; i < shuffled.length - 1; i++) {
    if (shuffled[i].charAt(0).toLowerCase() === shuffled[i + 1].charAt(0).toLowerCase()) {
      // Find a swap partner further down
      for (let j = i + 2; j < shuffled.length; j++) {
        const prevFirst = j > 0 ? shuffled[j - 1].charAt(0).toLowerCase() : "";
        const curFirst = shuffled[i].charAt(0).toLowerCase();
        const targetFirst = shuffled[j].charAt(0).toLowerCase();
        if (targetFirst !== curFirst && targetFirst !== prevFirst) {
          [shuffled[i + 1], shuffled[j]] = [shuffled[j], shuffled[i + 1]];
          break;
        }
      }
    }
  }
  return shuffled;
}

// ── CET-4 高频词汇 (~500, A-Z 均匀分布) ──
const cet4Raw: [string, string][] = [
  // A
  ["abandon","放弃；抛弃"],["ability","能力；才能"],["abroad","在国外；到国外"],["absence","缺席；不在"],["absolute","绝对的；完全的"],
  ["absorb","吸收；吸引"],["abstract","抽象的；摘要"],["abundant","丰富的；充足的"],["abuse","滥用；虐待"],["academic","学术的"],
  ["accelerate","加速；促进"],["access","进入；访问"],["accompany","陪伴；伴随"],["accomplish","完成；实现"],["account","账户；解释"],
  ["accurate","准确的；精确的"],["accuse","指控；指责"],["achieve","达到；取得"],["acknowledge","承认；确认"],["acquire","获得；习得"],
  ["adapt","适应；改编"],["addition","增加；加法"],["adequate","足够的"],["adjust","调整；适应"],["administration","管理；行政"],
  ["admire","钦佩；赞赏"],["admit","承认；准许进入"],["adopt","采用；收养"],["advance","前进；进步"],["advantage","优势；有利条件"],
  ["advertise","做广告"],["advice","建议；劝告"],["affair","事务；事件"],["affect","影响；感动"],["afford","负担得起"],
  ["aggressive","侵略的；好斗的"],["agreement","协议；同意"],["agriculture","农业"],["alcohol","酒精；酒"],["alternative","替代的；选择"],
  // A ends ~40
  // B
  ["balance","平衡；余额"],["ban","禁止；禁令"],["barrier","障碍；屏障"],["basis","基础；根据"],["battle","战斗；战役"],
  ["behalf","代表；利益"],["behave","行为；表现"],["belief","信念；信仰"],["belong","属于"],["beneath","在…下方"],
  ["benefit","利益；好处"],["bitter","苦的；痛苦的"],["blame","责备；归咎于"],["blank","空白的；空白"],["blend","混合"],
  ["bless","祝福；保佑"],["block","街区；阻碍"],["board","董事会；木板"],["bold","大胆的；粗体的"],["bond","纽带；债券"],
  ["border","边界；边缘"],["bore","使厌烦"],["bother","打扰；烦恼"],["boundary","边界；界限"],["brand","品牌；商标"],
  ["brief","简短的；摘要"],["brilliant","杰出的；明亮的"],["broadcast","广播"],["budget","预算"],["burden","负担；重担"],
  ["burst","爆炸；突发"],["business","商业；生意"],
  // B ~32
  // C
  ["calculate","计算"],["campaign","运动；战役"],["campus","校园"],["cancel","取消"],["candidate","候选人"],
  ["capable","有能力的"],["capacity","能力；容量"],["capture","捕获；俘获"],["career","职业；生涯"],["cargo","货物"],
  ["category","类别；种类"],["cease","停止；终止"],["celebrate","庆祝"],["challenge","挑战"],["champion","冠军"],
  ["channel","频道；渠道"],["chapter","章节"],["characteristic","特征"],["charity","慈善"],["chemical","化学的；化学品"],
  ["circumstance","环境；情况"],["citizen","公民；市民"],["civilization","文明"],["claim","声称；要求"],["classify","分类"],
  ["climate","气候"],["collapse","倒塌；崩溃"],["colleague","同事"],["collection","收集；收藏品"],["combine","结合；联合"],
  ["command","命令；指挥"],["comment","评论；意见"],["commerce","商业；贸易"],["commit","犯(罪)；承诺"],["communicate","交流；沟通"],
  ["community","社区；团体"],["companion","同伴；伙伴"],["compare","比较"],["compensate","补偿；赔偿"],["compete","竞争；比赛"],
  ["competent","有能力的；胜任的"],["complain","抱怨；投诉"],["complex","复杂的"],["component","组成部分；部件"],["compose","组成；创作"],
  ["concentrate","集中；专注"],["concept","概念；观念"],["concern","关心；涉及"],["conclude","下结论；结束"],["conduct","行为；实施"],
  ["conference","会议"],["confident","自信的"],["confirm","确认；证实"],["conflict","冲突"],["confuse","使困惑"],
  ["connect","连接；联系"],["conscious","有意识的"],["consequence","后果；结果"],["conservative","保守的"],["consider","考虑；认为"],
  ["consistent","一致的；始终如一的"],["constant","不断的；恒定的"],["construct","建造；构建"],["consult","咨询；请教"],["consume","消耗；消费"],
  ["contact","接触；联系"],["contain","包含；容纳"],["contemporary","当代的"],["content","内容；满足的"],["contest","比赛；竞赛"],
  ["context","上下文；背景"],["contract","合同；收缩"],["contribute","贡献；捐献"],["convenient","方便的"],["convention","惯例；大会"],
  ["convince","说服；使信服"],["cooperate","合作"],["coordinate","协调；坐标"],["corporate","公司的"],["correspond","对应；通信"],
  ["council","委员会；理事会"],["county","县；郡"],["crash","碰撞；崩溃"],["create","创造；创建"],["credit","信用；学分"],
  ["criminal","罪犯；刑事的"],["crisis","危机"],["critical","批评的；关键的"],["crucial","关键的；至关重要的"],["cultivate","培养；耕种"],
  ["current","当前的；水流"],["curriculum","课程"],
  // C ~92
  // D
  ["damage","损害；破坏"],["deadline","截止日期"],["debate","辩论；争论"],["decade","十年"],["decline","下降；拒绝"],
  ["decorate","装饰"],["decrease","减少；降低"],["defend","防御；辩护"],["define","定义"],["definitely","肯定地；明确地"],
  ["deliver","递送；发表"],["demand","要求；需求"],["demonstrate","证明；演示"],["depart","出发；离开"],["dependent","依赖的"],
  ["deposit","存款；押金"],["depress","使沮丧"],["derive","源自；获得"],["describe","描述"],["deserve","值得；应得"],
  ["design","设计"],["desire","渴望；欲望"],["despite","尽管"],["destination","目的地"],["destroy","破坏；毁灭"],
  ["detect","发现；探测"],["determine","决定；确定"],["develop","发展；开发"],["device","设备；装置"],["devote","致力于；奉献"],
  ["differ","不同；相异"],["digest","消化；摘要"],["digital","数字的"],["dignity","尊严"],["discipline","纪律；学科"],
  ["discount","折扣"],["display","展示；显示"],["distinct","明显的；不同的"],["distribute","分配；分布"],["diverse","多样的"],
  ["document","文件；文档"],["domestic","国内的；家庭的"],["dominate","主导；支配"],["donate","捐赠"],["draft","草稿；草案"],
  ["dramatic","戏剧性的"],["drift","漂流；趋势"],["durable","耐用的"],["dynamic","动态的；充满活力的"],
  // D ~49
  // E
  ["economy","经济"],["edition","版本"],["educate","教育"],["efficient","高效的"],["elaborate","详细的；精心制作"],
  ["elect","选举；选择"],["element","元素；要素"],["eliminate","消除；淘汰"],["embrace","拥抱；包含"],["emerge","出现；浮现"],
  ["emotion","情感；情绪"],["emphasis","强调；重点"],["employ","雇用；使用"],["enable","使能够"],["encounter","遭遇；遇到"],
  ["encourage","鼓励"],["engage","参与；吸引"],["engine","引擎；发动机"],["enormous","巨大的"],["ensure","确保"],
  ["enterprise","企业；事业"],["enthusiasm","热情；热心"],["entire","整个的；全部的"],["environment","环境"],["equal","平等的；等于"],
  ["equip","装备；配备"],["essential","必要的；本质的"],["establish","建立；设立"],["estate","房地产；财产"],["evaluate","评价；评估"],
  ["eventually","最终"],["evidence","证据"],["evolution","进化；演变"],["exaggerate","夸大"],["examine","检查；考试"],
  ["exception","例外"],["excessive","过度的"],["exchange","交换；兑换"],["execute","执行；处决"],["exhibit","展览；展示"],
  ["expand","扩展；膨胀"],["expectation","期望；预期"],["expense","花费；代价"],["exploit","开发；剥削"],["explore","探索"],
  ["export","出口；输出"],["expose","暴露；揭露"],["extend","延伸；扩展"],["external","外部的"],["extraordinary","非凡的"],
  ["extreme","极端的"],
  // E ~51
  // F
  ["facility","设施；设备"],["factor","因素；要素"],["faculty","能力；全体教员"],["fade","褪色；逐渐消失"],["failure","失败"],
  ["faith","信仰；信心"],["familiar","熟悉的"],["fascinate","使着迷"],["fashion","时尚"],["fatal","致命的"],
  ["feature","特征；特色"],["federal","联邦的"],["feedback","反馈"],["fiction","小说；虚构"],["fierce","凶猛的；激烈的"],
  ["finance","金融；财政"],["flavor","风味；味道"],["flexible","灵活的"],["flourish","繁荣；兴旺"],["focus","焦点；集中"],
  ["forbid","禁止"],["forecast","预报；预测"],["former","前者的；以前的"],["formula","公式；配方"],["fortune","财富；运气"],
  ["foundation","基础；基金会"],["fragment","碎片；片段"],["framework","框架；结构"],["frequent","频繁的"],["frontier","边界；前沿"],
  ["fulfill","实现；履行"],["function","功能；作用"],["fundamental","基本的；基础的"],["furthermore","此外；而且"],
  // F ~34
  // G
  ["gather","收集；聚集"],["generate","产生；生成"],["generous","慷慨的"],["genius","天才"],["genuine","真正的；真诚的"],
  ["gesture","手势；姿态"],["global","全球的"],["glory","光荣；荣耀"],["govern","统治；管理"],["gradual","逐渐的"],
  ["graduate","毕业；毕业生"],["grant","授予；拨款"],["guarantee","保证；担保"],["guidance","指导；引导"],["guilty","有罪的；内疚的"],
  // G ~15
  // H
  ["handle","处理；把手"],["harsh","严酷的；刺耳的"],["harvest","收获；收割"],["hesitate","犹豫"],["highlight","强调；突出"],
  ["horizon","地平线；眼界"],["household","家庭；家用的"],["humble","谦逊的；卑微的"],["humor","幽默"],
  // H ~9
  // I
  ["ideal","理想的；完美的"],["identify","识别；确认"],["ignore","忽视；不理睬"],["illustrate","说明；举例"],["imagination","想象力"],
  ["immediate","立即的；直接的"],["impact","影响；冲击"],["implement","实施；执行"],["imply","暗示；意味着"],["impose","强加；施加"],
  ["impress","给…留下印象"],["incident","事件；事故"],["incline","倾向；倾斜"],["indicate","表明；指示"],["individual","个人；个体的"],
  ["industry","工业；行业"],["inevitable","不可避免的"],["infant","婴儿；幼儿"],["influence","影响；势力"],["inform","通知；告知"],
  ["initial","最初的"],["initiative","主动性；倡议"],["innocent","无辜的；天真的"],["innovation","创新"],["insert","插入；嵌入"],
  ["insight","洞察力；见解"],["inspect","检查；视察"],["install","安装"],["instance","例子；实例"],["institution","机构；制度"],
  ["instrument","工具；乐器"],["insurance","保险"],["intellectual","智力的；知识分子"],["intense","强烈的；激烈的"],["interact","互动；相互作用"],
  ["internal","内部的"],["interpret","解释；口译"],["invest","投资"],["investigate","调查"],["involve","涉及；包含"],
  ["isolate","隔离；孤立"],["issue","问题；发行"],["item","项目；物品"],
  // I ~44
  // J - K
  ["journal","期刊；日记"],["jungle","丛林"],["justice","正义；公正"],["justify","证明…正当"],["keen","热衷的；敏锐的"],
  ["kindergarten","幼儿园"],["kit","工具箱；装备"],
  // J-K ~7
  // L
  ["label","标签；标记"],["landscape","风景；景观"],["launch","发射；发起"],["leadership","领导力"],["league","联盟；社团"],
  ["lean","倾斜；瘦的"],["legal","法律的；合法的"],["leisure","闲暇；休闲"],["liberal","自由的；开明的"],["likewise","同样地"],
  ["link","联系；链接"],["literature","文学；文献"],["locate","定位；位于"],["logic","逻辑"],["loyal","忠诚的"],
  // L ~15
  // M
  ["maintain","保持；维护"],["majority","大多数"],["manage","管理；设法"],["manufacture","制造；生产"],["margin","边缘；利润"],
  ["massive","大量的；巨大的"],["material","材料；物质的"],["mature","成熟的"],["maximum","最大量的"],["mechanism","机制；机械"],
  ["medium","中等的；媒介"],["mental","心理的；精神的"],["mention","提到；提及"],["mere","仅仅的"],["mild","温和的；轻微的"],
  ["military","军事的；军队"],["minimum","最小的；最低限度"],["ministry","部；部门"],["minority","少数；少数民族"],["miserable","痛苦的；悲惨的"],
  ["mission","使命；任务"],["modify","修改；调整"],["monitor","监控；监视器"],["mood","心情；情绪"],["moral","道德的；寓意"],
  ["motion","运动；动作"],["motivate","激励；激发"],["mutual","相互的；共同的"],["mystery","神秘；奥秘"],
  // M ~30
  // N
  ["negative","消极的；否定的"],["neglect","忽视；疏忽"],["negotiate","谈判；协商"],["nevertheless","然而；不过"],["normal","正常的"],
  ["notion","概念；想法"],["nourish","滋养；养育"],["numerous","许多的"],
  // N ~8
  // O
  ["objection","反对；异议"],["objective","客观的；目标"],["obligation","义务；责任"],["obtain","获得"],["obvious","明显的"],
  ["occasion","场合；时机"],["occupy","占据；使忙碌"],["offend","冒犯；得罪"],["operate","操作；经营"],["opponent","对手"],
  ["opportunity","机会"],["oppose","反对"],["option","选择"],["ordinary","普通的"],["organization","组织"],
  ["original","原始的；独创的"],["outcome","结果；成果"],["outstanding","杰出的"],["overcome","克服"],["overlook","俯瞰；忽视"],
  // O ~20
  // P
  ["participate","参与"],["passion","热情；激情"],["passive","被动的；消极的"],["patience","耐心"],["perceive","感知；察觉"],
  ["perform","执行；表演"],["permanent","永久的"],["permit","允许"],["persist","坚持；持续"],["personality","个性；人格"],
  ["perspective","观点；视角"],["phenomenon","现象"],["philosophy","哲学"],["policy","政策"],["portion","部分；一份"],
  ["potential","潜力；潜在的"],["precious","珍贵的"],["predict","预测"],["preserve","保存；保护"],["previous","之前的"],
  ["primary","主要的；初级的"],["principle","原则；原理"],["priority","优先权"],["procedure","程序；步骤"],["proceed","继续；进行"],
  ["professional","专业的；职业的"],["profit","利润；收益"],["promote","促进；晋升"],["propose","提议；建议"],["prospect","前景；展望"],
  ["psychology","心理学"],["purchase","购买"],["pursue","追求；追赶"],
  // P ~33
  // R
  ["range","范围；幅度"],["rapid","迅速的"],["reality","现实"],["reasonable","合理的"],["recall","回忆；召回"],
  ["reception","接待；接收"],["recognize","认出；承认"],["recommend","推荐；建议"],["recover","恢复；康复"],["refer","参考；提及"],
  ["reflect","反映；反射"],["reform","改革"],["regarding","关于"],["register","注册；登记"],["regulate","调节；管理"],
  ["reject","拒绝；排斥"],["relate","联系；叙述"],["relax","放松"],["release","释放；发布"],["relevant","相关的"],
  ["rely","依赖；依靠"],["remarkable","显著的；非凡的"],["remote","遥远的；偏远的"],["replace","替换"],["represent","代表；表示"],
  ["reputation","名声；声誉"],["request","请求；要求"],["require","需要；要求"],["resemble","相似；像"],["reserve","保留；预订"],
  ["resist","抵抗；抵制"],["resolve","解决；决心"],["resource","资源"],["responsible","负责的"],["restore","恢复；修复"],
  ["restrict","限制"],["reveal","揭示；展现"],["revenue","收入；税收"],["reverse","反向；逆转"],["revolution","革命；变革"],
  ["risk","风险；冒险"],["rival","竞争对手"],["routine","常规；例行公事"],["rural","农村的；乡村的"],
  // R ~44
  // S
  ["sacrifice","牺牲；献祭"],["scale","规模；比例"],["schedule","时间表；安排"],["scheme","计划；方案"],["security","安全；保障"],
  ["senior","高级的；年长的"],["sensitive","敏感的"],["series","系列"],["severe","严重的；严厉的"],["shelter","庇护所；遮蔽"],
  ["shift","转变；轮班"],["signal","信号"],["significant","重要的；显著的"],["similar","相似的"],["solve","解决"],
  ["source","来源；源头"],["specific","具体的；特定的"],["stable","稳定的"],["standard","标准"],["status","地位；状态"],
  ["strategy","策略；战略"],["stress","压力；强调"],["structure","结构"],["struggle","斗争；奋斗"],["submit","提交；屈服"],
  ["sufficient","足够的"],["summarize","总结"],["superior","优越的；上级"],["supply","供应；提供"],["surround","围绕；包围"],
  ["survive","生存；幸存"],["suspect","怀疑；嫌疑犯"],["suspend","暂停；悬挂"],["sustain","维持；支撑"],["symbol","符号；象征"],
  // S ~35
  // T
  ["target","目标"],["technology","技术"],["temporary","临时的"],["tendency","趋势；倾向"],["terminal","终端；末期的"],
  ["territory","领土；领域"],["thorough","彻底的"],["threat","威胁"],["tolerate","容忍"],["tradition","传统"],
  ["transfer","转移；转会"],["transform","改变；转变"],["triumph","胜利；成功"],["typical","典型的"],
  // T ~14
  // U
  ["ultimate","最终的"],["undergo","经历；遭受"],["unique","独特的"],["universal","普遍的；宇宙的"],["urban","城市的"],
  ["urge","催促；强烈欲望"],["utilize","利用；使用"],
  // U ~7
  // V
  ["valid","有效的"],["value","价值；重视"],["variety","多样性"],["version","版本"],["victim","受害者"],
  ["violence","暴力"],["virtue","美德；优点"],["vision","视力；远见"],["visual","视觉的"],["vital","至关重要的"],
  ["volume","容量；音量；卷"],["voluntary","自愿的"],
  // V ~12
  // W
  ["wander","漫步；徘徊"],["welfare","福利"],["widespread","广泛的"],["witness","目击者；证人"],["worthwhile","值得的"],
  ["wound","伤口；创伤"],["wrap","包裹；缠绕"],
  // W ~7
  // Y-Z
  ["yield","产出；屈服"],["zone","区域；地带"],
  // Y-Z ~2
];

// ── CET-6 高频词汇 (~500) ──
const cet6Raw: [string, string][] = [
  // A
  ["abnormal","反常的；异常的"],["abolish","废除；取消"],["absurd","荒谬的；可笑的"],["accessory","配件；附件"],["accommodate","容纳；适应"],
  ["acquaint","使熟悉；使了解"],["activate","激活；启动"],["acute","严重的；敏锐的"],["addict","上瘾者"],["adhere","坚持；粘附"],
  ["adjacent","邻近的；毗连的"],["administer","管理；执行"],["adolescent","青少年"],["advent","到来；出现"],["adverse","不利的；相反的"],
  ["advocate","提倡；倡导者"],["aesthetic","美学的；审美的"],["affiliate","使隶属；附属机构"],["aggravate","加重；使恶化"],["aggregate","合计；聚集"],
  ["agony","极大的痛苦"],["allege","断言；宣称"],["alleviate","减轻；缓解"],["alliance","联盟；结盟"],["allocate","分配；拨出"],
  ["ambiguous","模糊的；歧义的"],["ambitious","有野心的"],["amend","修改；修订"],["ample","充足的；宽敞的"],["analogy","类比；相似"],
  ["anonymous","匿名的"],["apparatus","仪器；设备"],["applaud","鼓掌；称赞"],["appraisal","评估；评价"],["apt","恰当的"],
  ["array","阵列；排列"],["arrogant","傲慢的"],["articulate","明确表达的"],["ascend","上升；攀登"],["ascribe","归因于"],
  ["assault","攻击；袭击"],["assert","断言；主张"],["assimilate","吸收；同化"],["authentic","真实的；可靠的"],["authoritative","权威的"],
  ["authorize","授权；批准"],["autonomy","自治；自主"],["avail","利用；有益"],["avert","避免；转移"],
  // A ~49
  // B
  ["barren","贫瘠的；不育的"],["beforehand","预先；事先"],["bewilder","使迷惑"],["bias","偏见；偏差"],["bibliography","参考书目"],
  ["bizarre","奇怪的；怪异的"],["bleak","荒凉的；黯淡的"],["bless","祝福；保佑"],["blunder","大错；失误"],["boycott","抵制"],
  ["breach","违反；破坏"],["breakdown","崩溃；故障"],["brisk","轻快的；兴旺的"],["bruise","淤青；擦伤"],["bureaucracy","官僚机构"],
  // B ~15
  // C
  ["captive","俘虏；被囚禁的"],["catastrophe","灾难；大祸"],["cater","迎合；提供饮食"],["caution","小心；谨慎"],["certify","证明；认证"],
  ["chronic","慢性的；长期的"],["circulation","循环；流通"],["cling","紧紧抓住；坚持"],["coincide","同时发生；一致"],["collaborate","合作；协作"],
  ["commence","开始"],["commend","称赞；推荐"],["commodity","商品；货物"],["commonplace","平凡的；普遍的"],["compact","紧凑的；合同"],
  ["compatible","兼容的"],["compile","编辑；汇编"],["complement","补充；互补"],["comply","遵守；服从"],["compulsory","强制的；必修的"],
  ["concede","承认；让步"],["conceive","构想；怀孕"],["conception","概念；构想"],["concise","简洁的"],["confer","商讨；授予"],
  ["confidential","机密的"],["conform","遵守；符合"],["confront","面对；对抗"],["conscientious","认真的；尽责的"],["consecutive","连续的"],
  ["consensus","共识；一致意见"],["conserve","节约；保存"],["console","安慰；控制台"],["consolidate","巩固；合并"],["conspicuous","显眼的；明显的"],
  ["constrain","约束；限制"],["contaminate","污染；弄脏"],["contemplate","沉思；考虑"],["contend","竞争；主张"],["contradict","矛盾；反驳"],
  ["controversy","争论；争议"],["converge","汇聚；集中"],["convict","定罪；罪犯"],["cordial","热情友好的"],["corrupt","腐败的；贪污的"],
  ["counterpart","对应的人或物"],["courtesy","礼貌；谦恭"],["criterion","标准；准则"],["cumulative","累积的"],["cynical","愤世嫉俗的"],
  // C ~50
  // D
  ["dazzle","使目眩；使赞叹"],["decisive","决定性的；果断的"],["dedicate","致力于；奉献"],["deem","认为；视为"],["deficiency","缺乏；不足"],
  ["defy","反抗；违抗"],["degenerate","退化；堕落"],["denote","表示；意味着"],["dense","密集的；稠密的"],["depict","描绘；描述"],
  ["deprive","剥夺"],["destiny","命运"],["detach","分离；派遣"],["deteriorate","恶化；变坏"],["devastate","摧毁；使震惊"],
  ["differentiate","区分；区别"],["diffuse","扩散；弥漫的"],["dilemma","困境；两难境地"],["dilute","稀释；冲淡"],["diminish","减少；缩小"],
  ["diploma","文凭；毕业证书"],["disclose","揭露；透露"],["discriminate","歧视；区分"],["disguise","伪装；掩饰"],["dismay","惊慌；沮丧"],
  ["dispatch","派遣；发送"],["disperse","分散；驱散"],["displace","取代"],["disrupt","扰乱；中断"],["dissolve","溶解；解散"],
  ["distort","扭曲；歪曲"],["distract","分心；分散注意力"],["disturbance","干扰；骚乱"],["diversion","转移；消遣"],["doctrine","教义；学说"],
  ["domain","领域；范围"],["donate","捐赠"],["drastic","激烈的；极端的"],["drought","干旱"],["dubious","可疑的；不确定的"],
  ["duplicate","复制；副本"],["dwell","居住；细想"],
  // D ~42
  // E
  ["eccentric","古怪的"],["eclipse","日食；使黯然失色"],["elicit","引出；探出"],["eligible","有资格的"],["eloquent","有口才的；雄辩的"],
  ["embark","开始；上船"],["embed","嵌入；植入"],["embody","体现；包含"],["emigrate","移居国外"],["empirical","经验主义的"],
  ["endeavor","努力；尽力"],["endow","赋予；捐赠"],["endure","忍受；持久"],["enhance","提高；增强"],["enlighten","启发；开导"],
  ["entail","需要；牵涉"],["enthusiastic","热情的"],["entrepreneur","企业家"],["envisage","设想；想象"],["epidemic","流行病"],
  ["epoch","时代；纪元"],["equation","方程；等式"],["erode","侵蚀；腐蚀"],["erupt","爆发；喷发"],["essence","本质；精髓"],
  ["eternal","永恒的"],["evoke","唤起；引起"],["exceed","超过；超越"],["exclusive","独有的；排他的"],["exempt","免除；豁免"],
  ["exile","流放；放逐"],["exotic","异国的；奇异的"],["expedition","远征；探险"],["expire","到期；失效"],["explicit","明确的；直截了当的"],
  ["exquisite","精美的；精致的"],["extinct","灭绝的；绝迹的"],["extract","提取；摘录"],
  // E ~38
  // F
  ["fabulous","极好的；惊人的"],["facilitate","促进；使便利"],["feasible","可行的"],["feeble","虚弱的；无力的"],["ferocious","凶猛的；残忍的"],
  ["finite","有限的"],["flaw","缺陷；瑕疵"],["fluctuate","波动；起伏"],["flush","冲洗；脸红"],["forge","伪造；锻造"],
  ["formidable","强大的；可怕的"],["formulate","制定；构想"],["foster","培养；促进"],["fragile","脆弱的；易碎的"],["friction","摩擦；分歧"],
  ["furious","狂怒的；激烈的"],["furnish","提供；布置"],["fusion","融合；聚变"],
  // F ~18
  // G
  ["gigantic","巨大的"],["glamour","魅力；吸引力"],["glare","怒视；强光"],["glimpse","一瞥"],["gorgeous","华丽的；极好的"],
  ["gracious","亲切的；仁慈的"],["graze","放牧；擦伤"],["grief","悲伤；悲痛"],["grim","严酷的；阴森的"],
  // G ~9
  // H
  ["hamper","阻碍；妨碍"],["handicap","障碍；残疾"],["harass","骚扰"],["harmony","和谐；融洽"],["hasty","匆忙的；草率的"],
  ["hatch","孵化；策划"],["haunt","困扰；常去的地方"],["heal","治愈；愈合"],["heritage","遗产；传统"],["hierarchy","等级制度；层级"],
  ["hinder","阻碍；妨碍"],["homogeneous","同质的；均匀的"],["hospitality","好客；款待"],["hostile","敌对的"],["hypothesis","假设；假说"],
  // H ~15
  // I
  ["identical","相同的；同一的"],["ideology","意识形态"],["ignite","点燃；激发"],["illuminate","照亮；阐明"],["illusion","幻觉；错觉"],
  ["immerse","沉浸；使陷入"],["immune","免疫的；不受影响的"],["impair","损害；削弱"],["impart","传授；赋予"],["imperative","必要的；命令的"],
  ["impetus","动力；推动力"],["implicit","含蓄的；内含的"],["impulse","冲动；脉冲"],["inaugurate","举行就职典礼；开创"],["incentive","激励；动机"],
  ["incorporate","合并；包含"],["incur","招致；引起"],["indispensable","不可或缺的"],["induce","诱导；引起"],["indulge","沉溺；放纵"],
  ["infer","推断；推论"],["ingenious","巧妙的；有创造力的"],["inherent","固有的；内在的"],["inhibit","抑制；阻止"],["initiate","开始；发起"],
  ["innovate","创新"],["instantaneous","瞬间的；即刻的"],["integral","完整的；不可或缺的"],["integrity","正直；完整"],["intelligible","可理解的"],
  ["intensify","加强；增强"],["intervene","干预；介入"],["intricate","复杂的；错综的"],["intrinsic","本质的；内在的"],["intuition","直觉"],
  ["invalid","无效的"],["invariably","总是；不变地"],["invert","倒转；颠倒"],["irony","讽刺；反语"],["irritate","激怒；刺激"],
  // I ~40
  // J-K
  ["jeopardize","危及；危害"],["junction","交叉点；连接"],["justification","正当理由"],["kidnap","绑架"],["knit","编织；紧密结合"],
  // J-K ~5
  // L
  ["latent","潜在的；潜伏的"],["legislation","立法；法规"],["legitimate","合法的；合理的"],["liability","责任；负债"],["linger","逗留；徘徊"],
  ["literacy","读写能力；素养"],["loyalty","忠诚；忠心"],["luminous","发光的；明亮的"],
  // L ~8
  // M
  ["magnify","放大；夸大"],["manifest","显示；表明；明显的"],["manipulate","操纵；控制"],["mediate","调解；斡旋"],["merge","合并；融合"],
  ["migrate","迁移；移居"],["mingle","混合；交往"],["miniature","微小的；微型"],["minimize","使最小化"],["mobilize","动员；调动"],
  ["momentum","势头；动力"],["monopoly","垄断"],["mortal","凡人；致命的"],["myth","神话；虚构的事"],
  // M ~14
  // N
  ["naive","天真的；幼稚的"],["narrative","叙述；故事"],["nasty","令人不快的；肮脏的"],["negligible","可忽略的"],["nominate","提名；任命"],
  ["notable","显著的；值得注意的"],["notorious","臭名昭著的"],["novelty","新奇；新鲜事物"],["nurture","培养；养育"],
  // N ~9
  // O
  ["obedient","顺从的；听话的"],["obscure","模糊的；晦涩的"],["offspring","后代；子女"],["oppress","压迫；压抑"],["optimism","乐观；乐观主义"],
  ["orient","东方；使适应"],["originate","起源于；发起"],["ornament","装饰品"],["overlap","重叠；部分相同"],["overthrow","推翻；打倒"],
  ["overwhelm","压倒；使不知所措"],
  // O ~11
  // P
  ["paradox","悖论；矛盾"],["paralyze","使瘫痪"],["partition","分割；隔板"],["pathetic","可怜的；悲哀的"],["patrol","巡逻"],
  ["patron","赞助人；顾客"],["peculiar","奇怪的；特有的"],["penalty","惩罚；处罚"],["perfection","完美"],["perfume","香水；香味"],
  ["periodical","期刊；定期的"],["perish","死亡；消亡"],["permeate","渗透；弥漫"],["perpetual","永恒的；持续的"],["perplex","使困惑"],
  ["persistent","坚持的；持久的"],["petition","请愿；申请"],["plague","瘟疫；困扰"],["plausible","合理的；有道理的"],["plead","恳求；辩护"],
  ["pledge","誓言；保证"],["poke","戳；捅"],["ponder","沉思；考虑"],["portray","描绘；扮演"],["preach","讲道；宣扬"],
  ["precede","在…之前"],["precipitate","加速；沉淀"],["predominant","主要的；占优势的"],["premise","前提"],["premium","优质的；保险费"],
  ["prescription","处方；药方"],["preside","主持；掌管"],["prestige","声望；威望"],["presume","假设；推测"],["pretext","借口；托词"],
  ["prevalent","流行的；普遍的"],["prey","猎物；受害者"],["probe","探查；调查"],["proclaim","宣布；宣告"],["productive","富有成效的；多产的"],
  ["proficiency","熟练；精通"],["profound","深远的；深刻的"],["prolong","延长；拉长"],["promising","有希望的；有前途的"],["prone","有…倾向的"],
  ["propaganda","宣传"],["propel","推进；推动"],["prosecute","起诉；检举"],["provocative","挑衅的；煽动性的"],["provoke","激怒；引起"],
  ["pursuit","追求；追赶"],
  // P ~51
  // Q-R
  ["quest","探索；追求"],["quota","配额；名额"],["radiate","辐射；散发"],["random","随机的"],["reap","收获；获得"],
  ["reassure","使放心"],["rebellion","叛乱；反抗"],["recede","退去；逐渐减弱"],["reconcile","和解；调和"],["rectify","纠正；改正"],
  ["recur","复发；重现"],["referee","裁判；仲裁人"],["refrain","克制；避免"],["regime","政权；制度"],["rehearsal","排练；彩排"],
  ["reign","统治；在位"],["relish","享受；喜爱"],["reluctant","不情愿的"],["reproach","责备；指责"],["resent","怨恨；憎恶"],
  ["reside","居住"],["resolute","坚定的；果断的"],["restrain","抑制；约束"],["retort","反驳；回嘴"],["retrieve","取回；检索"],
  ["retrospect","回顾；回想"],["revelation","揭露；启示"],["revenge","复仇；报复"],["rigorous","严格的；严密的"],["ritual","仪式；惯例"],
  ["rivalry","竞争；对抗"],["robust","强健的；牢固的"],["rupture","破裂；断裂"],
  // Q-R ~33
  // S
  ["sacred","神圣的"],["safeguard","保护；保卫"],["sanction","制裁；批准"],["saturate","浸透；使饱和"],["savage","野蛮的；凶残的"],
  ["scandal","丑闻"],["sceptical","怀疑的"],["scorn","轻蔑；鄙视"],["scrutiny","仔细检查；审查"],["seemingly","表面上；似乎"],
  ["segment","部分；片段"],["shatter","粉碎；打碎"],["shrewd","精明的；敏锐的"],["signify","表示；意味着"],["simulate","模拟；假装"],
  ["slaughter","屠杀；屠宰"],["soar","猛增；翱翔"],["solemn","庄严的；严肃的"],["solidarity","团结"],["solitary","孤独的；单独的"],
  ["sovereign","君主；主权的"],["spacious","宽敞的"],["spectacle","壮观景象；眼镜"],["spectrum","范围；光谱"],["speculate","推测；投机"],
  ["spiral","螺旋；急剧上升"],["splendid","壮丽的；极好的"],["spontaneous","自发的；自然的"],["stability","稳定；稳定性"],["stagger","蹒跚；使震惊"],
  ["stereotype","刻板印象"],["stern","严厉的；严格的"],["stimulus","刺激；激励"],["straightforward","坦率的；简单的"],["stride","大步走；步伐"],
  ["strive","努力；奋斗"],["stubborn","顽固的；固执的"],["stumble","绊倒；结巴"],["subjective","主观的"],["subordinate","下属；下级的"],
  ["subscribe","订阅；同意"],["subsidy","补贴；津贴"],["subtle","微妙的；精细的"],["suicide","自杀"],["summit","峰会；顶点"],
  ["summon","召唤；传唤"],["superficial","肤浅的；表面的"],["supplement","补充；增刊"],["suppress","镇压；抑制"],["surge","激增；汹涌"],
  ["surpass","超过；超越"],["susceptible","易受影响的"],["suspicion","怀疑；猜疑"],["symbolic","象征性的"],["symposium","研讨会；座谈会"],
  ["symptom","症状；征兆"],["synthesis","综合；合成"],
  // S ~57
  // T
  ["tackle","处理；装备"],["tempt","诱惑；吸引"],["tenant","租户；房客"],["terminate","终止；结束"],["testify","作证；证明"],
  ["threshold","门槛；临界值"],["thrive","繁荣；茁壮成长"],["token","象征；代币"],["toss","投掷；抛"],["trait","特征；特点"],
  ["transaction","交易；业务"],["transcend","超越；超出"],["transient","短暂的；暂住的"],["transition","过渡；转变"],["treaty","条约；协议"],
  ["tremendous","巨大的；极好的"],["trigger","触发；引起"],["trivial","琐碎的；微不足道的"],["tuition","学费；教学"],["turbulent","动荡的；混乱的"],
  // T ~20
  // U
  ["undermine","削弱；破坏"],["unemployment","失业"],["unfold","展开；展现"],["unify","统一"],["upgrade","升级"],
  ["uphold","支持；维护"],["utter","完全的；说出口"],
  // U ~7
  // V
  ["vain","徒劳的；自负的"],["validity","有效性；合法性"],["veil","面纱；遮盖物"],["ventilate","通风"],["verdict","裁决；判定"],
  ["verge","边缘；濒临"],["versatile","多才多艺的；多功能的"],["veto","否决；禁止"],["vicious","恶毒的；凶残的"],["violate","违反；侵犯"],
  ["vivid","生动的；鲜明的"],["vocational","职业的"],["void","空虚；无效的"],["vulgar","粗俗的；庸俗的"],["vulnerable","脆弱的；易受伤害的"],
  // V ~15
  // W
  ["ward","病房；监护"],["warrant","保证；搜查令"],["weary","疲惫的；厌倦的"],["withhold","扣留；拒绝给予"],["wreck","破坏；沉船"],
  // W ~5
  // Y-Z
  ["yearn","渴望；思念"],
  // Y-Z ~1
];

async function main() {
  console.log("🌱 开始导入四级+六级高频词汇...");

  // Delete existing exam courses
  const existing = await prisma.course.findMany({ where: { category: "exam" } });
  for (const c of existing) {
    await prisma.sentence.deleteMany({ where: { chapter: { courseId: c.id } } });
    await prisma.chapter.deleteMany({ where: { courseId: c.id } });
    await prisma.course.delete({ where: { id: c.id } });
  }
  console.log("   已清理旧数据");

  const CHAPTER_SIZE = 20;
  let totalChapters = 0;
  let totalWords = 0;

  // ── helper ──
  async function createCourse(title: string, desc: string, level: string, sortOrder: number, words: [string, string][], difficulty: number) {
    // Shuffle with diverse first letters
    const englishOnly = words.map(w => w[0]);
    const shuffledEn = shuffleDiverse(englishOnly);

    // Rebuild word pairs in shuffled order
    const lookup = new Map(words);
    const shuffledPairs: [string, string][] = shuffledEn.map(en => [en, lookup.get(en)!]);

    // Total words as-is
    const course = await prisma.course.create({
      data: { title, description: desc, level, category: "exam", sortOrder },
    });

    for (let i = 0; i < shuffledPairs.length; i += CHAPTER_SIZE) {
      const chunk = shuffledPairs.slice(i, i + CHAPTER_SIZE);
      const chNum = Math.floor(i / CHAPTER_SIZE) + 1;
      const chapter = await prisma.chapter.create({
        data: {
          courseId: course.id,
          title: `${title.split(" ")[0]} 第${chNum}组 (${i + 1}-${Math.min(i + CHAPTER_SIZE, shuffledPairs.length)})`,
          sortOrder: chNum,
        },
      });
      for (let j = 0; j < chunk.length; j++) {
        const word = chunk[j][0];
        await prisma.sentence.create({
          data: {
            chapterId: chapter.id,
            english: word,
            chinese: chunk[j][1],
            phonetic: phonetics[word] || null,
            difficulty,
            sortOrder: j + 1,
          },
        });
      }
      totalChapters++;
      totalWords += chunk.length;
    }

    console.log(`   ${title}: ${Math.ceil(shuffledPairs.length / CHAPTER_SIZE)} 组, ${shuffledPairs.length} 词`);
  }

  await createCourse("四级高频词汇", `CET-4 高频考点词汇精选 ${cet4Raw.length} 词，覆盖历年真题核心词汇，按首字母分散排列。`, "intermediate", 10, cet4Raw, 2);
  await createCourse("六级高频词汇", `CET-6 高频考点词汇精选 ${cet6Raw.length} 词，覆盖历年真题核心词汇，按首字母分散排列。`, "advanced", 11, cet6Raw, 3);

  console.log(`\n✅ 导入完成! 共 ${totalChapters} 组, ${totalWords} 词`);
  console.log("   每组 20 词，同一组内相邻单词首字母不重复");
}

main()
  .catch((e) => { console.error("❌ 失败:", e); process.exit(1); })
  .finally(() => prisma.$disconnect());
