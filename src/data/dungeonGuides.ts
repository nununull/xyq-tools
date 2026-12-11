import type { DungeonCategory, DungeonGuide, DungeonSource } from '@/types/dungeonGuide'

export const DUNGEON_CATEGORIES: Readonly<Record<DungeonCategory, string>> = {
  normal: '普通',
  heroic: '侠士',
  legendary: '英雄',
  special: '特殊',
  beginner: '新手',
}

const ROTATION_SOURCE: DungeonSource = {
  label: '9 月 1 日维护公告（17173 转载）',
  url: 'https://news.17173.com/content/08312026/225843261.shtml',
}

export const DUNGEON_GUIDE_EDITION = {
  verifiedAt: '2026-10-25',
  endsAt: '2026-11-24 08:00:00',
  note: '本期英雄九幽除名进入天命名单，青丘迷雾移出；秘境降妖的竞速分支与紧急任务已关闭，常规流程保留。',
  sources: [
    { label: '轮换前的 12 本名单参考', url: 'https://xyq.yzz.cn/focus/202608/1768350.shtml' },
    ROTATION_SOURCE,
  ] satisfies readonly DungeonSource[],
}

// 副本流程只在此维护；页面、搜索与分类统计均从这份数据单向派生。
export const DUNGEON_GUIDES: readonly DungeonGuide[] = [
  {
    id: 'wuji', title: '乌鸡国', category: 'normal', destiny: true, minimumLevel: 50,
    team: '5 人模式 / 多人团队', entrance: '国子监内 · 吴举人；也可通过副本官员快速开启。',
    summary: '前半段可拆队提速，三妖环节盯住回合数，最后辨认真假国王。',
    preparation: ['散队前确认每个号能独立打木妖和荆棘。', '带感知召唤兽可处理路上的隐身怪。'],
    stages: [
      {
        title: '清木妖、找仙人',
        detail: '清掉 15 只芭蕉木妖，再找齐 15 位热心仙人。木妖可通过嘲讽拉到一起打，最多合并 3 只。\n点木妖可直接开打，也可选「逗一下就跑」，在 20 秒内接上下一只。场上木妖清空后，贴边找热心仙人对话帮忙掀石板。',
        figures: {
          'originals/6afdcc5e45fa6e629a82.webp': '芭蕉木妖的开战与嘲讽选项',
          'originals/27218c138fcd5ae8878e.webp': '热心仙人的交互位置与任务提示',
        },
      },
      {
        title: '开通荆棘路',
        detail: '按国王前进方向清理荆棘；物理、法系和固伤分别挑适合的目标，清完后重新组队。',
        figures: {
          'originals/3939c1fa78294fd45c4b.webp': '乌鸡国王前进路线上的荆棘',
        },
      },
      {
        title: '击败三妖',
        detail: '依次挑战拘灵妖、缚仙妖和囚神妖。\n低输出队优先打主怪。黄色山贼交给物理、蓝色交给法系、紫色交给固定伤害，尽量把有效输出用在同一轮。',
        warning: '三场合计限 12 回合，别把输出拆得过散。',
        figures: {
          'originals/555ca70c2ad5071c1960.webp': '三妖战的 12 回合计数',
        },
      },
      {
        title: '收集玲珑',
        detail: '击杀鬼祟小妖，凑齐 9 个玲珑交给观音，获取辨认国王的线索和照妖镜。',
        figures: {
          'originals/b634b3b82c92cc08a249.webp': '清鬼祟小妖收集玲珑',
        },
      },
      {
        title: '真假国王',
        detail: '按本次线索辨认目标，使用照妖镜后战胜假国王；结算后可查看点化后续。',
        figures: {
          'originals/52821b349879ec6be9f2.webp': '观音给出的辨认提示和照妖镜用法',
        },
      },
    ],
    cautions: ['嘲讽会合并战斗，抗性不足就单只打。', '真假判断看当次线索，别死记站位。'],
    sources: [{ label: '乌鸡国流程与机制', url: 'https://news.17173.com/content/02112026/114506397.shtml' }],
  },
  {
    id: 'stone-monkey', title: '石猴授徒', category: 'normal', destiny: true, minimumLevel: 60,
    team: '5 人', entrance: '大唐境外（94,90）· 山贼头子；支持快速开启。',
    summary: '开场随机二选一：营救玉华王或接风宴。只走抽到的分支，再进入共同收尾。',
    preparation: ['预留道具格，任务蘑菇可留给后续战斗使用。', '先看任务栏，别把两条支线混着跑。'],
    stages: [
      {
        title: '分支一 · 地洞营救',
        detail: '安抚王子后进归墟幻阵，打线索人取得口令，交给对应机关。凑齐机关线索后进入穿山大王府。\n不同传送门可互相转移。线索人打完会给口令，按关键字去匹配机关，交完五份后再找任务栏标出的地洞。',
        figures: {
          'originals/077e24eb5fa861699888.webp': '归墟幻阵传送门与线索人的路线',
        },
      },
      {
        title: '分支一 · 穿山大王',
        detail: '开木柜寻找线索，柜子消失后上阁楼挑战穿山大王。\n阁楼入口在（50,50）。柜子可能是空的，也可能给蘑菇或触发老鼠战斗。',
        warning: '两次开柜至少间隔 5 秒；线索人刷新后可再次交互。',
        figures: {
          'originals/eaa987cd22b500e05548.webp': '穿山大王府清完木柜后进入阁楼',
        },
      },
      {
        title: '分支二 · 接风宴',
        detail: '分别带悟空、八戒、沙僧进玉华府，避开宫女。用竹篮找蔬果，完成烹饪后分给三位王子，完成相应战斗。\n从玉华府（5,4）回玉华县采蔬果，到对应地点后右键再用一次竹篮。',
        figures: {
          'originals/c11a010c095fdba89090.webp': '带师兄弟进玉华府避开宫女',
        },
      },
      {
        title: '共同收尾 · 仙气与切磋',
        detail: '两条分支在此汇合：收集 9 份仙气交给三位王子，完成切磋与最终决战。',
        figures: {
          'originals/b509bd2192713dc07359.jpg': '两条支线完成后的仙气与王子剧情',
        },
      },
    ],
    cautions: ['分支一和分支二互斥，无需把上面两个分支都做一遍。', '按正常通关整理，不用旧攻略的故意失败二刷法。'],
    sources: [
      { label: '石猴授徒双分支图文', url: 'https://ol.3dmgame.com/gl/352213.html' },
      { label: '入口与任务条件', url: 'https://qiezibox.com/tools/fuben-shihoushoutu.html' },
    ],
  },
  {
    id: 'spirit-monkey', title: '灵猴出世', category: 'normal', destiny: true, minimumLevel: 50,
    team: '5 人', entrance: '五行山（99,97）· 水行裂隙。',
    summary: '从灵石变成石猴，救猴群、做特训，最后平衡水行灵。',
    preparation: ['本副本无法使用变身卡。', '猴群会集中打召唤兽，准备好补宠和回复。'],
    stages: [
      {
        title: '灵石初成',
        detail: '散队收集 15 份天地灵气，每人最多收集 5 份；组队打碎灵石裂隙。\n在地上找天真地秀和日月精华，队伍凑齐后统一到（106,12）打灵石裂隙。',
        figures: {
          'originals/163d6dca267ed51c2741.webp': '灵石幻境采集天地灵气',
        },
      },
      {
        title: '模仿与比试',
        detail: '按小猴子的要求做动作，随后挑战壮猴猴、猴师兄，继续与壮猴猴对话推进。',
        figures: {
          'originals/81e0a200397a3652d7ae.webp': '与小猴子对话后模仿指定动作',
        },
      },
      {
        title: '解救猴群',
        detail: '击败 5 个混世魔使，再挑战混世魔王。先集火主怪，降低群法压力。',
        figures: {
          'originals/0c47271b51f0847d99a3.webp': '混世魔使的战斗站位',
        },
      },
      {
        title: '猴群特训',
        detail: '按任务指引完成猴群特训和芭将军战斗，再找崩将军领取封赏。\n游水、赛跑和爬树要派三名不同队员分别参加。做完再挑战芭将军，到（130,57）找崩将军领封赏。',
        figures: {
          'originals/427a6235e5dbf1ef112e.webp': '芭将军特训入口',
        },
      },
      {
        title: '进入瀑布',
        detail: '完成与“水”字有关的旋转、拼图或临摹小游戏，进入异象之境，战胜浪花、瀑布、漩涡中的任务目标。',
        figures: {
          'originals/f0c9fcfb2ce2fdf8364b.jpg': '旋转和交换碎片时拼出的「水」字',
        },
      },
      {
        title: '平衡水灵',
        detail: '挑战失衡的水行灵，优先处理封印怪水中妖；最后与猴长老、神秘长者对话。',
        figures: {
          'originals/18f9e1901b05f8a19a15.webp': '平衡水行灵后的对话流程',
        },
      },
    ],
    cautions: ['瀑布会召唤溺水，遇到该分支先杀瀑布。', '猴师兄等环节对宠物有威胁，别只盯人物血量。'],
    sources: [{ label: '灵猴出世全流程', url: 'https://ol.3dmgame.com/gl/257561.html' }],
  },
  {
    id: 'jinghe-orphan', title: '泾河遗孤', category: 'normal', destiny: true, minimumLevel: 50,
    team: '5 人', entrance: '五行山（90,57）· 司辰侍者；支持快速开启。',
    summary: '收集五行灵气、救助泾河百姓，再进泾河府查清水患。小鼍龙好感影响战斗。',
    preparation: ['小游戏需要逐号操作，开场先分工。', '队伍法抗偏低时带好回复，后续有群法怪。'],
    stages: [
      {
        title: '五行法阵',
        detail: '找道人收集五行灵气并交还。紧急任务要求 5 分钟内集齐 25 份，完成后可跳过本环战斗。\n遇到逃出困局时，先点要移动的灵气，再点相邻空格，逐步把它移到出口。',
        figures: {
          'originals/e51a0b77cd27253e2edc.webp': '道人记录的金木水火土灵气交付进度',
          'originals/dab1403b4b7f7c18dfa8.webp': '逃出困局时将灵气推向指定出口',
        },
      },
      {
        title: '初遇水患',
        detail: '进入泾河河底，往返东海龙宫与灵汐公主对话，再找泾河老伯推进任务。',
        figures: {
          'originals/1abefe65d092cf84f78e.webp': '泾河河底的污染水患战斗',
        },
      },
      {
        title: '解救百姓',
        detail: '依任务顺序帮助泾河龙虾、龙女和螃蟹；采集草药、调配解药后交给龙女。',
        figures: {
          'originals/a8cc08f0aa6f0e3456f0.webp': '解救泾河龙虾时的污化河藻',
        },
      },
      {
        title: '探查泾河府',
        detail: '进入泾河府，依次调查龙虾、龙女、螃蟹、药材商旅人。乔装药商接近小鼍龙，保护泾河百姓。',
        figures: {
          'originals/64511d39960ace64b370.webp': '泾河府药材商分支的战斗',
        },
      },
      {
        title: '水患真相',
        detail: '继续与小鼍龙、灵汐公主对话，按好感分支推进，再挑战蛟魔王完成副本。',
        figures: {
          'originals/dd929757f5a88c9b303f.webp': '水患后半段实战',
        },
      },
    ],
    cautions: ['帮助百姓、与小鼍龙交谈会影响好感；敌对、旁观或助战表现不同。', '泾河宝袋可选择绑定九转金丹或储备金，按养号需求领取。'],
    sources: [{ label: '泾河遗孤流程与好感机制', url: 'https://qiezibox.com/tools/fuben-jingheyigu.html' }],
  },
  {
    id: 'qijue-mountain', title: '七绝山', category: 'normal', destiny: true, minimumLevel: 80,
    team: '5 人模式 / 双队配合', entrance: '大唐境外 · 牛将军；5 人模式从副本官员开启。',
    summary: '先跑单人任务和七星阵，再分山路、山洞。五人模式要留意柿树精的触发时机。',
    preparation: ['开场有大量单人跑动，先分工再进本。', '山路和山洞分支先与另一队说清楚。'],
    stages: [
      {
        title: '取得老者信任',
        detail: '找驼罗庄老者领任务，按指定地点和动作完成，累计 50 点信任。\n到陀罗庄（75,52）找老者领单人任务。每人最多做 10 次，优先分开跑，动作以任务追踪为准。',
        figures: {
          'originals/3d0a5fadf3b1baca2549.jpg': '老者单人任务与七星阵玩法示意',
        },
      },
      {
        title: '北斗七星阵',
        detail: '找某大师领取分身，将 50 个分身大师送到指定星位。',
        figures: {
          'originals/da6c0b833c9fd43a0e2d.jpg': '北斗七星阵接取与交付分身',
        },
      },
      {
        title: '山路分支',
        detail: '击败山妖山怪，积累饱食度和绝技能量。能量满后可用绝技；满足条件后挑战柿树精。',
        warning: '5 人模式先选分支中的柿树精要先打完，再传去另一条路。',
        figures: {
          'originals/f38cf4ce448f10adc1a9.jpg': '山路的绝技界面和柿树精相关条件',
        },
      },
      {
        title: '山洞分支',
        detail: '清掉 15 个蛇妖喽啰，再从刷出的红鳞蛇妖中寻找真身并击败。双队模式分别推进两条路。',
        figures: {
          'originals/55ed5923435594d0c390.jpg': '红鳞蛇妖战斗与回庄入口',
        },
      },
      { title: '回庄领奖', detail: '两路完成后返回驼罗庄，找老者玩猜举小游戏并领取奖励。' },
    ],
    cautions: ['未完成当前分支时不能随意切换，传送前确认任务状态。', '战斗中的绝技由各自单位输出积累，辅助回复不会增加能量。'],
    sources: [
      { label: '七绝山阶段流程', url: 'https://shouyou.3dmgame.com/gl/576157.html' },
      { label: '分支与柿树精提醒', url: 'https://qiezibox.com/tools/fuben-qijueshan.html' },
    ],
  },
  {
    id: 'golden-cave', title: '金兜洞兕大王', category: 'normal', destiny: true, minimumLevel: 60,
    team: '10—12 人，建议双队', entrance: '西凉女国（38,97）· 西门将军。',
    summary: '真假兕大王穿插请援军。难点是拦截小妖，别让张道陵和罗汉被连续碰到。',
    preparation: ['提前约好合作队及清怪方向。', '答题和打地鼠拿到的令旗、金丹砂别扔，后续能削血。'],
    stages: [
      {
        title: '初战真假大王',
        detail: '清掉拦路杂妖，两队分别挑战真假兕大王。假身可击败，真身剧情会用金刚镯击飞队伍。',
        figures: {
          'originals/1ed4c5ca7b313c9cabc3.webp': '首次交战中的兕大王',
        },
      },
      {
        title: '上天宫请援',
        detail: '经土地、张道陵找到玉帝，在限时环节向天兵天将答题，请来援军并获取天兵令旗。',
        figures: {
          'originals/2bf5876442626f89d2e8.webp': '向李靖等天兵天将求援的对话',
          'originals/12f45c60e94c8c62ed75.webp': '战斗内可用的天兵令旗',
        },
      },
      {
        title: '保护张道陵',
        detail: '回洞拦截喽啰，优先处理会召唤的狐狸精，避免怪物碰到援军；再战真假大王。\n两队分两侧拦截。遇会补召的喽啰先杀召唤单位，进度吃紧就用令旗削血，优先确保援军不被连续碰到。',
        figures: {
          'originals/e9c5aeaa90a2123ac6f4.webp': '张道陵防守提示和喽啰位置',
        },
      },
      {
        title: '请罗汉相助',
        detail: '到雷音寺找比丘尼尊者，通过十八罗汉的打地鼠小游戏取得金丹砂，回洞拦截强妖，保护罗汉。',
        warning: '召唤怪拖慢清场最容易漏怪，输出不足就使用任务道具。',
        figures: {
          'originals/79306465b466dadbf840.webp': '罗汉处打貂鼠的小游戏',
          'originals/0a6c2859b52cb6fb0740.webp': '金丹砂可用于保护罗汉的拦截战',
        },
      },
      {
        title: '请太上老君',
        detail: '再战大王后找降龙罗汉，去兜率宫请老君出手；返回清掉头目与假大王，假大王优先点杀以防无限召唤。',
        figures: {
          'originals/ff836dfe0f757bbae77b.webp': '假兕大王每回合补召的战斗提示',
        },
      },
      {
        title: '收服真身',
        detail: '按任务继续挑战真兕大王，利用剩余任务道具辅助清场，完成最终战。',
        figures: {
          'originals/cfa126167ec53fb1ca04.webp': '最后一轮兕大王的阵容',
        },
      },
    ],
    cautions: ['剧情击飞和普通战斗死亡不是同一回事，别把所有倒地都当成无损。', '请援军的小任务会影响漏怪容错，硬件不够就认真做。'],
    sources: [{ label: '金兜洞流程与护送要点', url: 'https://xyq.yzz.cn/skill/202501/1736952.shtml' }],
  },
  {
    id: 'black-wind', title: '黑风山', category: 'heroic', destiny: true, minimumLevel: 60,
    team: '5 人', entrance: '大唐国境（66,69）· 小二；支持快速开启。',
    summary: '单人筹备、守玄奘、观音寺灭火、黑风洞找回袈裟，别漏隐藏黑熊。',
    preparation: ['带回复、解封和应急药。', '单人任务结束后及时归队，守护环节不要挂机放怪。'],
    stages: [
      {
        title: '准备超度大会',
        detail: '分别找玄奘、镇山太保和婆婆领取单人任务，按要求完成筹备。\n清洁到指定地点用羽毛掸，浇南瓜拿水桶去水池打水，收到抄写要求则按对话输入原句。各人做完当前任务再归队。',
        figures: {
          'originals/9d7721bbe0561c9ecc94.webp': '双叉岭单人清洁任务的坐标提示',
        },
      },
      {
        title: '保护玄奘',
        detail: '拦截前来干扰超度的鬼魂；可以战斗，也可利用五色莲花处理怪物。',
        figures: {
          'originals/7c2b3b56d5a71694bbb3.webp': '双叉岭以战斗或五色莲花拦孤魂野鬼',
        },
      },
      {
        title: '观音寺救火',
        detail: '按任务处理寺内火焰，也可走借辟火罩的分支降低火势；留意寺内鬼祟祟的黑熊。',
        figures: {
          'originals/0490b536fb97581b0b6a.webp': '直接救火或去南天门借辟火罩的选项',
          'originals/46d7f48a834587ee000d.webp': '观音寺内可额外挑战的鬼祟祟黑熊',
        },
      },
      {
        title: '追查袈裟',
        detail: '前往黑风山，战胜山顶形迹可疑的三人，再沿山路清理小妖进入黑风洞。',
        figures: {
          'originals/a1904c5c49fdcd643cc8.webp': '黑风山追踪白衣秀士的战斗',
        },
      },
      { title: '黑熊怪决战', detail: '挑战黑熊怪，保持全队血量和解封能力，战胜后找回袈裟。' },
    ],
    cautions: ['守护玄奘时漏怪会影响推进，先把拦截做好。', '鬼祟祟的黑熊是额外战斗，灭火前后记得找。'],
    sources: [
      { label: '黑风山任务流程', url: 'https://xyq.17173.com/activity6/index16.shtml' },
      { label: '隐藏怪与灭火提示', url: 'https://qiezibox.com/tools/fuben-heifengshan.html' },
    ],
  },
  {
    id: 'peach-banquet', title: '蟠桃宴', category: 'heroic', destiny: true, minimumLevel: 50,
    team: '5 人', entrance: '五行山（86,139）· 木行裂隙。',
    summary: '连续战斗多，树苗会蓄力。带好法防与回复，最后三阶段别断血线。',
    preparation: ['建议带回复和封系，准备罗汉金钟、水清诀等特技。', '树苗蓄力时集中攻击，能直接击杀就别只打断。'],
    stages: [
      {
        title: '入园',
        detail: '跟随剧情与天宫诸神对话，寻找两处怪异灵力；找土地、力士猜拳，获胜后进入蟠桃园。',
        figures: {
          'originals/fe420db8040b4a48ad41.jpg': '进入蟠桃园前的土地和力士任务',
        },
      },
      {
        title: '照顾桃树',
        detail: '按指引照顾 4 棵蟠桃树，每棵有两波战斗；随后挑战七仙女，法防低时优先压制高伤法系。',
        figures: {
          'originals/e05585811f4760da39b4.jpg': '照顾蟠桃树的进度计数',
          'originals/0ec13fe3cb032363a197.webp': '桃树苗开始蓄力时的战斗提示',
        },
      },
      { title: '天宫追查', detail: '战胜注世地仙，变身赤脚大仙，再依次挑战造酒仙官与炼丹童子。' },
      {
        title: '说服援军',
        detail: '按剧情搬救兵，与牛魔王、混世魔王对话提升好感，再帮助他们对抗天兵。',
        figures: {
          'originals/6e18ddbb877ec102ce30.jpg': '和援军商量对抗天兵的剧情选项',
        },
      },
      {
        title: '浊念蟠桃树',
        detail: '连续打完三阶段：先清诸神，再处理西王母与天兵，最后优先清掉树苗再打主怪。阶段之间保持回复和罗汉衔接。\n蓄力开始后把人物与攻宠的单体输出落到同一棵树苗。血线紧张时留一人负责续罗汉和回复，第三阶段先解决树苗再转主怪。',
        figures: {
          'originals/226a8ae29ca1fbd7c53e.webp': '西王母和天兵阶段的战斗',
          'originals/3b9f42ec6f4a9992393b.webp': '最终阶段的蟠桃树苗站位',
        },
      },
    ],
    cautions: ['树苗蓄力成功可能群秒或群体回血，打断后也可能反击。', '最终三波是连续战，别拿前面的小怪难度判断收尾压力。'],
    sources: [
      { label: '蟠桃宴流程与决战', url: 'https://xyq.yzz.cn/skill/202405/1719841.shtml' },
      { label: '树苗蓄力实测', url: 'https://xyq.yzz.cn/focus/202405/1720092.shtml' },
    ],
  },
  {
    id: 'heaven-palace', title: '大闹天宫', category: 'heroic', destiny: true, minimumLevel: 100,
    team: '10 人团队，部分环节双队协作', entrance: '长寿村（53,18）· 太白金星。',
    summary: '两队开本，先闹蟠桃园，再战诸神、出丹炉，最终挑战上古雷神。',
    preparation: ['进本前确定合作队和最终雷神由谁打。', '雷神战带能站住的召唤兽，准备回复和复活。'],
    stages: [
      {
        title: '修整蟠桃园',
        detail: '找三位力士领取单人任务，团队累计完成 15 次；继续蟠桃和仙女相关剧情。',
        figures: {
          'originals/0cdac4262b51b73bd1ba.webp': '蟠桃园三位力士的分布',
        },
      },
      {
        title: '蒙骗仙官',
        detail: '按剧情处理仙官、收取宴席物品，再返回花果山继续任务。',
        figures: {
          'originals/f10c1d7fc2b19a9eb150.webp': '瑶池宴蒙骗仙官的战斗',
        },
      },
      {
        title: '花果山战诸神',
        detail: '两队完成天兵挑战，再分别挑战二郎真君、惠岸行者等任务目标。',
        figures: {
          'originals/869e5659499c65b1a0bc.webp': '花果山天兵的阵容',
        },
      },
      {
        title: '逃出炼丹炉',
        detail: '找到炼丹童子离开八卦炉，沿路避开石中火，避免被送回起点。\n先看图找离队伍最近的炼丹童子，沿路绕开移动的石中火，被送回时从起点再认一次方向。',
        figures: {
          'originals/8058d0402f7eb0f5d681.webp': '八卦炉内各炼丹童子的位置',
        },
      },
      {
        title: '上古雷神',
        detail: '首回合主怪召唤，召唤兽可防御保命。先清两波帮手，再逐个击落左右锤，最后集火雷神本体。',
        figures: {
          'originals/8dd228730142298273d1.webp': '上古雷神后段的援兵站位',
        },
      },
    ],
    cautions: ['需要双队推进的环节，提前协调别让另一队干等。', '路上移动的天兵会触发战斗，去最终战时注意避让。'],
    sources: [{ label: '大闹天宫通关与雷神打法', url: 'https://xyq.yzz.cn/skill/202412/1736334.shtml' }],
  },
  {
    id: 'heaven-river', title: '通天河', category: 'heroic', destiny: true, minimumLevel: 80,
    team: '10 人，双队协作', entrance: '普陀山 · 蝴蝶女；从副本界面确认入口。',
    summary: '两队分别变童男童女，连战后分工打五脏和灵感大王，结束还要送孩子。',
    preparation: ['提前分好主怪队、五脏队，主怪队需要更强生存。', '准备回复、解封；带兼顾点杀与清场的召唤兽。'],
    stages: [
      {
        title: '答题、变身、点灯',
        detail: '完成 10 个孩子的答题，两位队长分别变成童男、童女，组队点灵灯，再挑战灵感分身。',
        figures: {
          'originals/89dd4e0b507eba55bfcc.jpg': '陈家庄孩童和答题变身前置',
        },
      },
      {
        title: '保护村民',
        detail: '按防守分支布置机关、升级防御；根据村民是否被抓，继续本次对应剧情。',
        figures: {
          'originals/0465de42c9ced997ed1b.jpg': '守村分支的战斗与剧情提示',
        },
      },
      {
        title: '求助观音',
        detail: '挑战黑熊精、善财童子，收集紫竹材料交给观音，再带着花篮回去对付鱼精。\n五色竹条尽量组队采，全队拿到的竹条可以一起提交。遇见战斗先清能快速点掉的输出。',
        figures: {
          'originals/d7a9154d1ea2a9adb0c5.jpg': '善财童子与黑熊精的五行阵容',
        },
      },
      {
        title: '鱼精连战',
        detail: '用花篮辅助攻击，完成连续战斗。先处理高威胁输出，注意每场后的气血和魔法。',
        figures: {
          'originals/995e87d03671552df852.jpg': '花篮阶段的鱼怪阵容',
        },
      },
      {
        title: '超度冤魂与婴灵',
        detail: '两队分工清理无名鬼蜮的冤魂、婴灵，避免一队重复找目标。\n婴灵阶段用止哭水可降低群法压力。两队按区域分开找目标，打完再去护命符和五脏位置。',
        figures: {
          'originals/2bd1a7cdfaa8c26a1612.jpg': '鬼蜮中超度冤魂与婴灵',
        },
      },
      {
        title: '双线决战',
        detail: '一队打五脏，另一队打灵感大王。五脏队可按肺、脾、肾、肝、心顺序推进，主怪队等削弱后再集中输出。',
        figures: {
          'originals/d410da8d77d63f762532.jpg': '灵感大王与护命符分线',
          'originals/15c3268359e0299920b3.jpg': '五脏庙战斗的站位',
        },
      },
      { title: '送孩子回家', detail: '回村按孩子提示护送到对应村民处，完成最后的收尾任务。' },
    ],
    cautions: ['两位队长不能使用同一种童男或童女造型。', '婴灵、连战和大王阶段都可能掉宠，别全程无脑挂机。'],
    sources: [
      { label: '通天河双队流程与五脏顺序', url: 'https://xyq.17173.com/content/06062020/090016961.shtml' },
      { label: '入口与等级', url: 'https://qiezibox.com/tools/fuben-tongtianhe.html' },
    ],
  },
  {
    id: 'secret-realm', title: '秘境降妖', category: 'legendary', destiny: true, minimumLevel: 60,
    team: '5 人 / 多人团队', entrance: '长安城 · 御林军左统领。',
    summary: '常规 11 层，第八层决定跳关还是继续。本期竞速已关闭，别按旧版第十二层攻略跑。',
    preparation: ['带点杀、封印、回复，法防较低时准备罗汉金钟。', '限时较紧，五人刷要关注剩余时间。'],
    stages: [
      {
        title: '第一至四层',
        detail: '依次处理特处士、寅将军、战败者和魔狮等目标，每层完成后找秘境散仙传送。留意狮驼怪的鹰击。',
        figures: {
          'originals/89b143a540d16584c72b.webp': '第三层战败者的交互与任务记录',
        },
      },
      { title: '第五、六层', detail: '第五层前向左统领取照妖镜，借指引寻找目标；先清高威胁小怪。第六层封控法系，优先清掉脆弱输出。' },
      {
        title: '第七层',
        detail: '逐个点击灵虚子寻找真身，战斗中处理破血怪和群法怪，再进入第八层。',
        figures: {
          'originals/7081f7078fe998f644a0.webp': '秘境七层的目标与传送进度',
        },
      },
      {
        title: '第八层选择',
        detail: '与李世民对话，按剩余时间、队伍强度决定跳到最终战，或继续第九、十层。\n与李世民对话前看任务剩余时间。按游戏内选项决定跳关或刷九、十层，队员先补状态再进下一场。',
        warning: '2026 年 9 月 1 日起竞速入口和紧急任务关闭，继续前进的常规分支不受影响。',
        figures: {
          'originals/0a123e2b157a6e26555c.webp': '秘境八层李世民给出的后续分支',
        },
      },
      {
        title: '第九、十层',
        detail: '继续前进时，第九层按目标逐个清理；第十层优先压制破血怪，封住后排法系，保护防御较低的人物。',
        figures: {
          'originals/8044d618d66ae88f11ec.webp': '秘境九层的特处士阵容',
          'originals/3364eb7f56ddc815d47c.webp': '秘境十层的侍女妖精与空虚妖灵',
        },
      },
      { title: '第十一层决战', detail: '先处理寅将军等高威胁输出，视情况守尸牵制主怪复活，封控群法与群封怪，逐步清场。' },
    ],
    cautions: ['跳关会减少中间环节收益，别为了全清把副本拖超时。', '当前只整理常规流程，不套用已关闭竞速模式的机制。'],
    sources: [
      { label: '秘境降妖常规 11 层打法', url: 'https://xyq.yzz.cn/skill/202502/1739651.shtml' },
      ROTATION_SOURCE,
    ],
  },
  {
    id: 'heroic-netherworld', title: '英雄九幽除名', category: 'legendary', destiny: true, minimumLevel: 50,
    team: '5 人，注意不同门派数', entrance: '五行山（173,113）· 火行裂隙，选择英雄九幽除名。',
    summary: '英雄版本，不是普通九幽。竞速多一场十殿阎罗，后半段靠判官笔转生减压。',
    preparation: ['带回复、解封和罗汉金钟，别拿普通版强度估算。', '队内 5 个不同门派有攻防加成；不同门派不超过 3 个时，角色与召唤兽对怪伤害降低 20%。', '有方寸山弟子时，队长可先找梦境中的钟馗获取对鬼魂系的门派特色强化。'],
    stages: [
      {
        title: '初入九幽',
        detail: '战胜黑无常或白无常之一，再按任务清除孤魂野鬼。',
        figures: {
          'originals/6954d56e740d8a5e6285.jpg': '黑白无常战斗和首批孤魂野鬼路线',
        },
      },
      {
        title: '地狱迷宫',
        detail: '依次击败僧人魂魄、剑客魂魄，找老和尚进入阎罗殿，再挑战崔判官。\n在地狱迷宫（81,32）打僧人魂魄，再到（77,67）打剑客魂魄，回梦境（23,56）找老和尚进阎罗殿。',
        figures: {
          'originals/ef3a20c1045196397377.jpg': '地狱迷宫魂魄战和前往阎罗殿的路线',
        },
      },
      {
        title: '选择分支',
        detail: '按队伍能力选择是否进入竞速。竞速需要挑战浊念十殿阎罗，优先处理高威胁怪并及时解封；随后找崔判官划生死簿。',
        figures: {
          'originals/56156d7a57616e8b1b48.jpg': '竞速额外战斗的浊念十殿阎罗阵容',
        },
      },
      {
        title: '亡灵大军',
        detail: '连续多波战斗，利用判官笔与道姑魂魄的转生、护盾机制减轻压力，保持回复和愤怒。',
        figures: {
          'originals/5218b60443381a93bdca.jpg': '亡灵大军的判官笔和道姑魂魄',
        },
      },
      {
        title: '活化生死簿',
        detail: '先压制封印威胁，阶段变化后攻击活化生死簿使判官笔掉落，再集中攻击判官笔，利用转生减少敌人。\n在阎罗殿（19,19）找生死簿。第一阶段先处理浊念孽镜台，第二阶段主怪掉落判官笔后再转火，用转生降低清场压力。',
        figures: {
          'originals/ccb6e974fae355d98abc.jpg': '打落判官笔后处理活化生死簿',
        },
      },
      { title: '对话结算', detail: '清理剩余怪物后，找老和尚完成副本。本期竞速的阎罗、亡灵大军奖励已调整，实际领取看游戏提示。' },
    ],
    cautions: ['本期天命期间战斗死亡无损失，保护仅适用于公告对应周期，过期需重新核对。', '9 月 1 日已上调战斗难度，旧攻略只能参考流程；竞速前先看当前队伍能否扛住。'],
    sources: [
      { label: '英雄九幽流程与判官笔机制', url: 'https://gl.ali213.net/html/2025-4/1641131.html' },
      ROTATION_SOURCE,
    ],
  },
  {
    id: 'wuzhuang', title: '五庄观', category: 'normal', minimumLevel: 70,
    team: '5—10 人', entrance: '五庄观 · 明月。',
    summary: '摘人参果、选择分支、救仙树、抓果娃娃。单人操作多，先把分工说清楚。',
    preparation: ['留好体力与道具格。', '偏重效率时可选守观道童分支。'],
    stages: [
      {
        title: '摘果',
        detail: '按镇元大仙指引搜集金击子，组队挑战果树，将获得的人参果交回。\n每人准备五个金击子后再组队敲人参果。开箱还可能遇到弹琴或直接取得金击子。',
        figures: {
          'originals/410b4dc0c6bf6045398e.webp': '开箱取金击子时的绘画玩法',
        },
      },
      {
        title: '选择分支',
        detail: '追赶悟空需要完成互动、防守及古树幻境；守观道童分支则打道童、五行之心与混元兽。两路择一。\n先看主怪本回合连哪一种五行之心，再打克制它的灵。例如连金心，就打火灵把伤害传给对应目标。',
        figures: {
          'originals/ebde62a02eb836a4cc3e.webp': '混元兽与五行之心连线的示意',
        },
      },
      {
        title: '请观音救树',
        detail: '到紫竹林打怪后采集材料，凑齐交给观音，再回万寿山。',
        warning: '先打怪再采集，直接采可能拿不到材料。',
        figures: {
          'originals/4f00f031aaed97c79b88.webp': '紫竹林收集花、树、水材料的战斗',
        },
      },
      {
        title: '收果娃娃',
        detail: '领取乾坤袋，抓够人参果娃娃，按个人上限拾取宝箱。',
        figures: {
          'originals/0a92447472edf5ec0217.webp': '乾坤袋捕捉逃跑的人参果娃娃',
        },
      },
    ],
    cautions: ['两条中段路线互斥，不需要重复做。'],
    sources: [{ label: '五庄观路线与分支', url: 'https://qiezibox.com/tools/fuben-wuzhuangguan.html' }],
  },
  {
    id: 'heaven-fire-upper', title: '天火之殇·上', category: 'normal', minimumLevel: 100,
    team: '10 人，双队配合', entrance: '傲来国民居 · 文老伯；从副本界面确认传送。',
    summary: '救人、拘魂、查鬼案，最后两队分别做妃子与护卫路线。',
    preparation: ['必须有另一队配合机关和分支。', '单人领取拘魂镜后重新组队。'],
    stages: [
      {
        title: '傲来救人',
        detail: '清鬼魂、领取捆仙索，处理魑魅魍魉，再领取拘魂镜，按提示同步使用。',
        figures: {
          'originals/10e3f973ab2724d24306.webp': '傲来国救人时使用的任务道具',
        },
      },
      {
        title: '建邺查案',
        detail: '一队挑战鬼魂头目时，另一队找巡逻鬼完成指定操作。',
        warning: '另一队不配合，头目战会失败。',
        figures: {
          'originals/5d99e9171b5413cc5ee7.webp': '建邺查案过程中触发的巡逻鬼战斗',
        },
      },
      {
        title: '进入阴间',
        detail: '击败韩擒虎鬼魂、刘武周幻影后进入金銮殿，找崔判官选支线。\n两队先说清各自选择。分支触发后各自看任务追踪，一队负责和隋炀帝相关的剧情，另一队处理护卫，做完再推进公共环节。',
        figures: {
          'originals/79066c99e862c120afb8.webp': '进入阴间后分队选择的对话界面',
        },
      },
      { title: '两路收尾', detail: '两队分别完成妃子和护卫路线；两侧任务均完成后结算。' },
    ],
    cautions: ['这是普通本上部，入口、人数和流程都与侠士下部不同。'],
    sources: [{ label: '天火上部协作流程', url: 'https://qiezibox.com/tools/fuben-tianhuozhishangshangbu.html' }],
  },
  {
    id: 'east-sea', title: '东海寻珍', category: 'normal', minimumLevel: 50,
    team: '5 人', entrance: '五行山 · 土行裂隙。',
    summary: '穿过迷雾之海和东海迷宫，闯龙宫、解机关，最后查清时空异变并迎战小白龙。',
    preparation: ['准备少量三药（不含金创药）应对单人任务。', '带回复和能点杀的召唤兽。'],
    stages: [
      {
        title: '协力准备',
        detail: '通过土行裂隙入场，分头完成取水、交三药和战斗等任务，累计完成 15 次；每人最多完成 5 次。',
        figures: {
          'originals/b1889897fd4d84950334.jpg': '进入东海寻珍的任务条件和单人环节',
        },
      },
      {
        title: '迷雾之海',
        detail: '跟随光圈探索，按提示放置两颗珍珠，击败夜叉后进入东海迷宫。\n沿地上依次闪烁的光圈找蚌精拿珍珠，按提示安放两次。场景完全亮起后别走远，原地找夜叉开战。',
        figures: {
          'originals/fe0e581dbd387f0a8251.jpg': '第二颗珍珠点亮场景后的夜叉战',
        },
      },
      {
        title: '迷宫机关',
        detail: '完成沿途两场战斗，转动机关移开巨石，再挑战蟹将军。\n先转一下机关看巨石有没有动，出现滚动提示就继续往同方向转，路通后找蟹将军。',
        figures: {
          'originals/7645502a4de120171a86.jpg': '迷宫机关与堵路巨石',
        },
      },
      {
        title: '闯入龙宫',
        detail: '依次处理龙鲤、蛟龙、虬龙和蛤蟆精四名守卫，挑战龙王；完成数字位置小游戏后取得金箍棒增益，再战龙王。',
        figures: {
          'originals/22554dcb230f585138b8.jpg': '迷宫出口蟹将军的阵容',
        },
      },
      {
        title: '追查异变',
        detail: '调查新场景的线索，清理混沌残留，通过时空缺口返回。',
        figures: {
          'originals/4d74d80998940261cdd1.jpg': '东海龙王给出的混沌残留线索',
        },
      },
      {
        title: '小白龙决战',
        detail: '面伤充足时先清小怪，避免主怪吸收蜃气妖获得增益；输出不足时集中点杀主怪，按队伍情况选择打法。',
        figures: {
          'originals/f8c7d38b040c760bbdfd.jpg': '小白龙召唤蜃气妖的阵容',
        },
      },
    ],
    cautions: ['单人任务每人有次数上限，队员需要共同推进。', '最终战关注小白龙吸收蜃气妖的增益，不要无目的地分散输出。'],
    sources: [{ label: '东海寻珍完整图文流程', url: 'https://ol.3dmgame.com/gl/257138.html' }],
  },
  {
    id: 'chechi', title: '车迟斗法', category: 'normal', minimumLevel: 70,
    team: '5 人模式 / 10 人团队', entrance: '长寿村（132,67）· 慧觉和尚；支持快速开启。',
    summary: '建道观、吃供品、拆道像，再做随机斗法。最后三位大仙选一位挑战。',
    preparation: ['预留体力用于变身。', '答题与建道观可分头做。'],
    stages: [
      {
        title: '建设道观',
        detail: '通过答题等任务获取材料，累计建设度达到要求。',
        figures: {
          'originals/dc5ec269a6821db37270.jpg': '慧觉和尚及道观开场任务',
        },
      },
      {
        title: '供品与道像',
        detail: '组队吃光供品，再击败三座道士像，进入九霄云外。\n选嘲讽后要在 20 秒内接第二只供品，没把握就直接开战。',
        figures: {
          'originals/5662b5246ce1fe5ad9a7.jpg': '供品的直接开战与合并挑战选项',
        },
      },
      {
        title: '随机斗法',
        detail: '根据任务完成猜物、坐禅或求雨分支；猜物需集齐提示再报谜底。\n抽到猜物时先打场内变异小野猪收集线索，拿到足够提示再到神仙处回答。',
        figures: {
          'originals/ddbb2972e0a5d8339808.jpg': '斗法中的风雨雷相关战斗',
        },
      },
      { title: '变身与大仙', detail: '先找电母对话，再找大圣分身变身，返回电母处推进；战胜一位大仙后拾取宝箱。' },
    ],
    cautions: ['先问电母再变身，避免白耗体力。', '宝箱阶段要留在场内。'],
    sources: [{ label: '车迟斗法阶段流程', url: 'https://qiezibox.com/tools/fuben-chechidoufa.html' }],
  },
  {
    id: 'pingding', title: '平顶山', category: 'normal', minimumLevel: 70,
    team: '10—12 人', entrance: '长寿郊外 · 路人甲。',
    summary: '破阵、帮土地、入压龙洞，最后挑战金角银角。留意每个号的任务次数上限。',
    preparation: ['队员分头完成抓鸭、种草和采果。'],
    stages: [
      {
        title: '破三阵',
        detail: '击败人、地、天阵眼，天阵眼优先处理主怪。\n三才阵按易伤挑输出。天才阵更适合法术，队伍分工前先认清打的是哪一阵。',
        figures: {
          'originals/d8e3fb7c6adf88990fdd.jpg': '天才阵眼阵容',
        },
      },
      {
        title: '帮助土地',
        detail: '抓鸭子、种仙草、摘野果，按团队进度补齐目标。\n抓鸭团队累计 30 只。仙草按指示种在要求坐标，遇上猜拳就完成对应的小玩法。',
        figures: {
          'originals/198d002ef67d93c71973.jpg': '土地处的捉鸭和种植任务',
        },
      },
      {
        title: '进入压龙洞',
        detail: '处理伶俐虫、精细鬼等拦路目标，借竹筏传送，完成成语接龙与胡媚娘环节。',
        figures: {
          'originals/88d4e34389944c4508a5.jpg': '压龙洞前后的过渡流程',
        },
      },
      { title: '金角银角', detail: '分别挑战两位大王，完成百姓致谢等领奖收尾。' },
    ],
    cautions: ['部分怪有个人挑战上限，不能只让同一队包办。'],
    sources: [{ label: '平顶山七阶段流程', url: 'https://qiezibox.com/tools/fuben-pingdingshan.html' }],
  },
  {
    id: 'monkey-king', title: '猴王出世', category: 'normal', minimumLevel: 50,
    team: '10 人团队', entrance: '傲来国（193,131）· 金毛猿。',
    summary: '救猴群、去傲来盗兵器，再进龙宫破结界、找装备。',
    preparation: ['想做五行斗法的号要关注个人副本积分。', '麻袋运输是单人环节，分头跑。'],
    stages: [
      {
        title: '营救猴群',
        detail: '清理苦战猴精和来犯妖魔，击败混世魔王，再到水帘洞挑战崩、芭将军。\n混世魔使打完后检查花果山（38,102）和（113,65），混世魔王从这两处选一处刷新。',
        figures: {
          'originals/defd6918ea1a250fd1fa.jpg': '混世魔王刷新点附近的战斗',
        },
      },
      {
        title: '盗取兵器',
        detail: '先向崩将军领麻袋，再传到傲来国找打铁炉取兵器，运回交差直到团队进度满足。',
        figures: {
          'originals/64b1275f4cf2e42dfff8.jpg': '花果山盗取兵器环节',
        },
      },
      {
        title: '龙宫破界',
        detail: '进入龙宫，依次处理守卫结界的将领，找龙女、敖广进入库房。\n长眉灵猴可能在（50,65）、（92,80）或（129,40），到齐后进水晶宫处理四位守将。',
        figures: {
          'originals/349982ad340fc3a3388d.jpg': '长眉灵猴与水晶宫入口',
        },
      },
      {
        title: '装备与宝库',
        detail: '向木头人取盔甲，挑战三公主，再进入海底宝库寻找宝箱。',
        figures: {
          'originals/6e133f3a6fd4953e9ce5.jpg': '水帘洞寻宝时的岔路提醒',
        },
      },
    ],
    cautions: ['先领麻袋再传送，别空手跑一趟。'],
    sources: [{ label: '猴王出世完整流程', url: 'https://qiezibox.com/tools/fuben-houwangchushi.html' }],
  },
  {
    id: 'great-sage', title: '齐天大圣', category: 'normal', minimumLevel: 80,
    team: '10 人，必须双队', entrance: '傲来国（193,131）· 金毛猿。',
    summary: '安抚猴群、改生死簿、当弼马温，再回花果山迎战并闯玲珑塔。',
    preparation: ['带回复保护战斗中的猴王分身。', '两队提前分配成对出现的战斗目标。'],
    stages: [
      {
        title: '安抚与驱鬼',
        detail: '单人按要求对猴子做动作，两队分别挑战黑白无常。\n安抚由不同队员分头做，点击猴子后把动作完整做完。黑白无常坐标不固定，两队可沿不同方向搜。',
        warning: '猴王分身被击倒会判战斗失败。',
        figures: {
          'originals/01dd3bb93c6824f4337e.jpg': '安抚猴群后找到的鬼使',
        },
      },
      {
        title: '改生死簿',
        detail: '进入地府挑战十殿阎王，找崔判官完成修改生死簿。',
        figures: {
          'originals/aee6b4887f97f49efa19.jpg': '战斗中需要保护的猴王分身',
        },
      },
      {
        title: '天庭养马',
        detail: '两队向玉帝、天王展示本领，领套马索完成马匹任务；暴戾骏马需压低气血后收服。',
        figures: {
          'originals/ffbe50b97adadcf752b1.jpg': '御前展示和挑战的战斗',
        },
      },
      {
        title: '花果山迎敌',
        detail: '回花果山后，两队分别挑战巨灵神与哪吒，推进到七宝玲珑塔。',
        figures: {
          'originals/512ca1fa1b4912e2b0cc.jpg': '花果山后山·哪吒战',
        },
      },
      {
        title: '闯出玲珑塔',
        detail: '分工挑战镇塔神灵、护塔守卫，清理宝塔玄火等目标后完成任务。',
        figures: {
          'originals/97813ef2672b1d5cd0dd.jpg': '进入玲珑塔后的守卫与通路',
        },
      },
    ],
    cautions: ['齐天大圣不是大闹天宫，最终目标也不是上古雷神。', '收服骏马别直接击飞。'],
    sources: [{ label: '齐天大圣流程与分身保护', url: 'https://ol.3dmgame.com/gl/196234.html' }],
  },
  {
    id: 'netherworld', title: '九幽除名', category: 'normal', minimumLevel: 50,
    team: '5 人', entrance: '五行山（173,113）· 火行裂隙，选择普通九幽除名。',
    summary: '闯地府、划掉孙悟空之名，再处理亡魂和活化生死簿。',
    preparation: ['准备回复与解封。', '进入时看清普通、英雄版本。'],
    stages: [
      {
        title: '初入梦境',
        detail: '击败无常鬼差、勾魂使者，清除散落的孤魂野鬼。',
        figures: {
          'originals/e54ce9f20013207b8a0d.webp': '梦境中遇到的猛兽魂魄',
        },
      },
      {
        title: '大闹阎罗殿',
        detail: '找老和尚进入阎罗殿，挑战崔判官及任务指定的阎王。\n先看界面提示，确认笔掉落后再转火。被控时优先解封给能继续集火的输出位。',
        figures: {
          'originals/1b636766bd038c7cc255.webp': '对崔判官打到一定伤害可掉落判官笔',
        },
      },
      { title: '划生死簿', detail: '回崔判官处互动，在生死簿上找到“孙悟空”并划去。' },
      {
        title: '生死簿决战',
        detail: '处理亡魂大军和生死簿，利用掉落的判官笔转生机制减压，最后找老和尚收尾。',
        figures: {
          'originals/712701469f69a2f70c2a.webp': '生死簿战中打落判官笔的提示',
        },
      },
    ],
    cautions: ['英雄版的竞速和当期死亡保护规则不能直接套到普通版。'],
    sources: [{ label: '普通九幽除名流程', url: 'https://qiezibox.com/tools/fuben-jiuyuchuming.html' }],
  },
  {
    id: 'past-lives', title: '前世今生2', category: 'normal', minimumLevel: 70,
    team: '10 人，双队配合', entrance: '地府 · 孟婆。',
    summary: '地狱救人、月星阁解机关、黄风洞降妖，中间有双队同时操作的卡点。',
    preparation: ['两队保持沟通，准备同时开启刀锯机关。'],
    stages: [
      {
        title: '地狱救人',
        detail: '按随机地狱分配找传送人或战斗，进入刀锯地狱后两队同步开机关，营救阿灯。',
        figures: {
          'originals/ef9a7099b43ef7d03b6d.jpg': '地狱救阿灯的分路',
        },
      },
      {
        title: '月星阁',
        detail: '机关人归位后，限时清理第二层机关人并搜集宝箱；上第三层搜集五份手稿。\n把北斗七星对应机关人移到各自位置。隐元与洞明是另两处交互，不需要为归位去额外触发。第二层两队分头在 5 分钟内清掉五个机关人。',
        warning: '第二层的机关人有 5 分钟时限。',
        figures: {
          'originals/150b2980d3dfd7811222.jpg': '月星阁机关人归位示意',
        },
      },
      {
        title: '黄风洞前',
        detail: '交手稿后找灵吉菩萨，选择收集定风珠或取得飞龙宝杖路线。',
        figures: {
          'originals/2fa3d61b02e21ce9c7ff.jpg': '黄风洞外的定风珠碎片路线',
        },
      },
      {
        title: '黄风怪',
        detail: '完成所选路线，带任务道具进入黄风洞，战胜黄风怪。\n开封印时间紧时散队，让五个人预先站在各自封印位置，约好一起点。飞龙战打完再按任务合队。',
        figures: {
          'originals/e00f1c40b0c86fbb41fb.jpg': '飞龙阶段解除封印后的战斗',
        },
      },
    ],
    cautions: ['地狱入口随机，不要照旧图硬跑。', '场景机关与陷阱会扣血或触发战斗。'],
    sources: [{ label: '前世今生2分支与机关', url: 'https://qiezibox.com/tools/fuben-qianshijinsheng2.html' }],
  },
  {
    id: 'twelve-hours', title: '寻宝十二时辰', category: 'normal', minimumLevel: 50,
    team: '5 人', entrance: '金銮殿 · 房玄龄。',
    summary: '先鉴玉，召唤老板的时辰决定支线，完成故事后回鉴宝大会。',
    preparation: ['留意任务时辰与专属技能提示。'],
    stages: [
      { title: '玉石鉴定', detail: '与房玄龄对话进入博古斋，找老板完成玉石鉴定小游戏。' },
      { title: '确定时辰', detail: '按任务喊话召唤老板，答题领取信物，进入对应时辰的故事。' },
      {
        title: '时辰故事',
        detail: '根据本次信物完成跑图、调查、小游戏及战斗。十二条故事各有不同，跟随当前任务提示推进。\n正式进故事前核对当前时辰和对应古物。不同支线的战斗和小游戏各走各的，选定后直接看任务栏上的当前步骤。',
        figures: {
          'originals/a2e5e8af546a91c2bba6.webp': '时辰故事的古物对照图',
          'originals/710b0524508514e24c4b.webp': '下半组时辰与对应古物',
        },
      },
      { title: '鉴宝大会', detail: '回博古斋找老板，进入大唐芙蓉园完成房玄龄战斗，交还珍宝。' },
    ],
    cautions: ['未解锁自由选择前，不能任意挑时辰支线。', '不同支线图示见原文，别把子时路线套给其他时辰。'],
    sources: [{ label: '十二时辰入口与支线索引', url: 'https://qiezibox.com/tools/fuben-xunbaoshierchenchen.html' }],
  },
  {
    id: 'water-land', title: '水陆大会', category: 'normal', minimumLevel: 50,
    team: '5 人模式 / 多人团队', entrance: '化生寺（32,15）· 疥癞和尚。',
    summary: '建道场、找观音领宝物，再入妖魔巢穴救唐王。这里是普通水陆。',
    preparation: ['单人装潢、邀请任务分头做。', '锦斓袈裟可交给高速单位。'],
    stages: [
      {
        title: '建设道场',
        detail: '向道场督僧接取装潢、邀请任务，达到团队进度后与受伤的程咬金对话。\n装潢、邀请合计做满 10 次。驱猴战中用驱猴石块砸主怪三次，它会退场，剩下的猴虱继续打。',
        figures: {
          'originals/1dc44c573c7bba87e953.jpg': '水陆道场装潢与驱猴界面',
        },
      },
      {
        title: '初探后山',
        detail: '挑战兽将军、岩将军，按剧情到繁华京城寻找观音化身并领取宝物。',
        figures: {
          'originals/5d00486a7b5b2fa5a60c.jpg': '找齐法宝后返回后山',
        },
      },
      {
        title: '重返后山',
        detail: '带宝物再次挑战将军，经土地老儿进入妖魔巢穴，清理沿途守卫。',
        figures: {
          'originals/e4723555c434f884ef2e.jpg': '妖魔巢穴中的巡山小妖',
        },
      },
      {
        title: '魑魅魍魉',
        detail: '分配好两个目标，优先处理宝物及高威胁怪，利用宝物倒戈机制完成营救。',
        figures: {
          'originals/47e456d77a2a53f94d2c.jpg': '魑魅魍魉后段实战',
        },
      },
      {
        title: '后续点化',
        detail: '完成后查看点化任务；触发道场毒虫时可回后山清理。',
        figures: {
          'originals/ec6a5fa7455454f3474f.jpg': '水陆大会完成后的点化提示',
        },
      },
    ],
    cautions: ['迭代后的最终战无需照旧攻略退队在场外用佛祖宝物。'],
    sources: [{ label: '普通水陆迭代机制', url: 'https://qiezibox.com/tools/fuben-shuiludahui.html' }],
  },
  {
    id: 'jinghe-dragon', title: '泾河龙王2', category: 'normal', minimumLevel: 70,
    team: '10—15 人，需分工', entrance: '金銮殿 · 魏征，按副本阶段传送。',
    summary: '龙王幽灵、太宗寝宫、抢亲之日三环衔接，最后必须有人保护殷娇娇。',
    preparation: ['带可交给 NPC 的药，提前安排护送人。'],
    stages: [
      {
        title: '龙王幽灵',
        detail: '清迷路怪、水火木兽，再击败龙王幽灵，自动进入下一环。\n首环按任务计数清火、水、木三类怪，每种 5 只。注意团队共用进度，两队可以分开走避免重复找怪。',
        figures: {
          'originals/b51bdd6dd17b7272a692.webp': '首环五行小怪的识别提示',
        },
      },
      {
        title: '寝宫驱鬼',
        detail: '单人收集驱鬼符、空白画纸，完成寝宫布置和画像；组队进入阎王书房战斗。\n沿太宗寝宫用驱鬼符或空白画纸时按游戏提示录入名字，再检查自己的使用次数。',
        figures: {
          'originals/76d11e9d9b3a928a3c85.webp': '太宗寝宫里驱鬼符与抄写的操作',
        },
      },
      {
        title: '抢亲之日',
        detail: '跟随喜轿、处理水门，分兵挑战泾河龙王并保护殷娇娇。',
        warning: '殷娇娇气血归零会失败，留人及时交药。',
        figures: {
          'originals/cb8541da6e98c23a764a.webp': '泾河龙王战及抢亲分线',
        },
      },
      { title: '收尾', detail: '处理任务指定的虾兵蟹将等目标，再找袁青完成对话。' },
    ],
    cautions: ['各环自动衔接，不能当成三个独立副本重新开。'],
    sources: [{ label: '泾河龙王2三环流程', url: 'https://qiezibox.com/tools/fuben-jinghelongwang2.html' }],
  },
  {
    id: 'tianzhu', title: '天竺国', category: 'normal', minimumLevel: 50,
    team: '5 人', entrance: '长寿郊外（85,156）· 商队老板。',
    summary: '跟花车、进月宫、解冰封记忆；恢复记忆顺序决定结局。',
    preparation: ['留住绒兔信物和各段记忆。'],
    stages: [
      {
        title: '初遇玉兔',
        detail: '完成神秘少女战斗，优先处理毒腺，领取绒兔信物。',
        figures: {
          'originals/fd9c11bd67c47da54a6f.webp': '蜈蚣精开场战斗',
        },
      },
      {
        title: '天竺调查',
        detail: '向老人、女子、男子询问线索，找唐僧并跟随花车；按个人上限拾箱。',
        figures: {
          'originals/69c3277587eecc36c142.webp': '天竺国调查时与商队相关的交互',
        },
      },
      {
        title: '月宫旧忆',
        detail: '向嫦娥出示信物，挑战四处寒冰封印，先杀小裂痕，再处理封印。',
        figures: {
          'originals/3b6ca51f27172ed5c215.webp': '交出绒兔信物，进入月宫旧忆',
        },
      },
      {
        title: '恢复记忆',
        detail: '回天竺挑战护卫和公主，按“温暖、悔恨、欢欣、决绝”恢复记忆，再找嫦娥收尾。\n进记忆机关前先核对色序。要拿恢复记忆的结局，打赢也要完成记忆环节，交回玉兔前看任务状态。',
        figures: {
          'originals/7e4ac83775468e945930.webp': '恢复玉兔记忆时的结局提示',
        },
      },
    ],
    cautions: ['记忆顺序选错会影响结局，交任务前核对。'],
    sources: [{ label: '天竺国记忆顺序', url: 'https://qiezibox.com/tools/fuben-tianzhuguo.html' }],
  },
  {
    id: 'red-boy', title: '红孩儿', category: 'heroic', minimumLevel: 80,
    team: '5 人', entrance: '麒麟山（177,36）· 红孩儿。',
    summary: '破蛛丝、灭火、对付五行车，再连续挑战六健将。灭火积分能帮后面的战斗。',
    preparation: ['带物理或其他能处理抗固伤怪的输出。', '连战前补足血蓝。'],
    stages: [
      {
        title: '突破蛛丝',
        detail: '寻找通路，必要时打破蛛丝；厚皮猪较抗固伤，可用物理溅射辅助处理。\n先沿图中箭头从蛛丝间的缝隙穿过去，撞到蛛丝再开打。',
        figures: {
          'originals/05ebb1148f0cfcee1fbd.jpg': '蛛丝之间可以直接通过的缺口',
        },
      },
      {
        title: '聚水灭火',
        detail: '向布雨金龙领取聚水珠灭火，通过泡泡战斗积累积分，再揭穿假观音。\n击倒大泡泡会一并清除上下左右相邻小泡泡，先看站位再下手。',
        figures: {
          'originals/e389e814f7517179d2d6.jpg': '聚水灭火的泡泡站位',
        },
      },
      {
        title: '五行车',
        detail: '及时打断蓄力、清理会自爆的木小妖，主怪与车退场后清掉剩余怪物。',
        figures: {
          'originals/961db5734d2be7c8cfbe.jpg': '红孩儿战斗后的交帖选项',
        },
      },
      {
        title: '六健将连战',
        detail: '按剧情挑战六健将，找观音交帖；想领梦幻泡影时注意选择对应选项。',
        figures: {
          'originals/5673df4449aa6f8308e1.jpg': '红孩儿相关后段战斗',
        },
      },
    ],
    cautions: ['灭火积分影响后续输出，别完全跳过。', '五行车无法直接选中，打可攻击的怪物。'],
    sources: [{ label: '红孩儿五行车与连战', url: 'https://qiezibox.com/tools/fuben-honghaier.html' }],
  },
  {
    id: 'bottomless-pit', title: '无底洞', category: 'heroic', minimumLevel: 90,
    team: '10 人，双队配合', entrance: '西梁女国（82,88）· 慕容婆婆。',
    summary: '黑松林、禅林寺、洞内分支、云楼宫一路推进，两队都打完才能换阶段。',
    preparation: ['两队提前分好守门和洞府目标。', '寺内变身会覆盖原有卡片效果。'],
    stages: [
      {
        title: '黑松林',
        detail: '处理强盗，分别挑战大小头领，再找土地进入镇海禅林寺。\n部分蟊贼需先给 100 两才会开打，计数满 10 名后再找头领。',
        figures: {
          'originals/2ccefe628b060278ebca.webp': '黑松林山野蟊贼的对话和战斗',
        },
      },
      {
        title: '禅林寺',
        detail: '调查小和尚，变身小沙弥，处理可疑少女；先完成八戒战斗再找土地传送。\n切入战斗前保留小沙弥造型，原有变身会被这一步覆盖。',
        figures: {
          'originals/b6a374145e2691427138.webp': '禅林寺四名神秘女子的位置',
        },
      },
      {
        title: '洞内探索',
        detail: '清理镇守妖精，到八层完成安排值日的配对小游戏，再进洞府。',
        figures: {
          'originals/cf28497a4eadae915c6e.webp': '八层安排值日的配对界面',
        },
      },
      { title: '双队与云楼宫', detail: '两队分别完成洞府战斗后，去云楼宫找李天王处理任务，返回洞底挑战宝箱目标。' },
    ],
    cautions: ['八戒没打完就传送，可能卡住后续。', '配对任务先对话 NPC 再找白面将军。'],
    sources: [{ label: '无底洞双队流程', url: 'https://qiezibox.com/tools/fuben-wudidong.html' }],
  },
  {
    id: 'heroic-water-land', title: '侠士·水陆大会', category: 'heroic', minimumLevel: 60,
    team: '5—10 人', entrance: '化生寺（32,15）· 疥癞和尚，选择侠士版本。',
    summary: '救路人、布五行阵、建道场；保护李世民的结果决定后面的路线。',
    preparation: ['五行阵要每个号亲自操作。', '提前分好单人放石位置。'],
    stages: [
      {
        title: '救人与布阵',
        detail: '清理迷雾，向玄奘领五行石，分头放置并按五行提示扭动。',
        figures: {
          'originals/a6a27c4afd0a1dd5e66c.jpg': '放置并扭动五行石的完成界面',
        },
      },
      {
        title: '保护玄奘',
        detail: '全员归队清理迷雾，再进水陆道场完成单人修筑。',
        figures: {
          'originals/f8ec6a85bb567e0f7157.jpg': '保护玄奘时遇到的六道小怪',
        },
      },
      {
        title: '保护李世民',
        detail: '挑战王世充。成功后走驱除亡帅路线，战胜李元吉、李建成即可收尾。\n优先处理与李建成相连的目标，解除链接后再集火主怪。',
        figures: {
          'originals/04e8f9367f43b67135fb.jpg': '李建成战的生命链接',
        },
      },
      {
        title: '失败后的分支',
        detail: '保护失败则找魏征、观音化身领法宝，解开禁锢之石，进入妖魔巢穴清阴兵鬼王与双首领，最后点墓碑。\n两名玩家领到法宝后沿副本地图走回道场，飞出场景会丢掉当次法宝领取进度。',
        figures: {
          'originals/8cae3db2e42259dc8c05.jpg': '保护失败后寻找魏征和法宝的流程',
        },
      },
    ],
    cautions: ['前两次扭错会重置布阵进度。', '成功、失败后续不同，只走实际触发的分支。'],
    sources: [{ label: '侠士水陆分支流程', url: 'https://qiezibox.com/tools/fuben-shuiludahui-xiashi.html' }],
  },
  {
    id: 'heaven-fire-lower', title: '天火之殇·下', category: 'heroic', minimumLevel: 100,
    team: '5 人', entrance: '兜率宫 · 太上老君。',
    summary: '水龙台解谜、拦猛火、找藏书，再按斗兽克制挑战应龙。',
    preparation: ['准备 5 个烹饪或三药，女儿红、虎骨酒、包子、金创药除外。'],
    stages: [
      {
        title: '水龙台',
        detail: '给四个水龙台和水灵石交材料，调整水龙台朝向，挑战老水龙。',
        figures: {
          'originals/31bf822736c9384eaec1.webp': '龙台当前朝向及扭动提示',
        },
      },
      {
        title: '拦截猛火',
        detail: '阻止猛火靠近火焰台，再战女魃。漏火会提高难度。\n先按图找最近压线的猛火，能并行时分头守两侧，减少重复跑位。',
        figures: {
          'originals/84a62cdf26dfb006e564.webp': '猛火向火焰台移动的路线',
        },
      },
      {
        title: '天庭藏书阁',
        detail: '由团长使用借书条找童子，完成三个小游戏后传送。',
        figures: {
          'originals/aa0185d6f159ec423e74.webp': '藏书童子对应的挑战',
        },
      },
      {
        title: '斗兽与应龙',
        detail: '按狮、虎、豹、狼、犬、猫、鼠、象的克制链变身挑战，保留一次变身应对象，最后挑战应龙。',
        figures: {
          'originals/056cf6a2dee082e0fc0e.webp': '斗兽的变身界面',
        },
      },
    ],
    cautions: ['变身只有三次，不要提前用光。', '克制错误会触发强力斗兽技能，优先封控主怪。'],
    sources: [{ label: '天火下部材料与斗兽', url: 'https://qiezibox.com/tools/fuben-tianhuozhishangxiabu.html' }],
  },
  {
    id: 'houyi-upper', title: '后羿陵墓·上', category: 'heroic', minimumLevel: 50,
    team: '5 人', entrance: '长寿郊外（182,14）· 鬼谷道士。',
    summary: '救村民、搜线索、集灵气、破幻境。灵气越多，后面的战斗越难。',
    preparation: ['低等级可进不代表难度低，带好回复和解封。'],
    stages: [
      {
        title: '青邱村',
        detail: '帮符大爷清虫，找村长对话，再向村民收集三条线索交回。',
        figures: {
          'originals/aaa7fa42e5f386b923e7.webp': '青邱村与沿途传送门',
        },
      },
      { title: '搜集灵气', detail: '进入奚禄山找土地，战斗收集灵气，满足最低要求后交疑冢灵袋。' },
      {
        title: '打破幻境',
        detail: '先关魂生门停止刷鬼，再关魂死门；破阵、打碎蛊物并挑战毒蝎。\n先完成魂生门再走魂死门。队伍需要回头找蛊物时，先把门的刷怪停掉。',
        figures: {
          'originals/cf6871ad7f73e5c8bba9.webp': '关闭魂生门时的魔化小鬼',
        },
      },
      {
        title: '巫罗幻象',
        detail: '利用安息香补足血蓝，再挑战巫罗幻象并结算。',
        figures: {
          'originals/fe29cc88be4f6d4c8ee8.webp': '终战前用于回复状态的安息香',
        },
      },
    ],
    cautions: ['灵气不必盲目收满，继续收会提高后续难度。'],
    sources: [{ label: '后羿上部灵气机制', url: 'https://qiezibox.com/tools/fuben-houyilingmushang.html' }],
  },
  {
    id: 'houyi-lower', title: '后羿陵墓·下', category: 'heroic', minimumLevel: 50,
    team: '5 人，需先完成上部', entrance: '长寿郊外（182,14）· 鬼谷道士。',
    summary: '圣灵火盆、四圣兽、六妖残魂，再进入后羿主墓。隐藏线能帮助处理后面的战斗。',
    preparation: ['先确认当前副本周期内已完成上部。', '固定难度较高，别只按最低等级组队。'],
    stages: [
      {
        title: '圣灵火盆室',
        detail: '按机关提示处理火盆和前室目标；沿途探索木架、藏书等隐藏线。',
        figures: {
          'originals/d08fe2d1873f039c74f5.jpg': '圣灵火盆室和相邻墓室的路线',
        },
      },
      {
        title: '四圣兽室',
        detail: '沿墓室机关推进四圣兽挑战，留住任务获得的珠子。',
        figures: {
          'originals/ed81ae6614bf57c7886a.jpg': '四圣兽室入口和玄武路线',
        },
      },
      {
        title: '六妖室',
        detail: '通过鬼火盾，启动阵盘挑战随机残魂；有储灵珠时可借祭台镇压部分目标。\n在主墓室 B（260,86）战胜朱雀得舍利珠，进入朱雀副室后在（246,74）使用它穿过鬼火盾。',
        figures: {
          'originals/1b7eb9d5fae9098f4444.jpg': '朱雀战和鬼火盾的通过方式',
        },
      },
      {
        title: '后羿墓室',
        detail: '完成前室机关后进入主墓室挑战最终目标，战前补满状态。\n到主墓室（51,61）打巫罗。若打完刷出后羿分灵，再到（61,63）对话挑战。',
        figures: {
          'originals/c1886f5aeffb4745d7b6.jpg': '后羿墓室巫罗战与隐藏分灵',
        },
      },
    ],
    cautions: ['上下部是两份进度，不能未做前置就直接开下部。'],
    sources: [{ label: '后羿下部墓室攻略', url: 'https://gl.ali213.net/html/2024-10/1527131.html' }],
  },
  {
    id: 'dunhuang-upper', title: '敦煌夜谭·上', category: 'heroic', minimumLevel: 50,
    team: '5 人', entrance: '丝绸之路（160,9）· 佛窟传送人。',
    summary: '备画材、入壁画、闯须弥山和海路，再去无间地狱救人。',
    preparation: ['材料环节分工；注意保留与下部有关的任务线索。'],
    stages: [
      {
        title: '敦煌备材料',
        detail: '向莫远乾交毛笔、敦煌土、贝壳粉和两种颜料；分别通过跑腿、战斗、小游戏取得。\n队友可分开领取界面上显示的取材任务，材料齐了再回来交。',
        figures: {
          'originals/f089084e2a8d73a36781.webp': '莫远乾处可领的取材任务',
        },
      },
      {
        title: '调查与入画',
        detail: '走照萤灯调查或曲画师分支，获得地图进入佛窟，再按十三娘、天女剧情入画。',
        figures: {
          'originals/50d379dded8ade364d64.webp': '进佛窟后的侍女战斗',
        },
      },
      {
        title: '须弥山与海路',
        detail: '挑战巡守进入船舱，按善友、恶友太子分支推进，完成甲板上的守护者战斗。',
        figures: {
          'originals/f6a8e645e3f0d486fcf3.webp': '甲板的银山守护者阵容',
        },
      },
      {
        title: '无间地狱',
        detail: '找目莲尊者、鬼将军，借指引罗盘寻找十三娘和目莲母亲，再完成决战与离场对话。',
        figures: {
          'originals/96ced2e1c460b5a2fcb3.webp': '在无间地狱找到目莲母亲',
          'originals/e09495770bab4917dac4.webp': '十三娘的同行线索',
        },
      },
    ],
    cautions: ['船舱选项与隐藏“一世安”会影响后续体验，做前先看原图。'],
    sources: [{ label: '敦煌上部路线与隐藏', url: 'https://qiezibox.com/tools/fuben-dunhuangyetanshangbu.html' }],
  },
  {
    id: 'dunhuang-lower', title: '敦煌夜谭·下', category: 'heroic', minimumLevel: 50,
    team: '双队协作，先确认副本前置', entrance: '丝绸之路 · 佛窟传送人，按团队邮件进入。',
    summary: '两队接不同的敦煌准备任务，主线汇合后经壁画去波罗奈国，继续救十三娘。',
    preparation: ['先和合作队约好再开启。', '确认上部进度及下部开启资格。'],
    stages: [
      {
        title: '布置敦煌城',
        detail: '按分配路线找十三娘、高僧等目标，处理取明珠、点篝火、清厉鬼等任务。\n从（143,25）借箱子上城墙，然后依次前往（114,14）、（205,35）、（211,104）点篝火台。点燃后再去任务栏给出的地点找厉鬼。',
        figures: {
          'originals/27aa6f9152ca07712b13.jpg': '敦煌城三个篝火台与厉鬼路线',
        },
      },
      {
        title: '进入壁画',
        detail: '完成佛窟鬼王相关任务，经壁画进入波罗奈国，继续救人分支。',
        figures: {
          'originals/5ca2cf6b0e8edbba7649.jpg': '佛窟及壁画附近的任务过渡',
        },
      },
      { title: '解救十三娘', detail: '挑战陌生人、追兵和看守恶鬼，找国王，经壁画缝隙进入无间地狱。' },
      {
        title: '重新封印',
        detail: '寻找善友太子，战胜鬼王，请目莲尊者封印壁画；返回寻找十三娘收尾。\n胜利后到无间地狱（172,55）找目莲尊者，交还九环锡杖，再按西凉女国的任务提示收尾。',
        figures: {
          'originals/4d89441b33e6e905732a.jpg': '无间地狱决战和归还锡杖',
        },
      },
    ],
    cautions: ['两队初始支线不同，不能拿另一队的任务列表硬套。'],
    sources: [
      { label: '下部双队开启说明', url: 'https://xyq.17173.com/content/02082020/092636420.shtml' },
      { label: '下部壁画流程', url: 'https://m.duote.com/tech/202505/866895.html' },
    ],
  },
  {
    id: 'qingqiu', title: '青丘迷雾', category: 'legendary', minimumLevel: 50,
    team: '5 人', entrance: '大唐国境（154,9）· 青丘使者。',
    summary: '花苞、玉笛、结界裂痕串起剧情，后段探地牢和月镜湖。已移出本期天命参考。',
    preparation: ['先检查本服活动前置及开启资格。', '带回复与封系，不要因前段简单就轻视后段。'],
    stages: [
      {
        title: '紫藤花',
        detail: '找花铃调查，收集紫藤花苞交给涂山雪，再找狐不归取得玉笛。',
        figures: {
          'originals/862438a30f46dc57204a.jpg': '紫藤花苞交给涂山雪的位置',
        },
      },
      {
        title: '修复结界',
        detail: '到寝殿交玉笛换幻光，回青丘对结界裂痕使用，处理白衣狐妖。',
        figures: {
          'originals/424df18d59e3666b28f2.jpg': '从寝殿取得幻光后修复结界',
        },
      },
      {
        title: '追踪与地牢',
        detail: '调查足迹、挑战阿宝，再经护卫和花铃进入地牢，找有苏鸩推进。\n先用人物和召唤兽同时点两只狸。两只狸退场后阿宝会走，可以再清剩下的狂豹和虬龙。',
        figures: {
          'originals/14b40cae82076d1479f6.jpg': '追踪阿宝时的连体战斗',
        },
      },
      {
        title: '月镜湖',
        detail: '挑战入口与涂山雪，处理三块玉，再完成涂山雪的后续对话。',
        figures: {
          'originals/bd665911c84780845e87.jpg': '月镜湖后段的涂山雪战斗',
        },
      },
    ],
    cautions: ['“不在天命”不等于删除副本，开放与竞速选项看游戏当前界面。'],
    sources: [
      { label: '青丘迷雾剧情路线', url: 'https://qiezibox.com/tools/fuben-qingqiumi.html' },
      ROTATION_SOURCE,
    ],
  },
  {
    id: 'heaven-stars', title: '试剑天罡', category: 'legendary', minimumLevel: 50,
    team: '5 人', entrance: '长寿郊外（21,58）· 天将。',
    summary: '殿前守卫、卦象、迷阵、星君挑战。怪物的狂攻、诡法等名字对应战斗职责。',
    preparation: ['带回复、点杀和封控；多门派阵容更合适。'],
    stages: [
      {
        title: '殿前守卫',
        detail: '找接引仙子后挑战守卫，两波战斗注意打断小怪蓄力，连体阶段集中攻击目标。',
        figures: {
          'originals/7d29e3e5fd2e86136812.webp': '殿前守卫的首轮阵容',
        },
      },
      {
        title: '激活卦象',
        detail: '按每个卦象提示做施法、攻击、发怒、行礼或舞蹈动作，进入迷阵。\n用发怒激活巽卦、行礼激活震卦、舞蹈激活艮卦。其余看面板提示，五处卦象全部通过后才进入迷阵。',
        figures: {
          'originals/fdea0a26c88993dd8401.webp': '卦象对应的动作提示',
        },
      },
      {
        title: '迷阵',
        detail: '挑战长生仙人与迷阵幻影；法系针对狂攻、物理针对诡法，换波前补状态。',
        figures: {
          'originals/6411a461e983beca2ef1.webp': '长生仙人给连体怪回血的机制',
        },
      },
      {
        title: '模式与星君',
        detail: '在星君传音处按实际开放选项选择模式，完成天满、天英、天败等星君任务；竞速有额外挑战。',
        figures: {
          'originals/2f3c478e5831c39e4fda.webp': '试剑天罡普通与竞速模式选择',
        },
      },
    ],
    cautions: ['不要沿用 2025 年测试期的死亡无损保护。', '各波怪物会复活或合体，一次清场未必战斗结束。'],
    sources: [{ label: '试剑天罡实测攻略', url: 'https://ol.3dmgame.com/gl/317712.html' }],
  },
  {
    id: 'earth-stars', title: '寻踪地煞', category: 'legendary', minimumLevel: 50,
    team: '5 人', entrance: '长寿村（53,18）· 太白金星。',
    summary: '观星、追踪地煞化身、帮助村民，再逐步完成星君挑战。',
    preparation: ['建议有回复与封控；先普通模式熟悉机制。'],
    stages: [
      {
        title: '观星寻踪',
        detail: '入乡野村庄后找太白选模式，调查三个观星点，挑战地煞之影。',
        figures: {
          'originals/c9ed13c167bcaa5bcd1d.webp': '乡野村庄观星点的地图标记',
        },
      },
      {
        title: '帮助村民',
        detail: '按剧情给林老汉采药、调查星踪，继续处理出现的地煞化身。',
        figures: {
          'originals/1ddb32d268d7f5085268.webp': '找到林老汉所需的草药',
        },
      },
      {
        title: '识别职责',
        detail: '铁血为物理、玄法为法系，神封和乾坤偏控制，长生负责回复；优先压制最威胁队伍的单位。\n看队伍短板选要避开的职责。怕物理点杀可避开铁血，法抗偏低可避开玄法，解封不足时避开神封。',
        figures: {
          'originals/730c252a22cca2c9b65d.webp': '可避开铁血、玄法或神封的选项',
        },
      },
      {
        title: '后续挑战',
        detail: '按任务依次完成星君战斗和当前模式收尾；多波召唤时留意换波后的血线。',
        figures: {
          'originals/ab5a87813fca6b5c12d6.webp': '地煞星战斗的藏匿怪物提示',
        },
      },
    ],
    cautions: ['地煞之影主怪不可选中，别浪费指令。', '竞速开放和死亡保护不能按上线初期攻略推断。'],
    sources: [{ label: '寻踪地煞实测流程', url: 'https://www.sohu.com/a/966873495_121143647' }],
  },
  {
    id: 'hulao', title: '虎牢魔影', category: 'legendary', minimumLevel: 50,
    team: '5 人', entrance: '长安城（357,245）· 袁天罡。',
    summary: '虎牢关英雄挑战，借助援军和怪物行动规律突破诸将。已移出天命的副本也保留攻略。',
    preparation: ['带点杀与回复，先检查当前可选模式。'],
    stages: [
      {
        title: '进入虎牢',
        detail: '向袁天罡领取任务，依剧情调查黑雾与虎牢关战局。',
        figures: {
          'originals/9ed112e51271cd345471.webp': '袁天罡在长安城（357,245）的入场指引',
        },
      },
      {
        title: '借助援军',
        detail: '曹性、郝萌、高顺、陈宫等环节先看 NPC 对话提供的助战效果，再开始挑战。',
        figures: {
          'originals/7ac73986bca73a266a3c.webp': '秦琼、尉迟敬德等援军提供的助战效果',
        },
      },
      {
        title: '诸将战斗',
        detail: '观察行动顺序，集中处理关键目标；高顺、陈宫战斗可先压制主怪，减少剩余小怪压力。\n高顺开场就可能鹰击，优先压制本体和高伤方士。陈宫则要兼顾封卫和群法压力。',
        figures: {
          'originals/5f139238c208971f1c34.webp': '高顺与陷阵营的门派和技能',
          'originals/0247dfaf690f07a55e40.webp': '陈宫、封卫与骑兵的技能分布',
        },
      },
      {
        title: '吕布相关剧情',
        detail: '按任务提示区分剧情战和当前模式决战，完成后继续对话结算；具体点杀图示见原文。\n需要助战时选普通，竞速分支会独自迎战吕布。见到蓄力提示后集中打断，准备承受破血反击，留好回复。',
        figures: {
          'originals/f88023451e81715db0c7.webp': '临战向秦琼选择模式',
          'originals/eb3b9bd066f6adb759e6.webp': '吕布蓄力释放辕门射戟的提示',
        },
      },
    ],
    cautions: ['剧情失败战不要与最终挑战混淆，按当次任务提示执行。'],
    sources: [
      { label: '虎牢魔影玩法介绍', url: 'https://xyq.yzz.cn/focus/202603/1763127.shtml' },
      { label: '诸将助战与战斗', url: 'https://www.sohu.com/a/999641939_121814834' },
    ],
  },
  {
    id: 'clothes-tomb', title: '衣冠古丘', category: 'special', minimumLevel: 69,
    team: '5 人', entrance: '系统公告刷出的衣冠冢之碑。',
    summary: '按帝袍、冠冕、玉玺墓室推进，隐藏探索影响完成度与后续奖励。',
    preparation: ['关注系统入口公告，先确认资格与图谱灵气。', '路线复杂，首次开刷建议同时打开原图。'],
    stages: [
      {
        title: '帝袍墓室',
        detail: '挑战剑灵、玉石衣箱，探索小狸猫、钥匙与衣箱支线，再开机关进下一室。\n衣箱战中物理可点阻碍石阵，法系和固伤清陷阱机关。想走小狸猫支线时再找附近附房。',
        figures: {
          'originals/0b3124b99ed13981fb01.jpg': '帝袍墓室的衣箱机关',
        },
      },
      {
        title: '冠冕左右室',
        detail: '取得冕冠灵玉和龙虎之气，处理道人、石柱等关卡，可顺路完成发钗、竹简、玄武地阵支线。',
        figures: {
          'originals/ed525cf133a6f8603587.jpg': '冠冕左室玄武石雕的隐藏任务',
        },
      },
      {
        title: '破魔入帝室',
        detail: '取破魔灵玉挑战神秘道人，进入传国玉玺帝室，启动阵盘。',
        figures: {
          'originals/2fd07d696ba21ac83538.jpg': '从冠冕左室通往传国玉玺帝室的机关',
        },
      },
      {
        title: '玉玺与结算',
        detail: '完成玉玺战斗，根据完成度处理可能出现的隐藏目标，找冕冠之灵开专属宝箱。',
        figures: {
          'originals/c8961b624a21e772f52f.jpg': '玉玺帝室的后续阵盘与隐藏分支',
        },
      },
    ],
    cautions: ['隐藏任务有前后依赖，不要漏拿钥匙、灵玉等道具。'],
    sources: [{ label: '衣冠古丘墓室与隐藏', url: 'https://qiezibox.com/tools/fuben-yiguanguqiu.html' }],
  },
  {
    id: 'sword-tomb', title: '剑陵魔影', category: 'special', minimumLevel: 69,
    team: '5 人', entrance: '系统公告刷出的剑陵古碑。',
    summary: '从前室搜腰牌、镜面开始，一路解机关进大殿。支线决定完成度与部分最终目标。',
    preparation: ['首次探索打开墓室图，给道具留格。', '想做妖鬼秘藏需自行准备对应物品。'],
    stages: [
      {
        title: '前后墓室',
        detail: '击败探哨取腰牌，探索几案、土堆、陶罐，进入后室取得镜面与玄冰石。',
        figures: {
          'originals/3968f4136adfba0d26cb.jpg': '用寒冰石处理三昧朱炎的战斗',
        },
      },
      {
        title: '兵器墓室',
        detail: '过三味朱炎，消耗腰牌挑战兵器之灵；顺路完成猫灵、莲座、镜饰等隐藏线。\n小怪带鬼魂，攻宠难以靠吸血续航。首战打完等动画，再点击兵器之灵触发第二场。',
        figures: {
          'originals/65c8169fff6ec0bb0ae7.jpg': '兵器之灵的第一场阵容',
        },
      },
      {
        title: '监牢与阵法',
        detail: '处理凶影魔灵、工匠冤魂和骷髅，取得钥匙，决定是否先做宝镜度灵，再开玲珑阵。\n雷鸟人会对速度最快的物理人物集中用三昧真火，低法防队优先封住。',
        figures: {
          'originals/438d7ca385a52c1ee90a.jpg': '地下监牢中鬼怨骷髅的战斗',
        },
      },
      {
        title: '大殿决战',
        detail: '破囚龙械、催动盘龙柱，进入大殿挑战陵中宝剑与魔化剑灵，领取宝藏。',
        figures: {
          'originals/59d305136dce5ad4302a.jpg': '玲珑阵开启后抵达囚龙械',
        },
      },
    ],
    cautions: ['宝镜度灵完成时机会改变盘龙柱分支，做成就前看清路线。'],
    sources: [{ label: '剑陵魔影机关与支线', url: 'https://qiezibox.com/tools/fuben-jianlingmoying.html' }],
  },
  {
    id: 'pipa', title: '胡姬琵琶行', category: 'special', minimumLevel: 50,
    team: '5 人，单人小游戏为主', entrance: '琵琶胡姬；也可从副本官员快速开启。',
    summary: '猜歌、变身、跳舞、打鼓、找小朋友，最后守泡泡。操作量比战斗难度更值得注意。',
    preparation: ['需要多个角色及时操作，挂机多开不方便。'],
    stages: [
      {
        title: '歌词与变身',
        detail: '按歌词输入歌名，随后完成快乐变变变，达到团队累计数量。\n猜歌名全队累计 20 题，每人最多贡献 7 题，可以分头答。后续变身按累计进度推进。',
        figures: {
          'originals/8c243c7c1b95bff2b4fb.jpg': '猜歌名小游戏和歌词提示',
        },
      },
      {
        title: '跳舞与打鼓',
        detail: '找与自己同名的 NPC 做指定动作，再完成音乐鼓环节。',
        figures: {
          'originals/faa1450f54390b17078b.jpg': '润芳厅同名角色的舞蹈操作',
        },
      },
      {
        title: '找小朋友',
        detail: '就近寻找小朋友并对话，补足个人与团队进度。\n单人最多计 20 次，全队累计 60 次。地图上就近分头找，避免都挤同一路。',
        figures: {
          'originals/7f88e7f544a1f29e7b44.jpg': '找小朋友的累计进度',
        },
      },
      {
        title: '守护泡泡',
        detail: '按图标节奏攒积点、学习技能，保护至少一个蓝泡泡存活。',
        figures: {
          'originals/78c6d41cc64934f48aee.jpg': '蓝泡泡学习技能与计分界面',
        },
      },
    ],
    cautions: ['阶段切换别离场，人数不足会导致失败。'],
    sources: [{ label: '胡姬琵琶行小游戏', url: 'https://qiezibox.com/tools/fuben-hujipipaxing.html' }],
  },
  {
    id: 'four-seasons', title: '四季', category: 'special', minimumLevel: 60,
    team: '5 人，回流玩家开启', entrance: '朱紫国（150,6）· 豆蔻囡囡。',
    summary: '回流专属体验本，串联捉鬼、划船、天宫与挑战，最终按星数领取宝箱。',
    preparation: ['队长需有回流资格和剩余开启次数。'],
    stages: [
      { title: '长安与捉鬼', detail: '跟随赵捕头任务取得天赋符，经驿站进入国境和地府完成捉鬼。' },
      {
        title: '个人宝箱与划船',
        detail: '队员各自处理同名宝箱，换图后至少三人按提示方向键协作划船。\n全员按对当次提示方向才会向前划。先看各自头像下的提示，再在限定时间内按键。',
        figures: {
          'originals/70638b51d1d34c53878e.jpg': '至少三人协作的划船方向键界面',
        },
      },
      {
        title: '金山寺与天宫',
        detail: '挑战酒肉和尚，再到天宫与玉帝、雷神推进剧情。',
        figures: {
          'originals/f29381dc869dd0be7c07.jpg': '旧地重游·天宫的左右雷神锤',
        },
      },
      {
        title: '挑战与星数',
        detail: '山河画境的候选任务选一项完成，去北俱与泡泡互动，按个人星数领宝箱。',
        figures: {
          'originals/bbfae711bfb4f0df4833.jpg': '画中界里可选的试炼能力',
          'originals/d5336599e916d4d0db4d.jpg': '北俱芦洲的泡泡奖励',
        },
      },
    ],
    cautions: ['回流奖励领取完或资格失效后无法照常开启。'],
    sources: [{ label: '四季回流资格与流程', url: 'https://qiezibox.com/tools/fuben-siji.html' }],
  },
  {
    id: 'western-treasure', title: '西域宝藏', category: 'special', minimumLevel: 50,
    team: '5 人', entrance: '长安城 · 琵琶胡姬，选择西域宝藏。',
    summary: '沿丝路送信、查商队，再回盛世长安探城墙。风沙会拖慢跑图。',
    preparation: ['跑图时绕风沙，注意商路东西两段。'],
    stages: [
      {
        title: '西段寻访',
        detail: '找河西驿使领书信，向丝路贾人调查，挑战西域大盗。\n从河西驿使拿书信，向（193,36）附近的丝路贾人询问后再按目标触发战斗。',
        figures: {
          'originals/885a5a9500c6432aa842.webp': '河西驿使领取亲笔书信',
        },
      },
      {
        title: '画像与东段',
        detail: '交信完成画像匹配，前往月牙泉一带继续调查，处理沿路战斗与匪盗。\n交信后每次需匹配八组，先确认图案再挨个点对应项。',
        figures: {
          'originals/455066e5ef38ec3cbe4f.webp': '将神兽与壁画配对的界面',
        },
      },
      {
        title: '盛世长安',
        detail: '随贾人回长安，找戴胄完成探查城墙小游戏。',
        figures: {
          'originals/c02806a79783c9c969c7.webp': '戴胄处领取探查城墙小游戏',
        },
      },
      {
        title: '首领与结算',
        detail: '挑战最终目标，再按提示与戴胄领取称谓或五色沙相关后续。',
        figures: {
          'originals/7abfbbed94961b49c1a8.webp': '最终奖励和五色沙的获取',
        },
      },
    ],
    cautions: ['结算可能需要队长离队单独对话，别打完就离场。'],
    sources: [{ label: '西域宝藏丝路流程', url: 'https://qiezibox.com/tools/fuben-xiyubaocang.html' }],
  },
  {
    id: 'battle-song', title: '战歌回响', category: 'special', minimumLevel: 50,
    team: '5 人', entrance: '战神山（46,108）· 巫师。',
    summary: '与武神坛结果关联的月度副本，用三界传送令走访门派，再追查邪灵。',
    preparation: ['先确认当月武神坛结束、封印条件与开放入口。'],
    stages: [
      {
        title: '战神山迷雾',
        detail: '调查并击败诡异迷雾，找武神坛大使、天命英雄进入后续场景。',
        figures: {
          'originals/45f8f5d8030b61dbbde2.jpg': '战神山诡异迷雾的第一战',
        },
      },
      {
        title: '门派走访',
        detail: '使用三界传送令访问门派弟子、告示牌，完成邪灵之力等剧情。\n按任务反复使用三界传送令。张贴完征战令后，回江南野外找天命英雄，确认有新任务再使用传送令。',
        figures: {
          'originals/1552c0386fe322b7b2c9.jpg': '告示栏上张贴征战令的交互',
        },
      },
      {
        title: '英雄与瘴气',
        detail: '处理任务指定的门派战斗，返回战神山调查三处邪灵瘴气。',
        figures: {
          'originals/1b368d5b8a065fbe4c31.jpg': '门派访问过程中触发的战斗',
        },
      },
      { title: '邪灵幻境', detail: '避开无关 NPC 寻找邪灵，返回与战神蚩尤对话取得祝福。' },
    ],
    cautions: ['只在对应月度条件满足时开放，不是每天都能开。'],
    sources: [{ label: '战歌回响条件与流程', url: 'https://qiezibox.com/tools/fuben-zhangehuixiang.html' }],
  },
  {
    id: 'shanxi', title: '筑梦山西', category: 'special', minimumLevel: 50,
    team: '5 人', entrance: '长安城（158,90）· 刘副将。',
    summary: '山西文旅联动，七个方位的任务都要完成，最后挑战李淳风。',
    preparation: ['小游戏与跑图较多，留出完整时间。'],
    stages: [
      {
        title: '领取星位任务',
        detail: '进入河东道府邸找袁天罡，领取七个方位的任务。\n袁天罡在河东道府邸（33,26），七个方位都可通过和他交谈传送。',
        figures: {
          'originals/7cd1402579c77b1a0eea.webp': '在河东道府邸找袁天罡领取任务',
        },
      },
      {
        title: '破军、武曲、廉贞',
        detail: '分别处理悬楼题字、金人朝向、佛窟野兽等任务，完成后返回对应 NPC 确认。\n破军先到（93,130）问云行僧，再去（44,85）找谪仙人题字。护送完成后回云行僧处交差。',
        figures: {
          'originals/442802fd545db1f4c0f3.webp': '破军方位拜访悬楼旁的谪仙人',
        },
      },
      { title: '文曲、禄存、巨门、贪狼', detail: '依次处理碑文拓印、壁画临摹、星石四象与琉璃材料，七条全部完成。' },
      {
        title: '李淳风与祈福',
        detail: '回袁天罡处推进，去右弼方位挑战李淳风；完成后可在祈福板领取后续。\n七个方位完成后再找袁天罡传送。李淳风在右弼方位（10,143），打完继续看祈福板。',
        figures: {
          'originals/95cc6b47f97688eeac7d.webp': '右弼方位的李淳风与浑天黄道仪',
        },
      },
    ],
    cautions: ['七条不是任选，漏一条就无法推进最终阶段。'],
    sources: [{ label: '筑梦山西七方位任务', url: 'https://qiezibox.com/tools/fuben-zhumengshanxi.html' }],
  },
  {
    id: 'treasure-cave', title: '藏宝洞', category: 'special', minimumLevel: 60,
    availability: '历史活动资料：此来源对应 2024 年单身节，魔石有效期已结束；不代表当前可开启。',
    team: '5 人，活动道具开启', entrance: '历史入口：建邺城（266,38）· 藏宝洞熟手。',
    summary: '保留限时活动流程备查，开放与投入道具规则须按新一期活动重新确认。',
    preparation: ['先核对本期活动公告，不要按旧资料收购魔石。'],
    stages: [
      {
        title: '活动准备',
        detail: '历史版本由队长使用感应魔石开启，投入影响个人额外奖励。',
        figures: {
          'originals/f0a0fbf7c5a233e1ae00.jpg': '历史活动的感应魔石和参与规则',
        },
      },
      {
        title: '洞口与一层',
        detail: '击败大门小妖，再通过猜拳或战斗清理巡逻小妖。\n在洞口（19,34）打大门小妖，一层任务完成后从（17,69）去二层。',
        figures: {
          'originals/1d2af004991a7135cc34.jpg': '洞口大门小妖的战斗',
        },
      },
      {
        title: '二层妖将',
        detail: '依序处理妖将、值班妖将、守层妖将，进入宝库。\n二层三个目标依次在（11,57）、（113,5）、（23,7），依次清完才能继续走。',
        figures: {
          'originals/ba87ae7a8814549e8022.jpg': '二层值班妖将的阵容',
        },
      },
      {
        title: '宝库首领',
        detail: '战胜首领后按个人道具投入资格打开大宝箱。',
        figures: {
          'originals/3597881717b06ff34bd7.jpg': '宝库（88,58）的首领阵容',
        },
      },
    ],
    cautions: ['旧版投入与保底奖励不构成当前活动承诺。'],
    sources: [{ label: '2024 藏宝洞活动资料', url: 'https://qiezibox.com/tools/fuben-cangbaodong.html' }],
  },
  {
    id: 'thunder-rage', title: '雷怒之战', category: 'special', minimumLevel: 120,
    team: '至少 3 人，建议完整队伍', entrance: '完成入世剧情，携巨大龙鳞、地灵珠、三尖两刃戟开启。',
    summary: '龙尾、龙爪、龙头是同一场战斗里的连续阶段，召唤兽和人物状态不会重置。',
    preparation: ['先完成对应三段入世剧情。', '带足回复、复活与多只可靠召唤兽。'],
    stages: [
      { title: '前置开启', detail: '由具备道具和开启资格的队长组队，按入世剧情提示开始挑战。' },
      {
        title: '龙尾阶段',
        detail: '集中点杀高威胁目标，保证回复与解封，避免过早耗尽召唤兽。',
        figures: {
          'originals/12b90d8eae1a5816282c.jpg': '龙尾阶段的出战画面',
        },
      },
      {
        title: '龙爪阶段',
        detail: '承接上一阶段的血蓝和状态，按对应怪物机制逐个压制。\n龙爪开场先辨认带寒冰的左爪。根据控制情况集中打同一只爪，人物被冻时先稳住队友和召唤兽。',
        figures: {
          'originals/e61f7e9385e6b17bdad4.jpg': '雷怒左爪与右爪的开场站位',
        },
      },
      {
        title: '龙头阶段',
        detail: '保留应急复活和宠物，稳定处理连续攻击后完成最终挑战。',
        figures: {
          'originals/d1ac3928f5ab32bf1353.jpg': '龙头阶段的连续攻击机制',
        },
      },
    ],
    cautions: ['被击飞的同一只宠无法因换阶段而重新召出。', '开启资格与协助资格不同，进本前先核对。'],
    sources: [{ label: '雷怒之战前置与连续战机制', url: 'https://xyq.17173.com/content/11112016/181251013_all.shtml' }],
  },
  {
    id: 'five-elements', title: '五行斗法', category: 'special', minimumLevel: 100,
    team: '5 名均具备前置资格的玩家', entrance: '普陀山潮音洞 · 青莲仙女。',
    summary: '猴王、齐天、大闹系列后续，五场五行石战斗各有机制。',
    preparation: ['先完成三本并核对个人积分：猴王 80、齐天 60、大闹 50。'],
    stages: [
      {
        title: '金与木',
        detail: '先挑战燃金石，再挑战睿木石；木阶段压制封系、狮驼等高威胁目标。\n燃金石在五行山（57,80），主怪补召后留在场上防御，集火主怪再清欲怪。睿木石在（17,57），封住方寸、先处理狮驼。',
        figures: {
          'originals/7f57ba825bf351153e51.webp': '燃金石与睿木石的说明和战斗截图',
        },
      },
      {
        title: '素水石',
        detail: '记住初始白泡泡，集中单体攻击，颜色或位置变化后仍追踪正确目标。\n素水石在（40,24）。开场记下白泡泡位置，后续颜色变化时继续点杀原先的目标。',
        figures: {
          'originals/ac71b08a4724db8a3af0.webp': '素水石辨认白泡泡的示意',
        },
      },
      { title: '燧火石', detail: '控制关键小怪，逐个击杀，避免过多封印触发解封。' },
      {
        title: '香土石',
        detail: '按出手轮次攻击：第一、四、七回合处理傲，第二、五、八回合处理骄，结束后自动结算。\n香土石在（108,66）。打骄的回合可封住另一只骄，剩主怪后按机制防御等待结束。',
        figures: {
          'originals/ce9108c5ed57339024d7.webp': '香土石轮次与出手怪物的对照',
        },
      },
    ],
    cautions: ['大闹天宫前置要求至少 100 级，先确认三本资格而非只看领取入口。'],
    sources: [{ label: '五行斗法前置与五石机制', url: 'https://qiezibox.com/tools/fuben-wuxingdoufa.html' }],
  },
  {
    id: 'first-adventure', title: '初出茅庐', category: 'beginner', minimumLevel: 30,
    team: '3—5 人', entrance: '长安城 · 王夫人。',
    summary: '以长安老朋友的委托串联入门玩法，适合熟悉任务、组队和副本操作。',
    preparation: ['跟随任务追踪即可，保持队员都在当前场景。'],
    stages: [
      {
        title: '百晓与兰虎',
        detail: '进入副本按百晓星君、兰虎的指引完成初始战斗。',
        figures: {
          'originals/abc243b589feb6a7b60d.webp': '长安城与百晓交手的第一场战斗',
        },
      },
      { title: '押送镖银', detail: '领取镖银送给郑镖头，途中处理劫镖目标。' },
      {
        title: '长安委托',
        detail: '按当前任务栏继续拜访长安 NPC，完成跑腿、调查及基础战斗。\n到长安酒店先找店小二。随后按任务去赵姨娘家，在（14,14）点大柜子，遇到调皮鬼则先结束战斗。\n遇到飞贼时按怪物喊话用相应神箭，箭用完可回御林军左统领处补领。',
        figures: {
          'originals/38b25112aca859957f36.webp': '赵姨娘家需要调查的大柜子',
          'originals/1a657bd50f8220b4ac87.webp': '幕后贼首对神箭种族的喊话',
        },
      },
      {
        title: '结算',
        detail: '完成最后委托后返回任务指定 NPC 对话领奖。',
        figures: {
          'originals/8c8f7c611cbf0fbd58f4.webp': '金銮殿的收尾对话',
        },
      },
    ],
    cautions: ['新手本资格、刷新和奖励规则独立于天命轮换。'],
    sources: [{ label: '初出茅庐入门流程', url: 'https://xyq.yzz.cn/skill/202503/1740848.shtml' }],
  },
]
